/**
 * TWP Card Pin, Drag-and-Drop & Custom Reorder Manager (v1.22.78)
 * - Pin important events (e.g. upcoming workshops) to the very top
 * - Reorder via Drag & Drop (desktop) OR Up/Down touch buttons (mobile/tablet)
 * - Quick Sort Modes: custom (pinned + manual order), date_asc, date_desc, budget_desc
 * - Optimistic UI + Shared Cloud Sync via System_Settings (EVENT_CARD_ORDER_JSON)
 * - Zero-Regression: never modifies Event_Requests rows!
 */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'twp_card_order_v1';
  let state = loadLocal();
  let saveTimer = null;

  function loadLocal() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        return {
          pinnedIds: Array.isArray(p.pinnedIds) ? p.pinnedIds.filter(Boolean) : [],
          customOrder: Array.isArray(p.customOrder) ? p.customOrder.filter(Boolean) : [],
          sortMode: String(p.sortMode || 'custom')
        };
      }
    } catch (e) { /* ignore storage errors */ }
    return { pinnedIds: [], customOrder: [], sortMode: 'custom' };
  }

  function persistLocal() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
  }

  function getGasEndpoint() {
    if (typeof global.getActiveGasEndpoint === 'function') return global.getActiveGasEndpoint();
    return (global.AppState && global.AppState.gasEndpoint) || global.DEFAULT_GAS_ENDPOINT || '';
  }

  function getOperatorName() {
    const u = (global.AppState && global.AppState.currentUser) || {};
    return u.fullName || (global.AppState && global.AppState.operatorName) || 'Team Operator';
  }

  function syncToCloudDebounced() {
    persistLocal();
    if (saveTimer) clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      const ep = getGasEndpoint();
      if (!ep) return;
      fetch(ep, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          action: 'SAVE_CARD_ORDER',
          payload: {
            pinnedIds: state.pinnedIds,
            customOrder: state.customOrder,
            sortMode: state.sortMode,
            operatorName: getOperatorName()
          }
        })
      }).catch(err => console.warn('Card order cloud sync warning:', err && err.message ? err.message : err));
    }, 450);
  }

  function applyCloudConfig(cfg) {
    if (!cfg || typeof cfg !== 'object') return;
    const hasCloud = (Array.isArray(cfg.pinnedIds) && cfg.pinnedIds.length > 0) ||
      (Array.isArray(cfg.customOrder) && cfg.customOrder.length > 0) ||
      (cfg.sortMode && cfg.sortMode !== 'custom');
    if (hasCloud) {
      state = {
        pinnedIds: Array.isArray(cfg.pinnedIds) ? cfg.pinnedIds.filter(Boolean) : [],
        customOrder: Array.isArray(cfg.customOrder) ? cfg.customOrder.filter(Boolean) : [],
        sortMode: String(cfg.sortMode || 'custom')
      };
      persistLocal();
    }
  }

  function parseSortableDate(d) {
    const s = String(d || '').trim();
    const m = s.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})/);
    if (!m) return 0;
    let y = parseInt(m[1], 10);
    if (y >= 2400) y -= 543;
    return new Date(y, parseInt(m[2], 10) - 1, parseInt(m[3], 10)).getTime() || 0;
  }

  function applyOrder(list) {
    if (!Array.isArray(list) || list.length <= 1) return Array.isArray(list) ? list.slice() : [];
    const pinIdx = new Map(state.pinnedIds.map((id, i) => [id, i]));
    const ordIdx = new Map(state.customOrder.map((id, i) => [id, i]));
    const mode = state.sortMode || 'custom';

    return list.map((item, origIdx) => ({ item, origIdx })).sort((a, b) => {
      const idA = String(a.item.eventId || '');
      const idB = String(b.item.eventId || '');
      const pA = pinIdx.has(idA) ? pinIdx.get(idA) : 999999;
      const pB = pinIdx.has(idB) ? pinIdx.get(idB) : 999999;
      if (pA !== pB) return pA - pB; // Pinned cards ALWAYS come first

      if (mode === 'date_asc') {
        const tA = parseSortableDate(a.item.eventDate) || 9e15;
        const tB = parseSortableDate(b.item.eventDate) || 9e15;
        if (tA !== tB) return tA - tB;
      } else if (mode === 'date_desc') {
        const tA = parseSortableDate(a.item.eventDate);
        const tB = parseSortableDate(b.item.eventDate);
        if (tA !== tB) return tB - tA;
      } else if (mode === 'budget_desc') {
        const bA = Number(a.item.actualBudget || a.item.estBudget || 0);
        const bB = Number(b.item.actualBudget || b.item.estBudget || 0);
        if (bA !== bB) return bB - bA;
      } else {
        const oA = ordIdx.has(idA) ? ordIdx.get(idA) : 999999;
        const oB = ordIdx.has(idB) ? ordIdx.get(idB) : 999999;
        if (oA !== oB) return oA - oB;
      }
      return a.origIdx - b.origIdx;
    }).map(x => x.item);
  }

  function triggerRerender() {
    if (typeof global.renderAll === 'function') global.renderAll();
  }

  function ensureCustomOrderIncludes(ids) {
    const set = new Set(state.customOrder);
    ids.forEach(id => { if (id && !set.has(id)) { state.customOrder.push(id); set.add(id); } });
  }

  function getVisibleIdsFromDom(containerId) {
    const el = containerId ? document.getElementById(containerId) : null;
    if (el) {
      const cards = Array.from(el.querySelectorAll('[data-card-event-id]'));
      if (cards.length > 0) return cards.map(c => c.getAttribute('data-card-event-id')).filter(Boolean);
    }
    return ((global.AppState && global.AppState.requests) || []).map(r => r.eventId).filter(Boolean);
  }

  function togglePin(eventId) {
    if (!eventId) return;
    const idx = state.pinnedIds.indexOf(eventId);
    if (idx > -1) {
      state.pinnedIds.splice(idx, 1);
    } else {
      state.pinnedIds.unshift(eventId);
    }
    syncToCloudDebounced();
    triggerRerender();
  }

  function moveCard(eventId, delta, containerId) {
    if (!eventId || !delta) return;
    const visibleIds = getVisibleIdsFromDom(containerId);
    state.sortMode = 'custom';
    // Snapshot current visual order first so up/down always moves predictably!
    const isPinned = state.pinnedIds.includes(eventId);
    if (isPinned) {
      const idx = state.pinnedIds.indexOf(eventId);
      const next = Math.max(0, Math.min(state.pinnedIds.length - 1, idx + delta));
      if (next !== idx) {
        state.pinnedIds.splice(idx, 1);
        state.pinnedIds.splice(next, 0, eventId);
      }
    } else {
      const unpinnedVisible = visibleIds.filter(id => !state.pinnedIds.includes(id));
      state.customOrder = unpinnedVisible.slice();
      ensureCustomOrderIncludes(((global.AppState && global.AppState.requests) || []).map(r => r.eventId));
      const idx = state.customOrder.indexOf(eventId);
      const next = Math.max(0, Math.min(state.customOrder.length - 1, idx + delta));
      if (idx > -1 && next !== idx) {
        state.customOrder.splice(idx, 1);
        state.customOrder.splice(next, 0, eventId);
      }
    }
    syncToCloudDebounced();
    triggerRerender();
  }

  function reorderByDrop(draggedId, targetId, containerId) {
    if (!draggedId || !targetId || draggedId === targetId) return;
    const visibleIds = getVisibleIdsFromDom(containerId);
    state.sortMode = 'custom';
    const dPinned = state.pinnedIds.includes(draggedId);
    const tPinned = state.pinnedIds.includes(targetId);
    if (dPinned && tPinned) {
      const from = state.pinnedIds.indexOf(draggedId);
      const to = state.pinnedIds.indexOf(targetId);
      state.pinnedIds.splice(from, 1);
      state.pinnedIds.splice(to, 0, draggedId);
    } else {
      if (dPinned && !tPinned) state.pinnedIds = state.pinnedIds.filter(x => x !== draggedId);
      if (!dPinned && tPinned) state.pinnedIds.push(draggedId);
      const list = visibleIds.slice();
      const from = list.indexOf(draggedId);
      const to = list.indexOf(targetId);
      if (from > -1 && to > -1) {
        list.splice(from, 1);
        list.splice(to, 0, draggedId);
        state.customOrder = list;
        ensureCustomOrderIncludes(((global.AppState && global.AppState.requests) || []).map(r => r.eventId));
      }
    }
    syncToCloudDebounced();
    triggerRerender();
  }

  function setSortMode(mode) {
    state.sortMode = String(mode || 'custom');
    syncToCloudDebounced();
    triggerRerender();
  }

  function resetOrder() {
    state = { pinnedIds: [], customOrder: [], sortMode: 'custom' };
    syncToCloudDebounced();
    triggerRerender();
  }

  function renderToolbarHtml(containerId, totalCount) {
    const pinCount = state.pinnedIds.length;
    const m = state.sortMode || 'custom';
    return (
      '<div class="col-span-full bg-slate-50/90 border border-slate-200 rounded-2xl px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">' +
        '<div class="flex items-center gap-2 text-slate-600">' +
          '<i class="fa-solid fa-arrows-up-down-left-right text-[#08539E]"></i>' +
          '<span class="font-bold text-slate-800">จัดลำดับการ์ด (' + Number(totalCount || 0) + ' โครงการ)</span>' +
          (pinCount > 0 ? '<span class="px-2 py-0.5 bg-amber-100 text-amber-900 border border-amber-300 rounded-full text-[10px] font-bold">📌 ปักหมุด ' + pinCount + '</span>' : '') +
          '<span class="hidden md:inline text-[11px] text-slate-400">• ลากวางการ์ด หรือกด 📌 / ⬆️⬇️ เพื่อย้ายตำแหน่ง</span>' +
        '</div>' +
        '<div class="flex items-center gap-2">' +
          '<select onchange="TWPCardOrder.setSortMode(this.value)" class="bg-white border border-slate-300 rounded-xl px-2.5 py-1.5 text-xs font-semibold text-slate-700 cursor-pointer">' +
            '<option value="custom"' + (m === 'custom' ? ' selected' : '') + '>เรียงตามที่จัดเอง / ปักหมุด</option>' +
            '<option value="date_asc"' + (m === 'date_asc' ? ' selected' : '') + '>วันอบรมใกล้สุดก่อน</option>' +
            '<option value="date_desc"' + (m === 'date_desc' ? ' selected' : '') + '>วันอบรมล่าสุดก่อน</option>' +
            '<option value="budget_desc"' + (m === 'budget_desc' ? ' selected' : '') + '>งบประมาณมาก → น้อย</option>' +
          '</select>' +
          '<button type="button" onclick="TWPCardOrder.resetOrder()" class="px-2.5 py-1.5 bg-white hover:bg-slate-100 text-slate-600 border border-slate-200 rounded-xl text-[11px] font-semibold cursor-pointer" title="รีเซ็ตลำดับการ์ดทั้งหมด">รีเซ็ต</button>' +
        '</div>' +
      '</div>'
    );
  }

  function renderCardControlsHtml(eventId, containerId) {
    const isPinned = state.pinnedIds.includes(eventId);
    const pinCls = isPinned
      ? 'bg-amber-400 text-slate-950 border-amber-500 shadow-xs'
      : 'bg-slate-100 hover:bg-amber-50 text-slate-600 hover:text-amber-800 border-slate-200';
    return (
      '<div class="inline-flex items-center gap-1 select-none" onclick="event.stopPropagation()">' +
        '<span class="cursor-grab active:cursor-grabbing px-1.5 py-1 text-slate-400 hover:text-[#08539E] text-xs" title="ลากเพื่อสลับตำแหน่งการ์ด"><i class="fa-solid fa-grip-vertical"></i></span>' +
        '<button type="button" onclick="TWPCardOrder.togglePin(\'' + eventId + '\')" class="px-2 py-1 rounded-lg border text-[10px] font-bold transition cursor-pointer ' + pinCls + '" title="' + (isPinned ? 'ถอนหมุด' : 'ปักหมุดขึ้นบนสุด') + '"><i class="fa-solid fa-thumbtack mr-1"></i>' + (isPinned ? 'ปักหมุดแล้ว' : 'ปักหมุด') + '</button>' +
        '<button type="button" onclick="TWPCardOrder.moveCard(\'' + eventId + '\', -1, \'' + containerId + '\')" class="w-7 h-7 rounded-lg bg-slate-100 hover:bg-blue-50 text-slate-600 hover:text-[#08539E] border border-slate-200 flex items-center justify-center text-[10px] cursor-pointer" title="เลื่อนขึ้น"><i class="fa-solid fa-arrow-up"></i></button>' +
        '<button type="button" onclick="TWPCardOrder.moveCard(\'' + eventId + '\', 1, \'' + containerId + '\')" class="w-7 h-7 rounded-lg bg-slate-100 hover:bg-blue-50 text-slate-600 hover:text-[#08539E] border border-slate-200 flex items-center justify-center text-[10px] cursor-pointer" title="เลื่อนลง"><i class="fa-solid fa-arrow-down"></i></button>' +
      '</div>'
    );
  }

  function bindDragAndDrop(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    let draggedId = null;
    const cards = container.querySelectorAll('[data-card-event-id]');
    cards.forEach(card => {
      card.setAttribute('draggable', 'true');
      card.addEventListener('dragstart', e => {
        draggedId = card.getAttribute('data-card-event-id');
        card.style.opacity = '0.55';
        if (e.dataTransfer) { e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', draggedId); }
      });
      card.addEventListener('dragend', () => {
        card.style.opacity = '1';
        cards.forEach(c => c.classList.remove('ring-2', 'ring-blue-500', 'ring-offset-2'));
      });
      card.addEventListener('dragover', e => {
        e.preventDefault();
        if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
        card.classList.add('ring-2', 'ring-blue-500', 'ring-offset-2');
      });
      card.addEventListener('dragleave', () => {
        card.classList.remove('ring-2', 'ring-blue-500', 'ring-offset-2');
      });
      card.addEventListener('drop', e => {
        e.preventDefault();
        card.classList.remove('ring-2', 'ring-blue-500', 'ring-offset-2');
        const targetId = card.getAttribute('data-card-event-id');
        const srcId = draggedId || (e.dataTransfer && e.dataTransfer.getData('text/plain'));
        if (srcId && targetId && srcId !== targetId) reorderByDrop(srcId, targetId, containerId);
      });
    });
  }

  global.TWPCardOrder = {
    getState: () => ({ ...state }),
    applyCloudConfig, applyOrder, togglePin, moveCard, reorderByDrop,
    setSortMode, resetOrder, renderToolbarHtml, renderCardControlsHtml, bindDragAndDrop
  };
})(typeof window !== 'undefined' ? window : globalThis);
