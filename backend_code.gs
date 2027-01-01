/**
 * ============================================================================
 * EMS Enterprise - Training Center TWP
 * Version: v1.22.98 (Latest Production)
 * Architecture: Google Apps Script Backend (Serverless) + Google Sheets Database
 * Security: Zero-Trust Data Isolation + Multi-Operator Stamping + Concurrency Lock
 * Features: Multi-Device Sync + Team QR Pairing + PPC Standard A4 Report Engine (PDF & Word .docx)
 * ============================================================================
 */

const TWP_OFFICIAL_ROSTER_5111 = [{"regId":"REG-20261116-001","eventId":"EVT-20261116-5111","fileRowIndex":1,"prefix":"นาย","nameTh":"Bryan Ferry Doctor","prefixEn":"Mr.","nameEn":"Bryan Ferry Doctor","fullNameEn":"Mr. Bryan Ferry Doctor","school":"Pathum Thani Nanthamuni Bamrung School","province":"ปทุมธานี","phone":"0619041417","email":"bryanferry.doctor@gmail.com","checkinStatus":"PENDING","checkinTime":"","regType":"PRE"},{"regId":"REG-20261116-002","eventId":"EVT-20261116-5111","fileRowIndex":2,"prefix":"นางสาว","nameTh":"Jeanric Bajao","prefixEn":"Ms.","nameEn":"Jeanric Bajao","fullNameEn":"Ms. Jeanric Bajao","school":"Wat Khian Khet School","province":"ปทุมธานี","phone":"0618368171","email":"jeanbajao614@gmail.com","checkinStatus":"PENDING","checkinTime":"","regType":"PRE"},{"regId":"REG-20261116-003","eventId":"EVT-20261116-5111","fileRowIndex":3,"prefix":"นาย","nameTh":"Lordan Saura","prefixEn":"Mr.","nameEn":"Lordan Saura","fullNameEn":"Mr. Lordan Saura","school":"Wat Khien Khet School","province":"ปทุมธานี","phone":"0991814507","email":"lordansaura2097@gmail.com","checkinStatus":"PENDING","checkinTime":"","regType":"PRE"},{"regId":"REG-20261116-004","eventId":"EVT-20261116-5111","fileRowIndex":4,"prefix":"นาย","nameTh":"วิโรจน์ เอี่ยมยิ้ม","prefixEn":"Mr.","nameEn":"Wiroj Aiemyim","fullNameEn":"Mr. Wiroj Aiemyim","school":"โรงเรียนพูลเจริญวิทยาคม","province":"จังหวัดสมุทรปราการ","phone":"0656507785","email":"wiroj.a7@gmail.com","checkinStatus":"PENDING","checkinTime":"","regType":"PRE"},{"regId":"REG-20261116-005","eventId":"EVT-20261116-5111","fileRowIndex":5,"prefix":"นางสาว","nameTh":"Lheanne Kaye E. Frugalidad","prefixEn":"Ms.","nameEn":"Lheanne Kaye E. Frugalidad","fullNameEn":"Ms. Lheanne Kaye E. Frugalidad","school":"Wat Khien Khet School","province":"ปทุมธานี","phone":"0929506124","email":"lkfrugalidad@gmail.com","checkinStatus":"PENDING","checkinTime":"","regType":"PRE"},{"regId":"REG-20261116-006","eventId":"EVT-20261116-5111","fileRowIndex":6,"prefix":"นาย","nameTh":"ศิรสิน ฟุ้งสกุล","prefixEn":"Mr.","nameEn":"Sirasin Fungsakul","fullNameEn":"Mr. Sirasin Fungsakul","school":"โรงเรียนสารวิทยา","province":"กรุงเทพมหานคร","phone":"0973323993","email":"f.sirasin@srv.ac.th","checkinStatus":"PENDING","checkinTime":"","regType":"PRE"},{"regId":"REG-20261116-007","eventId":"EVT-20261116-5111","fileRowIndex":7,"prefix":"นาย","nameTh":"ชนม์กระสินธ์ จรูญวัฒนไพบูลย์","prefixEn":"Mr.","nameEn":"Chonkrasin Jaroonwattanapaiboon","fullNameEn":"Mr. Chonkrasin Jaroonwattanapaiboon","school":"แอ๊ดเวนตีสเอกมัย","province":"กรุงเทพมหานคร","phone":"0877599961","email":"leng.chks@gmail.com","checkinStatus":"PENDING","checkinTime":"","regType":"PRE"},{"regId":"REG-20261116-008","eventId":"EVT-20261116-5111","fileRowIndex":8,"prefix":"นาย","nameTh":"กิตติพัทธ์ สุขลิ้ม","prefixEn":"Mr.","nameEn":"Kittiphat Suklim","fullNameEn":"Mr. Kittiphat Suklim","school":"สารวิทยา","province":"กรุงเทพมหานคร","phone":"0946515446","email":"cb498521@gmail.com","checkinStatus":"PENDING","checkinTime":"","regType":"PRE"},{"regId":"REG-20261116-009","eventId":"EVT-20261116-5111","fileRowIndex":9,"prefix":"นาย","nameTh":"วรกร กลิ่นเกิด","prefixEn":"Mr.","nameEn":"Worakorn Klinkerd","fullNameEn":"Mr. Worakorn Klinkerd","school":"โรงเรียนสารวิทยา","province":"กรุงเทพมหานคร","phone":"0923783192","email":"whitetofukung@gmail.com","checkinStatus":"PENDING","checkinTime":"","regType":"PRE"},{"regId":"REG-20261116-010","eventId":"EVT-20261116-5111","fileRowIndex":10,"prefix":"นาย","nameTh":"ศศิวงศ์ พงศ์วัชรปกรณ์","prefixEn":"Mr.","nameEn":"Sasiwong Pongwatcharapakorn","fullNameEn":"Mr. Sasiwong Pongwatcharapakorn","school":"โรงเรียนหอวัง","province":"กรุงเทพมหานคร","phone":"0865115591","email":"sasiwongpongwatcharapakorn@gmail.com","checkinStatus":"PENDING","checkinTime":"","regType":"PRE"},{"regId":"REG-20261116-011","eventId":"EVT-20261116-5111","fileRowIndex":11,"prefix":"นางสาว","nameTh":"มนัสวี แก้วผลึก","prefixEn":"Miss","nameEn":"Manassawee  Kaewpluk","fullNameEn":"Miss Manassawee  Kaewpluk","school":"โรงเรียนมัธยมวัดหนองแขม","province":"กรุงเทพมหานคร","phone":"0839165491","email":"manassawee@nk.ac.th","checkinStatus":"PENDING","checkinTime":"","regType":"PRE"},{"regId":"REG-20261116-012","eventId":"EVT-20261116-5111","fileRowIndex":12,"prefix":"นาย","nameTh":"อมฤต จันทร์เกษร","prefixEn":"Mr.","nameEn":"Amarit Chankasorn","fullNameEn":"Mr. Amarit Chankasorn","school":"โรงเรียนสาธิตมหาวิทยาลัยรามคำแหง (ฝ่ายมัธยม)","province":"กรุงเทพมหานคร","phone":"0988245528","email":"amarit.c@ds.ru.ac.th","checkinStatus":"PENDING","checkinTime":"","regType":"PRE"},{"regId":"REG-20261116-013","eventId":"EVT-20261116-5111","fileRowIndex":13,"prefix":"นาย","nameTh":"ประเสริฐ  ปานเพชร","prefixEn":"Mr.","nameEn":"Prasert  Panpet","fullNameEn":"Mr. Prasert  Panpet","school":"โรงเรียนพระหฤทัยคอนแวนต์","province":"กรุงเทพมหานคร","phone":"0879752760","email":"prasert@shc.ac.th","checkinStatus":"PENDING","checkinTime":"","regType":"PRE"},{"regId":"REG-20261116-014","eventId":"EVT-20261116-5111","fileRowIndex":14,"prefix":"นางสาว","nameTh":"ณัฐชยา มุ่งมาตร์มิตร","prefixEn":"Miss","nameEn":"NATCHAYA MUNGMATMIT","fullNameEn":"Miss NATCHAYA MUNGMATMIT","school":"ทวีธาภิเศก บางขุนเทียน","province":"กรุงเทพมหานคร","phone":"0889516146","email":"natchaya.m@tpt.ac.th","checkinStatus":"PENDING","checkinTime":"","regType":"PRE"},{"regId":"REG-20261116-015","eventId":"EVT-20261116-5111","fileRowIndex":15,"prefix":"นางสาว","nameTh":"พิงพิชญ์ ไกรเกตุ","prefixEn":"Miss","nameEn":"Phingphit Kraiket","fullNameEn":"Miss Phingphit Kraiket","school":"โรงเรียนทวีธาภิเศก บางขุนเทียน","province":"กรุงเทพมหานคร","phone":"0902122139","email":"phingphit.k@tpt.ac.th","checkinStatus":"PENDING","checkinTime":"","regType":"PRE"},{"regId":"REG-20261116-016","eventId":"EVT-20261116-5111","fileRowIndex":16,"prefix":"นางสาว","nameTh":"ภักดิ์สุดา เจริญวงศ์","prefixEn":"Miss","nameEn":"Phaksuda  Charoenwong","fullNameEn":"Miss Phaksuda  Charoenwong","school":"โรงเรียนสีกัน (วัฒนานันท์อุปถัมภ์)","province":"กรุงเทพมหานคร","phone":"0912135331","email":"phaksuda.nanny@gmail.com","checkinStatus":"PENDING","checkinTime":"","regType":"PRE"},{"regId":"REG-20261116-017","eventId":"EVT-20261116-5111","fileRowIndex":17,"prefix":"นางสาว","nameTh":"สกาว​ทิพย์​  ปาทา","prefixEn":"Miss","nameEn":"Sakaowtip​  Pata","fullNameEn":"Miss Sakaowtip​  Pata","school":"บดินทร​เดชา (สิงห์ สิงหเสนี)​๒​","province":"กรุงเทพมหานคร","phone":"0842323516","email":"sakaowtip@bodin2.ac.th","checkinStatus":"PENDING","checkinTime":"","regType":"PRE"},{"regId":"REG-20261116-018","eventId":"EVT-20261116-5111","fileRowIndex":18,"prefix":"นางสาว","nameTh":"ปยุดา ภู่พงษ์","prefixEn":"Ms.","nameEn":"Payuda Phupong","fullNameEn":"Ms. Payuda Phupong","school":"โรงเรียนสตรีวัดมหาพฤฒาราม ในพระบรมราชินูปถัมภ์","province":"กรุงเทพมหานคร","phone":"0989194904","email":"payuda-pong@mps.ac.th","checkinStatus":"PENDING","checkinTime":"","regType":"PRE"},{"regId":"REG-20261116-019","eventId":"EVT-20261116-5111","fileRowIndex":19,"prefix":"นางสาว","nameTh":"พรรษประเวศ สัตตบุษย์วรกุล","prefixEn":"Miss","nameEn":"Passaprawes Sattabutworakul","fullNameEn":"Miss Passaprawes Sattabutworakul","school":"เตรียมอุดมศึกษา","province":"กรุงเทพมหานคร","phone":"0927414002","email":"passaprawes.sat@triamudom.ac.th","checkinStatus":"PENDING","checkinTime":"","regType":"PRE"},{"regId":"REG-20261116-020","eventId":"EVT-20261116-5111","fileRowIndex":20,"prefix":"นางสาว","nameTh":"วริศรา จำปา","prefixEn":"Ms.","nameEn":"WARISARA  CHAMPA","fullNameEn":"Ms. WARISARA  CHAMPA","school":"สาธิตมหาวิทยาลัยรามคำแหง","province":"กรุงเทพมหานคร","phone":"816490364","email":"berrismint@gmail.com","checkinStatus":"PENDING","checkinTime":"","regType":"PRE"},{"regId":"REG-20261116-021","eventId":"EVT-20261116-5111","fileRowIndex":21,"prefix":"นาย","nameTh":"สุรชัย เกื้อนพกุล","prefixEn":"Mr.","nameEn":"Surachai Kuanopakul","fullNameEn":"Mr. Surachai Kuanopakul","school":"โรงเรียนธนบุรีวรเทพีพลารักษ์","province":"กรุงเทพมหานคร","phone":"0953924508","email":"popular8920@gmail.com","checkinStatus":"PENDING","checkinTime":"","regType":"PRE"},{"regId":"REG-20261116-022","eventId":"EVT-20261116-5111","fileRowIndex":22,"prefix":"นางสาว","nameTh":"วิราณี โพธิพงศา","prefixEn":"Miss","nameEn":"Wiranee Potipongsa","fullNameEn":"Miss Wiranee Potipongsa","school":"สตรีวัดอัปสรสวรรค์","province":"กรุงเทพมหานคร","phone":"080 701 9724","email":"wiranee.po@gmail.com","checkinStatus":"PENDING","checkinTime":"","regType":"PRE"},{"regId":"REG-20261116-023","eventId":"EVT-20261116-5111","fileRowIndex":23,"prefix":"นางสาว","nameTh":"กมลชนก ชื่นมนุษย์","prefixEn":"Ms.","nameEn":"Kamonchanok Chuenmanuse","fullNameEn":"Ms. Kamonchanok Chuenmanuse","school":"นวมินทราชินูทิศ บดินทรเดชา","province":"กรุงเทพมหานคร","phone":"0898523138","email":"kamonchanok@bodin3.ac.th","checkinStatus":"PENDING","checkinTime":"","regType":"PRE"},{"regId":"REG-20261116-024","eventId":"EVT-20261116-5111","fileRowIndex":24,"prefix":"นางสาว","nameTh":"ภัสนี มะรังศรี","prefixEn":"Miss","nameEn":"Pussanee Marungsri","fullNameEn":"Miss Pussanee Marungsri","school":"บดินทรเดชา (สิงห์ สิงหเสนี)๒","province":"กรุงเทพมหานคร","phone":"0992170573","email":"pussanee@bodin2.ac.th","checkinStatus":"PENDING","checkinTime":"","regType":"PRE"},{"regId":"REG-20261116-025","eventId":"EVT-20261116-5111","fileRowIndex":25,"prefix":"นาง","nameTh":"นางกิตติยา  ทัศนะสกุล","prefixEn":"Mrs.","nameEn":"Kittiya Tassanasakul","fullNameEn":"Mrs. Kittiya Tassanasakul","school":"รร บดินทรเดชา(สิงห์ สิงหเสนี)๒","province":"กรุงเทพมหานคร","phone":"086-9797507","email":"kittiya3482@gmail.com","checkinStatus":"PENDING","checkinTime":"","regType":"PRE"},{"regId":"REG-20261116-026","eventId":"EVT-20261116-5111","fileRowIndex":26,"prefix":"นาง","nameTh":"WILMA  LLANES","prefixEn":"Ms.","nameEn":"WILMA. LLANES","fullNameEn":"Ms. WILMA. LLANES","school":"WISUTTHIKASATTREE SCHOOL","province":"จังหวัดสมุทรปราการ","phone":"0929668504","email":"amwildoligaling@gmail.com","checkinStatus":"PENDING","checkinTime":"","regType":"PRE"},{"regId":"REG-20261116-027","eventId":"EVT-20261116-5111","fileRowIndex":27,"prefix":"นาย","nameTh":"Fule, Rolf Saimon Becilles","prefixEn":"Mr.","nameEn":"Fule","fullNameEn":"Mr. Fule","school":"Watyaichaimongkol School","province":"Ayutthaya","phone":"0911557906","email":"fulerolfsaimon2012@gmail.com","checkinStatus":"PENDING","checkinTime":"","regType":"PRE"},{"regId":"REG-20261116-028","eventId":"EVT-20261116-5111","fileRowIndex":28,"prefix":"นาง","nameTh":"โจ-แอนน์ จอย เจ. โดราโด","prefixEn":"Ms.","nameEn":"Jo-anne Joy J.  Dorado","fullNameEn":"Ms. Jo-anne Joy J.  Dorado","school":"Chetupon Commercial College","province":"Pracha Uthit , Bangkok thailand","phone":"094-597-3755","email":"joannejoydorado12@gmail.com","checkinStatus":"PENDING","checkinTime":"","regType":"PRE"},{"regId":"REG-20261116-029","eventId":"EVT-20261116-5111","fileRowIndex":29,"prefix":"นาย","nameTh":"Roilo Barbacena","prefixEn":"Mr.","nameEn":"Roilo Barbacena","fullNameEn":"Mr. Roilo Barbacena","school":"Wat Khien Khet School","province":"ปทุมธานี","phone":"0968843208","email":"barbacenaroilo21@gmail.com","checkinStatus":"PENDING","checkinTime":"","regType":"PRE"},{"regId":"REG-20261116-030","eventId":"EVT-20261116-5111","fileRowIndex":30,"prefix":"นาง","nameTh":"AMIE G. JARA","prefixEn":"Mrs.","nameEn":"AMIE G. JARA","fullNameEn":"Mrs. AMIE G. JARA","school":"Wat Khien Khet School","province":"ปทุมธานี","phone":"0984417992","email":"amiegjara@gmail.com","checkinStatus":"PENDING","checkinTime":"","regType":"PRE"},{"regId":"REG-20261116-031","eventId":"EVT-20261116-5111","fileRowIndex":31,"prefix":"นาย","nameTh":"Froilan Japano","prefixEn":"Mr.","nameEn":"Froilan Japano","fullNameEn":"Mr. Froilan Japano","school":"Wat Khienkhet School","province":"ปทุมธานี","phone":"0652566261","email":"poohpoy@gmail.com","checkinStatus":"PENDING","checkinTime":"","regType":"PRE"},{"regId":"REG-20261116-032","eventId":"EVT-20261116-5111","fileRowIndex":32,"prefix":"นางสาว","nameTh":"ณัฐธิดา วันแก้ว","prefixEn":"Miss","nameEn":"Nattida Wankaew","fullNameEn":"Miss Nattida Wankaew","school":"ปทุมธานีนันทมุนีบำรุง","province":"ปทุมธานี","phone":"0986291379","email":"mookklose88@gmail.com","checkinStatus":"PENDING","checkinTime":"","regType":"PRE"},{"regId":"REG-20261116-033","eventId":"EVT-20261116-5111","fileRowIndex":33,"prefix":"นางสาว","nameTh":"มัสรินทร์ กิจพิทักษ์","prefixEn":"Ms.","nameEn":"Massarin Kitpitak","fullNameEn":"Ms. Massarin Kitpitak","school":"มัธยมสังคีตวิทยา กรุงเทพมหานคร","province":"ปทุมธานี","phone":"0979928950","email":"mkitpitak@gmail.com","checkinStatus":"PENDING","checkinTime":"","regType":"PRE"},{"regId":"REG-20261116-034","eventId":"EVT-20261116-5111","fileRowIndex":34,"prefix":"นางสาว","nameTh":"ธีราวรรณ ถนอมไชย","prefixEn":"Miss","nameEn":"Teerawan Thanomchai","fullNameEn":"Miss Teerawan Thanomchai","school":"มัธยมสังคีตวิทยากรุงเทพมหานคร","province":"ปทุมธานี","phone":"0649588942","email":"teerawan999@gmail.com","checkinStatus":"PENDING","checkinTime":"","regType":"PRE"},{"regId":"REG-20261116-035","eventId":"EVT-20261116-5111","fileRowIndex":35,"prefix":"นางสาว","nameTh":"วิลาศิณีย์ บัวประเสริฐ","prefixEn":"Miss","nameEn":"Wilasinee Buaprasert","fullNameEn":"Miss Wilasinee Buaprasert","school":"หอวัง ปทุมธานี","province":"ปทุมธานี","phone":"0851415634","email":"wilasinee.b@hwp.ac.th","checkinStatus":"PENDING","checkinTime":"","regType":"PRE"},{"regId":"REG-20261116-036","eventId":"EVT-20261116-5111","fileRowIndex":36,"prefix":"นาย","nameTh":"บริกิลโด","prefixEn":"Mr.","nameEn":"Allan Martin Brigildo","fullNameEn":"Mr. Allan Martin Brigildo","school":"Phanomsarakham Phanom Adun Withaya School","province":"Chacheongsao","phone":"0817728424","email":"sallanmartin@gmail.com","checkinStatus":"PENDING","checkinTime":"","regType":"PRE"},{"regId":"REG-20261116-037","eventId":"EVT-20261116-5111","fileRowIndex":37,"prefix":"นาย","nameTh":"ภูดิศ อุ่นไธสง","prefixEn":"Mr.","nameEn":"Pudis Untaisong","fullNameEn":"Mr. Pudis Untaisong","school":"AUA Language Center","province":"กรุงเทพมหานคร","phone":"0814705894","email":"riwpoy01@gmail.com","checkinStatus":"PENDING","checkinTime":"","regType":"PRE"},{"regId":"REG-20261116-038","eventId":"EVT-20261116-5111","fileRowIndex":38,"prefix":"นาย","nameTh":"Michael Armada Ranas","prefixEn":"Mr.","nameEn":"Michael Armada Ranas","fullNameEn":"Mr. Michael Armada Ranas","school":"Sarawittaya School","province":"กรุงเทพมหานคร","phone":"0644269517","email":"r.michael@srv.ac.th","checkinStatus":"PENDING","checkinTime":"","regType":"PRE"},{"regId":"REG-20261116-039","eventId":"EVT-20261116-5111","fileRowIndex":39,"prefix":"นาง","nameTh":"Joan Shamer Baltazar","prefixEn":"Mrs.","nameEn":"Joan Shamer Baltazar","fullNameEn":"Mrs. Joan Shamer Baltazar","school":"Rajinibon School","province":"กรุงเทพมหานคร","phone":"092508426","email":"sw2joan@gmail.com","checkinStatus":"PENDING","checkinTime":"","regType":"PRE"},{"regId":"REG-20261116-040","eventId":"EVT-20261116-5111","fileRowIndex":40,"prefix":"นาย","nameTh":"MARK YARE VERGARA","prefixEn":"Mr.","nameEn":"MARK YARE VERGARA","fullNameEn":"Mr. MARK YARE VERGARA","school":"BODIN DECHA SING SINGHASENI SCHOOL 4","province":"กรุงเทพมหานคร","phone":"0966609098","email":"vergaramark630@gmail.com","checkinStatus":"PENDING","checkinTime":"","regType":"PRE"},{"regId":"REG-20261116-041","eventId":"EVT-20261116-5111","fileRowIndex":41,"prefix":"นางสาว","nameTh":"Lanelyn Madelozo Banter","prefixEn":"Mrs.","nameEn":"Lanelyn Madelozo Bantigue","fullNameEn":"Mrs. Lanelyn Madelozo Bantigue","school":"Sarawittaya School","province":"กรุงเทพมหานคร","phone":"0982822812","email":"lanelyn.madelozo07@gmail.com","checkinStatus":"PENDING","checkinTime":"","regType":"PRE"},{"regId":"REG-20261116-042","eventId":"EVT-20261116-5111","fileRowIndex":42,"prefix":"นาย","nameTh":"Alden Arnillo","prefixEn":"Mr.","nameEn":"Alden Arnillo","fullNameEn":"Mr. Alden Arnillo","school":"Suraosaikongdin School","province":"กรุงเทพมหานคร","phone":"0618609117","email":"arnilloa@gmail.com","checkinStatus":"PENDING","checkinTime":"","regType":"PRE"},{"regId":"REG-20261116-043","eventId":"EVT-20261116-5111","fileRowIndex":43,"prefix":"นาย","nameTh":"John Rey R. Bustillos","prefixEn":"Mr.","nameEn":"John Rey R. Bustillos","fullNameEn":"Mr. John Rey R. Bustillos","school":"Anuban Watparinayok","province":"กรุงเทพมหานคร","phone":"0981081029","email":"johnreybustillos1010@gmail.com","checkinStatus":"PENDING","checkinTime":"","regType":"PRE"},{"regId":"REG-20261116-044","eventId":"EVT-20261116-5111","fileRowIndex":44,"prefix":"นาย","nameTh":"Mark John Escalante","prefixEn":"Mr.","nameEn":"Mark John Escalante","fullNameEn":"Mr. Mark John Escalante","school":"Rajinibon School","province":"กรุงเทพมหานคร","phone":"0994531421","email":"ehms.mark@gmail.com","checkinStatus":"PENDING","checkinTime":"","regType":"PRE"},{"regId":"REG-20261116-045","eventId":"EVT-20261116-5111","fileRowIndex":45,"prefix":"นาย","nameTh":"โรซาลีโอ อเบลลาโนซา","prefixEn":"Mr.","nameEn":"Rosalio Abellanosa","fullNameEn":"Mr. Rosalio Abellanosa","school":"Rajinibon School","province":"กรุงเทพมหานคร","phone":"0947141786","email":"rosalioabellanosa@gmail.com","checkinStatus":"PENDING","checkinTime":"","regType":"PRE"},{"regId":"REG-20261116-046","eventId":"EVT-20261116-5111","fileRowIndex":46,"prefix":"นาย","nameTh":"Angelo B. Madelozo","prefixEn":"Mr.","nameEn":"Angelo B. Madelozo","fullNameEn":"Mr. Angelo B. Madelozo","school":"Nawamintharachinuthit Bodindecha School","province":"กรุงเทพมหานคร","phone":"0988203878","email":"angelomadelozo@gmail.com","checkinStatus":"PENDING","checkinTime":"","regType":"PRE"},{"regId":"REG-20261116-047","eventId":"EVT-20261116-5111","fileRowIndex":47,"prefix":"นางสาว","nameTh":"Vima Glenne Murcia","prefixEn":"Ms.","nameEn":"Vima Glenne Murcia","fullNameEn":"Ms. Vima Glenne Murcia","school":"Donmuang Chaturachinda School","province":"กรุงเทพมหานคร","phone":"0969240602","email":"murciavima@gmail.com","checkinStatus":"PENDING","checkinTime":"","regType":"PRE"},{"regId":"REG-20261116-048","eventId":"EVT-20261116-5111","fileRowIndex":48,"prefix":"นาย","nameTh":"Anthony Bugto","prefixEn":"Mr.","nameEn":"Anthony Bugto","fullNameEn":"Mr. Anthony Bugto","school":"Sarasas Witaed Nimitmai","province":"กรุงเทพมหานคร","phone":"0816731929","email":"anthonybugto.teach@gmail.com","checkinStatus":"PENDING","checkinTime":"","regType":"PRE"},{"regId":"REG-20261116-049","eventId":"EVT-20261116-5111","fileRowIndex":49,"prefix":"นาย","nameTh":"Aldy June Inocian. Bo-o","prefixEn":"Mr.","nameEn":"Aldy June Inocian. Bo-o","fullNameEn":"Mr. Aldy June Inocian. Bo-o","school":"Pan-Asia International School","province":"กรุงเทพมหานคร","phone":"0817106968","email":"aldyjuneinocian.boo@gmail.com","checkinStatus":"PENDING","checkinTime":"","regType":"PRE"},{"regId":"REG-20261116-050","eventId":"EVT-20261116-5111","fileRowIndex":50,"prefix":"นาง","nameTh":"Inggrid Lottuss O. Rojo","prefixEn":"Mrs.","nameEn":"Inggrid Lottuss O. Rojo","fullNameEn":"Mrs. Inggrid Lottuss O. Rojo","school":"Nonthaburi Witthayalai School","province":"Nonthaburi","phone":"0617167457","email":"inggridlottussrojo@gmail.com","checkinStatus":"PENDING","checkinTime":"","regType":"PRE"},{"regId":"REG-20261116-051","eventId":"EVT-20261116-5111","fileRowIndex":51,"prefix":"นาง","nameTh":"Opalyn Berco","prefixEn":"Mrs.","nameEn":"OPALYN BERCO","fullNameEn":"Mrs. OPALYN BERCO","school":"Hua Hin Vitthayalai School","province":"Prachuap Khirikhan","phone":"0972514450","email":"opalyn19@gmail.com","checkinStatus":"PENDING","checkinTime":"","regType":"PRE"}];

const SYSTEM_VERSION = 'v1.22.98';
const SYSTEM_RELEASE_DATE = '2027-01-01';
const ENTITY_ID = 'ENT-TWP';
const DEFAULT_ADMIN_PASS = 'admin0000';
// =============================================================================
// MULTI-ACCOUNT GOOGLE SHEETS CONNECTIVITY (Cross-Account Shared Editor Access)
// =============================================================================
// เพื่อส่งข้อมูลแยกไปยัง Google Sheet ใน Account อื่นๆ เช่น แผนกการเงิน/บัญชี หรือ ผู้บริหาร
// ให้เปิด Google Sheet ปลายทางใน Account นั้น แล้วกด "Share" ใส่อีเมลของ Account นี้ในฐานะ "Editor"
const SECONDARY_FINANCE_SHEET_ID = ''; // ใส่ Google Sheet ID ของฝ่ายการเงิน/บัญชี (ถ้ามี)
const SECONDARY_AUDIT_SHEET_ID = '';   // ใส่ Google Sheet ID ของฝ่ายตรวจสอบ/ผู้บริหาร (ถ้ามี)


function getSpreadsheet() {
  return SpreadsheetApp.getActiveSpreadsheet();
}

/**
 * ============================================================================
 * ฟังก์ชันสำหรับกด "เรียกใช้" (Run) ใน Google Apps Script เพื่ออนุมัติสิทธิ์ส่งอีเมล (Authorize MailApp)
 * เมื่อเลือกฟังก์ชันนี้แล้วกด "เรียกใช้" Google จะแสดงป๊อปอัป "ให้สิทธิ์เข้าถึง (Authorization Required)" ทันที
 * ============================================================================
 */
function authorizeMail() {
  const myEmail = Session.getActiveUser().getEmail() || Session.getEffectiveUser().getEmail() || 'admin@twp.co.th';
  const quota = MailApp.getRemainingDailyQuota();
  MailApp.sendEmail({
    to: myEmail,
    subject: '[TWP Training] อนุมัติสิทธิ์ส่งอีเมลวุฒิบัตรสำเร็จ (Authorization Success)',
    body: 'ยินดีด้วยครับ! สิทธิ์ MailApp.sendEmail ได้รับการอนุมัติเรียบร้อยแล้ว\nโควตาส่งอีเมลวันนี้คงเหลือ: ' + quota + ' ฉบับ\nระบบ e-Certificate สามารถจัดส่งอีเมลให้ผู้เข้าอบรมได้ทันที 100%'
  });
  Logger.log('MailApp Authorization SUCCESS! Remaining daily quota: ' + quota);
  return 'สิทธิ์การส่งอีเมลได้รับการอนุมัติเรียบร้อยแล้ว โควตาคงเหลือวันนี้: ' + quota + ' ฉบับ';
}

function testMailAuthorization() {
  return authorizeMail();
}

/**
 * ฟังก์ชันสำหรับทดสอบส่งอีเมลวุฒิบัตร (e-Certificate) จาก Google Apps Script Editor
 * สามารถเลือกชื่อฟังก์ชันนี้ในแถบเครื่องมือด้านบนแล้วกด "เรียกใช้" ได้ทันที
 */
function testSendCertificateEmail() {
  const adminEmail = Session.getActiveUser().getEmail() || Session.getEffectiveUser().getEmail() || 'admin@twp.co.th';
  Logger.log('กำลังทดสอบส่งอีเมลวุฒิบัตรไปยัง: ' + adminEmail);
  const testPayload = {
    email: adminEmail,
    nameTh: 'นายทดสอบ ระบบวุฒิบัตร',
    nameEn: 'Mr. Test TWP Certificate',
    school: 'โรงเรียนสาธิตไทยวัฒนาพานิช',
    courseTopic: 'Active Learning สู่สมรรถนะผู้เรียนด้วยสื่อนวัตกรรมดิจิทัล',
    certId: 'TWP-TEST-' + Math.floor(100000 + Math.random() * 900000),
    eventDate: new Date().toLocaleDateString('th-TH'),
    speakerName: '',
    token: 'TEST-TOKEN-999'
  };
  return handleSendECertificateEmail(testPayload);
}

/**
 * WebApp View Dispatcher & Ping Endpoint
 */
function doGet(e) {
  let spreadsheetName = 'TWP Training Center Database';
  try {
    const ss = getSpreadsheet();
    if (ss) spreadsheetName = ss.getName();
  } catch (err) {}

  // หากเปิดลิงก์ตรงในเบราว์เซอร์ จะแสดงสถานะ Online และข้อมูลระบบทันที ให้ผู้ใช้ตรวจสอบได้ใน 1 วินาที
  return ContentService.createTextOutput(JSON.stringify({
    status: 'ONLINE',
    service: 'EMS Enterprise Backend API (Training Center TWP)',
    version: SYSTEM_VERSION,
    spreadsheet: spreadsheetName,
    serverTime: new Date().toISOString(),
    message: 'Google Apps Script Web App ทำงานอย่างสมบูรณ์ พร้อมรับคำสั่ง doPost จากระบบ v1.19.1 เรียบร้อยแล้ว'
  }, null, 2)).setMimeType(ContentService.MimeType.JSON);
}

/**
 * API Gateway รองรับคำสั่งจาก Antigravity Single-Page Application (SPA)
 */

// -----------------------------------------------------------------------------
// V1.21.0: AUDIT LOGS, CHECKLIST & INCIDENT LOGGING HANDLERS
// -----------------------------------------------------------------------------
function handleLogAuditTrail(payload) {
  const { eventId, operatorName, actionType, details, oldData, newData } = payload || {};
  const ss = getSpreadsheet();
  ensureRequiredSheets(ss);
  const sheet = ss.getSheetByName('Audit_Logs');
  if (sheet) {
    sheet.appendRow([
      'LOG-' + Date.now(),
      eventId || 'GENERAL',
      new Date().toISOString(),
      operatorName || 'System',
      actionType || 'UPDATE',
      details || '',
      typeof oldData === 'object' ? JSON.stringify(oldData) : String(oldData || ''),
      typeof newData === 'object' ? JSON.stringify(newData) : String(newData || '')
    ]);
  }
  return { success: true };
}

function handleUpdateOperationChecklist(payload) {
  const { eventId, checklist, incidentLog, operatorName } = payload || {};
  if (!eventId) throw new Error('Missing eventId');

  const ss = getSpreadsheet();
  ensureRequiredSheets(ss);
  const nowIso = new Date().toISOString();
  const opName = operatorName || 'Team B';
  let checklistSaved = false;

  // Persist Operation Checklist JSON into Event_Requests Col 46 (Operation_Checklist_JSON) & Col 47 (Updated_At)
  if (checklist && typeof checklist === 'object') {
    const reqSheet = ss.getSheetByName('Event_Requests');
    if (reqSheet && reqSheet.getLastRow() > 1) {
      const targetEid = String(eventId).trim().toUpperCase();
      const rows = reqSheet.getDataRange().getValues();
      for (let i = 1; i < rows.length; i++) {
        if (String(rows[i][0] || '').trim().toUpperCase() === targetEid) {
          reqSheet.getRange(i + 1, 23).setValue(opName);
          reqSheet.getRange(i + 1, 46).setValue(JSON.stringify(checklist));
          reqSheet.getRange(i + 1, 47).setValue(nowIso);
          checklistSaved = true;
          break;
        }
      }
    }
  }

  // If incidentLog provided, append to Incident_Logs sheet
  if (incidentLog && incidentLog.details) {
    const incSheet = ss.getSheetByName('Incident_Logs');
    if (incSheet) {
      incSheet.appendRow([
        incidentLog.logId || ('INC-' + Date.now()),
        eventId,
        nowIso,
        incidentLog.category || 'GENERAL',
        incidentLog.severity || 'NORMAL',
        incidentLog.details || '',
        incidentLog.resolution || '',
        opName
      ]);
    }
  }

  // Also log audit trail
  handleLogAuditTrail({
    eventId: eventId,
    operatorName: opName,
    actionType: incidentLog && incidentLog.details ? 'INCIDENT_REPORT' : 'UPDATE_CHECKLIST',
    details: incidentLog && incidentLog.details
      ? ('[' + (incidentLog.severity || 'NORMAL') + '] ' + incidentLog.details)
      : 'บันทึก Operation Checklist 6 เสาหลัก (ลง Google Sheet แล้ว)'
  });

  return { success: true, eventId: eventId, checklistSaved: checklistSaved, updatedAt: nowIso };
}


// -----------------------------------------------------------------------------
// V1.22.91: ENTERPRISE SECURITY LAYER (SESSION TOKENS, RBAC, SHA-256, LOCKOUT, FORMULA GUARD)
// -----------------------------------------------------------------------------
const SESSION_CACHE_PREFIX = 'twp_sess_v1_';
const SESSION_TTL_SEC = 21600; // 6 hours (GAS CacheService max)
const LOCKOUT_CACHE_PREFIX = 'twp_login_fail_';
const LOCKOUT_MAX_ATTEMPTS = 5;
const LOCKOUT_TTL_SEC = 900; // 15 minutes
const WRITE_RATE_LIMIT_MAX = 30; // max write ops per 60s per actor
const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED_UPLOAD_MIME_ = {
  'image/png': true, 'image/jpeg': true, 'image/webp': true,
  'application/pdf': true, 'text/csv': true,
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': true
};
const BLOCKED_UPLOAD_EXT_RE_ = /\.(html?|svg|js|mjs|cjs|exe|bat|cmd|ps1|sh|php|jsp|asp)$/i;

function validateUploadPayload_(mimeType, fileName, byteSize) {
  const mime = String(mimeType || '').trim().toLowerCase();
  const fname = String(fileName || '').trim();
  if (fname && BLOCKED_UPLOAD_EXT_RE_.test(fname)) {
    logSecurityEvent_('UPLOAD_BLOCKED', 'upload', 'UPLOAD', 'DENIED', 'Blocked extension: ' + fname.slice(0, 40));
    throw new Error('ERR_UPLOAD_BLOCKED: ชนิดไฟล์นี้ไม่อนุญาตให้อัปโหลดเพื่อความปลอดภัย');
  }
  if (!ALLOWED_UPLOAD_MIME_[mime]) {
    logSecurityEvent_('UPLOAD_BLOCKED', 'upload', 'UPLOAD', 'DENIED', 'Blocked MIME: ' + mime.slice(0, 40));
    throw new Error('ERR_UPLOAD_MIME_DENIED: รองรับเฉพาะไฟล์ PNG, JPEG, WebP, PDF, XLSX หรือ CSV เท่านั้น');
  }
  if (Number(byteSize) > MAX_UPLOAD_BYTES) {
    throw new Error('ERR_UPLOAD_TOO_LARGE: ขนาดไฟล์เกินขีดจำกัด 5 MB');
  }
  return true;
}

function checkRateLimit_(bucketKey, maxHits, windowSec) {
  const cache = CacheService.getScriptCache();
  const key = 'RL_' + String(bucketKey || 'anon').slice(0, 64);
  const hits = Number(cache.get(key) || '0') + 1;
  cache.put(key, String(hits), windowSec || 60);
  return hits <= (maxHits || WRITE_RATE_LIMIT_MAX);
}

function isSystemLocked_() {
  try {
    return PropertiesService.getScriptProperties().getProperty('SYSTEM_LOCKDOWN') === 'true';
  } catch (err) {
    Logger.log('[LockdownReadErr] ' + err);
    return false;
  }
}

function logSecurityEvent_(eventType, actorMasked, actionName, status, detail) {
  try {
    const ss = getSpreadsheet();
    let secSheet = ss.getSheetByName('Security_Audit_Log');
    if (!secSheet) {
      secSheet = ss.insertSheet('Security_Audit_Log');
      secSheet.appendRow(['timestamp', 'event_type', 'actor_masked', 'entity_id', 'action', 'status', 'detail']);
    }
    const safeActor = String(actorMasked || 'anon').replace(/[0-9]{9,13}/g, '***').slice(0, 48);
    const safeDetail = sanitizeSheetCell_(String(detail || '').replace(/password|token|sha256\$[^\s]+/gi, '[REDACTED]').slice(0, 200));
    secSheet.appendRow([new Date().toISOString(), String(eventType || 'INFO'), sanitizeSheetCell_(safeActor), ENTITY_ID, String(actionName || ''), String(status || ''), safeDetail]);
  } catch (err) {
    Logger.log('[SecurityLogSkip] ' + err);
  }
}

function alertAdminSecurity_(eventType, summary) {
  try {
    const cache = CacheService.getScriptCache();
    const throttleKey = 'SEC_ALERT_' + String(eventType || 'GEN');
    if (cache.get(throttleKey)) return;
    cache.put(throttleKey, '1', 300);
    const adminEmail = PropertiesService.getScriptProperties().getProperty('ADMIN_ALERT_EMAIL') || '';
    if (!adminEmail || adminEmail.indexOf('@') === -1) return;
    MailApp.sendEmail({
      to: adminEmail,
      subject: '[SECURITY ALERT - ' + ENTITY_ID + '] ' + eventType,
      body: 'ระบบ TWP Training System (' + SYSTEM_VERSION + ') ตรวจพบเหตุการณ์ความปลอดภัย:\n' +
            'ประเภท: ' + eventType + '\nเวลา: ' + new Date().toISOString() + '\nรายละเอียด: ' + String(summary || '-')
    });
  } catch (err) {
    Logger.log('[SecurityAlertSkip] ' + err);
  }
}

function activateEmergencyLockdown(reason) {
  const props = PropertiesService.getScriptProperties();
  props.setProperty('SYSTEM_LOCKDOWN', 'true');
  props.setProperty('SESSION_SECRET', Utilities.getUuid());
  const msg = String(reason || 'Emergency Lockdown activated by Admin');
  logSecurityEvent_('SYSTEM_LOCKDOWN', 'ADMIN', 'ACTIVATE_LOCKDOWN', 'LOCKED', msg);
  alertAdminSecurity_('SYSTEM_LOCKDOWN', msg);
  return { success: true, locked: true, message: 'เปิดโหมดฉุกเฉิน SYSTEM_LOCKDOWN และเพิกถอน Session ทั้งหมดเรียบร้อยแล้ว' };
}

function deactivateEmergencyLockdown() {
  PropertiesService.getScriptProperties().setProperty('SYSTEM_LOCKDOWN', 'false');
  logSecurityEvent_('SYSTEM_LOCKDOWN', 'ADMIN', 'DEACTIVATE_LOCKDOWN', 'UNLOCKED', 'Normal operation restored by Admin');
  return { success: true, locked: false, message: 'ปลดล็อก SYSTEM_LOCKDOWN กลับสู่สถานะทำงานปกติแล้ว' };
}

function nightlyBackupSheets() {
  const ss = getSpreadsheet();
  const rootName = '99_System_Backups';
  const monthName = Utilities.formatDate(new Date(), 'GMT+7', 'yyyy-MM');
  const stamp = Utilities.formatDate(new Date(), 'GMT+7', 'yyyyMMdd');
  const rootIt = DriveApp.getFoldersByName(rootName);
  const rootFolder = rootIt.hasNext() ? rootIt.next() : DriveApp.createFolder(rootName);
  try { rootFolder.setSharing(DriveApp.Access.PRIVATE, DriveApp.Permission.NONE); } catch (e) { Logger.log('[BackupShareSkip] ' + e); }
  const monIt = rootFolder.getFoldersByName(monthName);
  const monFolder = monIt.hasNext() ? monIt.next() : rootFolder.createFolder(monthName);
  const copyName = ss.getName() + '_BAK_' + stamp;
  const copied = DriveApp.getFileById(ss.getId()).makeCopy(copyName, monFolder);
  try { copied.setSharing(DriveApp.Access.PRIVATE, DriveApp.Permission.NONE); } catch (e) { Logger.log('[BackupFileShareSkip] ' + e); }
  logSecurityEvent_('NIGHTLY_BACKUP', 'WATCHDOG', 'nightlyBackupSheets', 'OK', 'Snapshot: ' + copyName);
  return { success: true, fileId: copied.getId(), fileName: copyName };
}

function nightlySecurityWatchdog() {
  const ss = getSpreadsheet();
  const file = DriveApp.getFileById(ss.getId());
  const access = file.getSharingAccess();
  if (access !== DriveApp.Access.PRIVATE) {
    file.setSharing(DriveApp.Access.PRIVATE, DriveApp.Permission.NONE);
    logSecurityEvent_('PERMISSION_DRIFT', 'WATCHDOG', 'nightlySecurityWatchdog', 'REVERTED', 'Reverted non-PRIVATE access back to PRIVATE');
    alertAdminSecurity_('PERMISSION_DRIFT', 'ตรวจพบสิทธิ์แชร์ชีตหลักไม่ใช่ PRIVATE ระบบปรับกลับเป็น PRIVATE อัตโนมัติแล้ว');
  }
  const reqSheet = ss.getSheetByName('Event_Requests');
  const curRows = reqSheet ? reqSheet.getLastRow() : 0;
  const props = PropertiesService.getScriptProperties();
  const prevRows = Number(props.getProperty('WATCHDOG_PREV_REQ_ROWS') || '0');
  if (prevRows > 10 && curRows < Math.floor(prevRows * 0.9)) {
    logSecurityEvent_('ROW_DROP_ANOMALY', 'WATCHDOG', 'nightlySecurityWatchdog', 'CRITICAL', 'Event_Requests dropped ' + prevRows + ' -> ' + curRows);
    alertAdminSecurity_('ROW_DROP_ANOMALY', 'จำนวนแถว Event_Requests ลดลงผิดปกติจาก ' + prevRows + ' เหลือ ' + curRows);
  }
  props.setProperty('WATCHDOG_PREV_REQ_ROWS', String(curRows));
  return { success: true, checkedRows: curRows };
}

/**
 * One-Click Production Security & Daily Trigger Setup (v1.22.98 — Idempotent & Zero-Destruction)
 * Run ONCE in Apps Script Editor:
 *  - Installs daily Time-Driven Triggers: nightlyBackupSheets (02:00) & nightlySecurityWatchdog (03:00)
 *  - Ensures SESSION_SECRET exists and audits Script Properties + Team_Accounts password hygiene
 */
function setupProductionSecurityAndTriggersOnce() {
  const props = PropertiesService.getScriptProperties();
  if (!props.getProperty('SESSION_SECRET')) {
    props.setProperty('SESSION_SECRET', Utilities.getUuid() + '-' + Utilities.getUuid());
  }
  if (!props.getProperty('WEB_APP_URL')) {
    props.setProperty('WEB_APP_URL', 'https://doit-on.github.io/twp-training-system/');
  }

  const managedHandlers = ['nightlyBackupSheets', 'nightlySecurityWatchdog'];
  const existing = ScriptApp.getProjectTriggers();
  let removedDupes = 0;
  for (let i = 0; i < existing.length; i++) {
    const fn = existing[i].getHandlerFunction();
    if (managedHandlers.indexOf(fn) !== -1) {
      ScriptApp.deleteTrigger(existing[i]);
      removedDupes++;
    }
  }
  ScriptApp.newTrigger('nightlyBackupSheets').timeBased().everyDays(1).atHour(2).create();
  ScriptApp.newTrigger('nightlySecurityWatchdog').timeBased().everyDays(1).atHour(3).create();

  const ss = getSpreadsheet();
  const accSheet = ss.getSheetByName('Team_Accounts');
  const rows = accSheet ? accSheet.getDataRange().getValues() : [];
  let totalActive = 0;
  let hashedCount = 0;
  for (let r = 1; r < rows.length; r++) {
    if (rows[r][0] && rows[r][1] && String(rows[r][6] || 'ACTIVE').toUpperCase() !== 'INACTIVE') {
      totalActive++;
      if (String(rows[r][2] || '').indexOf('sha256$') === 0) hashedCount++;
    }
  }

  const missingProps = [];
  ['ADMIN_ALERT_EMAIL', 'TEAM_A_LEAD_EMAIL', 'ACADEMIC_TEAM_EMAIL', 'EXECUTIVE_EMAIL'].forEach(function (k) {
    if (!String(props.getProperty(k) || '').trim()) missingProps.push(k);
  });

  const summary = {
    success: true,
    version: SYSTEM_VERSION,
    triggersInstalled: ['nightlyBackupSheets @ 02:00 daily', 'nightlySecurityWatchdog @ 03:00 daily'],
    removedDuplicateTriggers: removedDupes,
    sessionSecretReady: Boolean(props.getProperty('SESSION_SECRET')),
    activeAccounts: totalActive,
    hashedAccounts: hashedCount,
    unhashedAccounts: totalActive - hashedCount,
    missingOptionalEmailProperties: missingProps,
    note: missingProps.length
      ? ('แนะนำเพิ่ม Script Properties สำหรับแจ้งเตือนอีเมล: ' + missingProps.join(', '))
      : 'ตั้งค่าอีเมลแจ้งเตือนและ Trigger ความปลอดภัยครบ 100% แล้ว'
  };
  logSecurityEvent_('SETUP_TRIGGERS', 'ADMIN', 'setupProductionSecurityAndTriggersOnce', 'OK', JSON.stringify(summary));
  Logger.log(JSON.stringify(summary, null, 2));
  return summary;
}

function sanitizeSheetCell_(val) {
  if (val === null || val === undefined) return '';
  if (typeof val === 'number' || typeof val === 'boolean') return val;
  const str = String(val);
  if (/^[=+\-@\t\r]/.test(str) && !/^-\d+(\.\d+)?$/.test(str.trim())) {
    return "'" + str;
  }
  return str;
}

function maskEmailForPublic_(email) {
  const s = String(email || '').trim();
  if (!s || s.indexOf('@') === -1) return '';
  const parts = s.split('@');
  const local = parts[0];
  return (local.length <= 2 ? local[0] + '*' : local.slice(0, 2) + '***') + '@' + parts[1];
}

function maskPhoneForPublic_(phone) {
  const d = String(phone || '').replace(/\D/g, '');
  if (d.length < 7) return d ? '***' : '';
  return d.slice(0, 3) + '-xxx-' + d.slice(-4);
}

function bytesToHex_(bytes) {
  return bytes.map(function (b) { return ('0' + (b & 0xFF).toString(16)).slice(-2); }).join('');
}

function hashPassword_(salt, password) {
  const digest = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, String(salt) + ':' + String(password), Utilities.Charset.UTF_8);
  return bytesToHex_(digest);
}

function createHashedPassword_(password) {
  const salt = Utilities.getUuid().replace(/-/g, '').slice(0, 16);
  return 'sha256$' + salt + '$' + hashPassword_(salt, password);
}

function verifyPasswordHash_(stored, input) {
  const s = String(stored || '').trim();
  const p = String(input || '').trim();
  if (!s || !p) return { valid: false, needsUpgrade: false };
  if (s.indexOf('sha256$') === 0) {
    const parts = s.split('$');
    if (parts.length !== 3) return { valid: false, needsUpgrade: false };
    return { valid: hashPassword_(parts[1], p) === parts[2], needsUpgrade: false };
  }
  return { valid: s === p, needsUpgrade: s === p };
}

function checkLoginLockout_(username) {
  const key = LOCKOUT_CACHE_PREFIX + String(username || 'unknown').trim().toLowerCase();
  const raw = CacheService.getScriptCache().get(key);
  const count = Number(raw) || 0;
  if (count >= LOCKOUT_MAX_ATTEMPTS) {
    throw new Error('ERR_LOCKED_OUT: บัญชีถูกล็อกชั่วคราว 15 นาทีเนื่องจากใส่รหัสผ่านผิดเกิน ' + LOCKOUT_MAX_ATTEMPTS + ' ครั้ง กรุณารอหรือติดต่อ Admin เพื่อปลดล็อก');
  }
}

function recordLoginFailure_(username) {
  const key = LOCKOUT_CACHE_PREFIX + String(username || 'unknown').trim().toLowerCase();
  const cache = CacheService.getScriptCache();
  const next = (Number(cache.get(key)) || 0) + 1;
  cache.put(key, String(next), LOCKOUT_TTL_SEC);
  logSecurityEvent_(next >= LOCKOUT_MAX_ATTEMPTS ? 'LOCKOUT_TRIGGERED' : 'LOGIN_FAIL', username, 'VERIFY_USER_LOGIN', 'FAIL', 'Attempt ' + next + '/' + LOCKOUT_MAX_ATTEMPTS);
  if (next >= LOCKOUT_MAX_ATTEMPTS) {
    alertAdminSecurity_('LOCKOUT_TRIGGERED', 'บัญชี ' + username + ' ถูกล็อกชั่วคราว 15 นาทีจากการใส่รหัสผ่านผิดครบ ' + LOCKOUT_MAX_ATTEMPTS + ' ครั้ง');
  }
  return next;
}

function clearLoginFailures_(username) {
  const key = LOCKOUT_CACHE_PREFIX + String(username || 'unknown').trim().toLowerCase();
  try { CacheService.getScriptCache().remove(key); } catch (e) { Logger.log('[ClearLockSkip] ' + e); }
}

function resetAuthLockout(username) {
  if (!username) throw new Error('กรุณาระบุ username ที่ต้องการปลดล็อก');
  clearLoginFailures_(username);
  return { success: true, unlockedUsername: String(username).trim().toLowerCase(), message: 'ปลดล็อกบัญชี ' + username + ' เรียบร้อยแล้ว' };
}

function createSessionToken_(userObj) {
  const secretVer = PropertiesService.getScriptProperties().getProperty('SESSION_SECRET') || 'v1';
  const token = Utilities.getUuid() + '-' + Utilities.getUuid();
  const record = {
    userId: userObj.userId || '',
    username: userObj.username || '',
    fullName: userObj.fullName || '',
    teamRole: String(userObj.teamRole || '').toUpperCase(),
    assignedZone: userObj.assignedZone || 'ALL',
    secretVer: secretVer,
    issuedAt: new Date().toISOString()
  };
  CacheService.getScriptCache().put(SESSION_CACHE_PREFIX + token, JSON.stringify(record), SESSION_TTL_SEC);
  return token;
}

function getSessionFromToken_(token) {
  const clean = String(token || '').trim();
  if (!clean || clean.length < 32) return null;
  try {
    const raw = CacheService.getScriptCache().get(SESSION_CACHE_PREFIX + clean);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    const activeSecret = PropertiesService.getScriptProperties().getProperty('SESSION_SECRET') || 'v1';
    if (parsed.secretVer && parsed.secretVer !== activeSecret) return null;
    return parsed;
  } catch (e) {
    Logger.log('[SessionReadSkip] ' + e);
    return null;
  }
}

function revokeSessionToken_(token) {
  const clean = String(token || '').trim();
  if (!clean) return { success: true };
  try { CacheService.getScriptCache().remove(SESSION_CACHE_PREFIX + clean); } catch (e) { Logger.log('[SessionRevokeSkip] ' + e); }
  return { success: true, message: 'ออกจากระบบเรียบร้อยแล้ว' };
}

const PUBLIC_NO_AUTH_ACTIONS_ = {
  PING: true, VERIFY_USER_LOGIN: true, ADMIN_LOGIN: true, LOGOUT_SESSION: true,
  GET_SURVEY_EVENT: true, GET_GLOBAL_BRANDING: true, SUBMIT_EVALUATION: true,
  SEND_ECERTIFICATE_EMAIL: true, GET_EVENT_REGISTRATIONS: true,
  CHECKIN_PARTICIPANT: true, CANCEL_CHECKIN: true, REGISTER_WALKIN: true, UPDATE_REGISTRATION: true
};
const ADMIN_ONLY_ACTIONS_ = {
  ADMIN_INIT_SHEETS: true, ADMIN_GET_LOGS: true, ADMIN_RESET_LOCKOUT: true, ADMIN_TOGGLE_LOCKDOWN: true,
  SAVE_TEAM_ACCOUNT: true, DELETE_TEAM_MEMBER: true, PURGE_DEMO_TEAM_MEMBERS: true,
  RESTORE_EVENTS_FROM_BACKUP: true, MIGRATE_EVENTS_TO_FY2569_TU: true,
  CLEAR_EVENT_ROSTER_BATCH: true, DELETE_ANNUAL_PLAN: true
};
const EXEC_OR_ADMIN_ACTIONS_ = {
  EXEC_DECISION: true, APPROVE_REVISION_UNLOCK: true, UNLOCK_EXECUTIVE: true, SAVE_ANNUAL_PLAN: true
};
const TEAM_A_LEAD_OR_ADMIN_ACTIONS_ = {
  REVIEW_SALES_INTAKE: true
};
const TEAM_B_UP_ACTIONS_ = {
  TEAM_B_PICK_JOB: true, UPDATE_REVIEW_B: true, SAVE_EXPENSES: true, SAVE_EVENT_SIGNATURES: true,
  SAVE_GLOBAL_BRANDING: true, SAVE_EVENT_BRANDING: true, UPLOAD_BRAND_IMAGE: true,
  RESEND_EVENT_ECERTIFICATES: true, GET_ECERT_RESEND_PREVIEW: true,
  EXPORT_PPC_PDF: true, EXPORT_PPC_DOCX: true, SAVE_CARD_ORDER: true,
  DELETE_REGISTRATION: true, IMPORT_ROSTER_BATCH: true, SAVE_TEAM_MEMBERS: true,
  ADD_TEAM_MEMBER: true, SAVE_FY2569_TU_DATA: true
};

function authorizeAction_(action, session) {
  if (PUBLIC_NO_AUTH_ACTIONS_[action]) return true;
  if (!session || !session.teamRole) {
    throw new Error('ERR_AUTH_REQUIRED: กรุณาเข้าสู่ระบบก่อนใช้งานคำสั่ง ' + action);
  }
  const role = String(session.teamRole).toUpperCase();
  if (role === 'ADMIN') return true;
  if (ADMIN_ONLY_ACTIONS_[action]) {
    throw new Error('ERR_FORBIDDEN: คำสั่ง ' + action + ' สงวนสิทธิ์เฉพาะผู้ดูแลระบบ (Admin) เท่านั้น');
  }
  if (EXEC_OR_ADMIN_ACTIONS_[action] && role !== 'EXEC') {
    throw new Error('ERR_FORBIDDEN: คำสั่ง ' + action + ' สงวนสิทธิ์เฉพาะผู้บริหาร (EXEC) หรือ Admin เท่านั้น');
  }
  if (TEAM_A_LEAD_OR_ADMIN_ACTIONS_[action] && role !== 'TEAM_A_LEAD') {
    throw new Error('ERR_FORBIDDEN: คำสั่ง ' + action + ' สงวนสิทธิ์เฉพาะ ผจก.ธุรการขาย (TEAM_A_LEAD) หรือ Admin เท่านั้น');
  }
  if (TEAM_B_UP_ACTIONS_[action] && role !== 'EXEC' && role.indexOf('TEAM_B') !== 0) {
    throw new Error('ERR_FORBIDDEN: คำสั่ง ' + action + ' สงวนสิทธิ์เฉพาะฝ่ายวิชาการ (Team B) / ผู้บริหาร / Admin เท่านั้น');
  }
  return true;
}

function handleGetTeamAccounts() {
  const ss = getSpreadsheet();
  const accSheet = ss.getSheetByName('Team_Accounts');
  if (!accSheet) { ensureRequiredSheets(ss); }
  const sheet = ss.getSheetByName('Team_Accounts');
  const rows = sheet ? sheet.getDataRange().getValues() : [];
  const accounts = [];
  for (let i = 1; i < rows.length; i++) {
    const r = rows[i];
    if (r[0] && r[1] && String(r[6] || 'ACTIVE').trim().toUpperCase() !== 'INACTIVE') {
      accounts.push({
        userId: String(r[0]),
        username: String(r[1]),
        hasPassword: Boolean(r[2]),
        isHashed: String(r[2] || '').indexOf('sha256$') === 0,
        fullName: String(r[3]),
        teamRole: String(r[4]),
        assignedZone: String(r[5] || 'ALL'),
        status: String(r[6] || 'ACTIVE')
      });
    }
  }
  return accounts;
}

function handleVerifyUserLogin(payload) {
  const username = String((payload && payload.username) || '').trim().toLowerCase();
  const password = String((payload && payload.password) || '').trim();
  if (!username || !password) throw new Error('กรุณาระบุชื่อผู้ใช้และรหัสผ่าน');
  checkLoginLockout_(username);
  const ss = getSpreadsheet();
  let accSheet = ss.getSheetByName('Team_Accounts');
  if (!accSheet) {
    ensureRequiredSheets(ss);
    accSheet = ss.getSheetByName('Team_Accounts');
  }
  const rows = accSheet ? accSheet.getDataRange().getValues() : [];
  for (let i = 1; i < rows.length; i++) {
    const r = rows[i];
    const rowUser = String(r[1] || '').trim().toLowerCase();
    const rowPass = String(r[2] || '').trim();
    const rowStatus = String(r[6] || 'ACTIVE').trim().toUpperCase();
    if (rowUser === username && rowStatus !== 'INACTIVE') {
      const verified = verifyPasswordHash_(rowPass, password);
      if (verified.valid) {
        clearLoginFailures_(username);
        if (verified.needsUpgrade) {
          try { accSheet.getRange(i + 1, 3).setValue(createHashedPassword_(password)); } catch (upErr) { Logger.log('[HashUpgradeSkip] ' + upErr); }
        }
        const userObj = {
          userId: String(r[0] || ''),
          username: String(r[1] || ''),
          fullName: String(r[3] || r[1] || ''),
          teamRole: String(r[4] || 'TEAM_A_MEMBER'),
          assignedZone: String(r[5] || 'ALL'),
          status: rowStatus
        };
        const sessionToken = createSessionToken_(userObj);
        return { authenticated: true, sessionToken: sessionToken, user: userObj };
      }
      const attempts = recordLoginFailure_(username);
      const remain = Math.max(0, LOCKOUT_MAX_ATTEMPTS - attempts);
      throw new Error('ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง (เหลือโอกาสอีก ' + remain + ' ครั้ง)');
    }
  }
  recordLoginFailure_(username);
  throw new Error('ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง กรุณาตรวจสอบอีกครั้ง');
}

function handleSaveTeamAccount(payload) {
  const { userId, username, password, fullName, teamRole, assignedZone, status } = payload || {};
  if (!username) throw new Error('กรุณาระบุ Username');
  const ss = getSpreadsheet();
  ensureRequiredSheets(ss);
  const accSheet = ss.getSheetByName('Team_Accounts');
  const data = accSheet.getDataRange().getValues();
  let existingRow = -1;

  for (let r = 1; r < data.length; r++) {
    if (String(data[r][1]).trim().toLowerCase() === String(username).trim().toLowerCase() ||
        (userId && String(data[r][0]).trim() === String(userId).trim())) {
      existingRow = r + 1;
      break;
    }
  }

  if (existingRow > -1) {
    if (password) accSheet.getRange(existingRow, 3).setValue(createHashedPassword_(password));
    if (fullName) accSheet.getRange(existingRow, 4).setValue(sanitizeSheetCell_(fullName));
    if (teamRole) accSheet.getRange(existingRow, 5).setValue(sanitizeSheetCell_(teamRole));
    if (assignedZone) accSheet.getRange(existingRow, 6).setValue(sanitizeSheetCell_(assignedZone));
    if (status) accSheet.getRange(existingRow, 7).setValue(sanitizeSheetCell_(status));
    return { success: true, message: 'อัปเดตบัญชีผู้ใช้ ' + username + ' เรียบร้อยแล้ว' };
  } else {
    if (!password) throw new Error('กรุณากำหนดรหัสผ่านสำหรับบัญชีใหม่');
    const newId = 'USR-' + Math.floor(100 + Math.random() * 900);
    accSheet.appendRow([
      newId,
      sanitizeSheetCell_(username),
      createHashedPassword_(password),
      sanitizeSheetCell_(fullName || username),
      sanitizeSheetCell_(teamRole || 'TEAM_A_MEMBER'),
      sanitizeSheetCell_(assignedZone || 'ALL'),
      sanitizeSheetCell_(status || 'ACTIVE'),
      new Date().toISOString(),
      ''
    ]);
    return { success: true, message: 'สร้างบัญชีผู้ใช้ ' + username + ' เรียบร้อยแล้ว', userId: newId };
  }
}

function handleApproveRevisionUnlock(payload) {
  const { eventId, operatorName, reason } = payload || {};
  if (!eventId) throw new Error('Missing eventId');
  const ss = getSpreadsheet();
  ensureRequiredSheets(ss);
  const sheet = ss.getSheetByName('Event_Requests');
  const data = sheet.getDataRange().getValues();
  let targetRow = -1;

  for (let r = 1; r < data.length; r++) {
    if (String(data[r][0]).trim() === String(eventId).trim()) {
      targetRow = r + 1;
      break;
    }
  }

  if (targetRow > -1) {
    // Set status to UNLOCKED_FOR_EDIT
    sheet.getRange(targetRow, 3).setValue('UNLOCKED_FOR_EDIT');
    sheet.getRange(targetRow, 23).setValue(operatorName || 'Executive'); // Last_Modified_By

    handleLogAuditTrail({
      eventId: eventId,
      operatorName: operatorName || 'Executive',
      actionType: 'APPROVE_UNLOCK',
      details: 'ผู้บริหารอนุมัติให้ปลดล็อกโครงการเพื่อปรับแก้ข้อมูล: ' + (reason || '')
    });

    return { success: true, eventId: eventId, status: 'UNLOCKED_FOR_EDIT' };
  }
  throw new Error('ไม่พบรหัสโครงการ ' + eventId);
}

function handleRejectRevision(payload) {
  const { eventId, operatorName, reason } = payload || {};
  if (!eventId) throw new Error('Missing eventId');
  const ss = getSpreadsheet();
  ensureRequiredSheets(ss);
  const sheet = ss.getSheetByName('Event_Requests');
  const data = sheet.getDataRange().getValues();
  let targetRow = -1;

  for (let r = 1; r < data.length; r++) {
    if (String(data[r][0]).trim() === String(eventId).trim()) {
      targetRow = r + 1;
      break;
    }
  }

  if (targetRow > -1) {
    // Revert status to APPROVED
    sheet.getRange(targetRow, 3).setValue('APPROVED');
    sheet.getRange(targetRow, 23).setValue(operatorName || 'Executive');

    handleLogAuditTrail({
      eventId: eventId,
      operatorName: operatorName || 'Executive',
      actionType: 'REJECT_REVISION',
      details: 'ผู้บริหารไม่อนุมัติการขอปรับแก้โครงการ (คงงบเดิม): ' + (reason || '')
    });

    return { success: true, eventId: eventId, status: 'APPROVED' };
  }
  throw new Error('ไม่พบรหัสโครงการ ' + eventId);
}


// -----------------------------------------------------------------------------
// V1.22.0: ATTENDEE INDIVIDUAL EDIT & DELETE HANDLERS
// -----------------------------------------------------------------------------
function handleDeleteRegistration(payload) {
  const regId = payload ? payload.regId : '';
  if (!regId) throw new Error('กรุณาระบุ regId ที่ต้องการลบ');

  const ss = getSpreadsheet();
  ensureRequiredSheets(ss);
  const sheet = ss.getSheetByName('Onsite_Registrations');
  if (!sheet) throw new Error('ไม่พบชีต Onsite_Registrations');

  const data = sheet.getDataRange().getValues();
  let deletedName = '';
  let eventId = '';

  for (let r = 1; r < data.length; r++) {
    if (String(data[r][0]).trim() === String(regId).trim()) {
      deletedName = String(data[r][3] || data[r][4] || regId);
      eventId = String(data[r][1] || '');
      sheet.deleteRow(r + 1);

      handleLogAuditTrail({
        eventId: eventId,
        operatorName: payload.operatorName || 'System',
        actionType: 'DELETE_ATTENDEE',
        details: 'ลบรายชื่อผู้เข้าร่วม: ' + deletedName + ' (' + regId + ')'
      });

      return { success: true, regId: regId, message: 'ลบรายชื่อผู้เข้าร่วม ' + deletedName + ' เรียบร้อยแล้ว' };
    }
  }

  return { success: false, message: 'ไม่พบรหัสผู้ลงทะเบียน: ' + regId };
}

function handleUpdateRegistration(payload) {
  const { regId, nameTh, nameEn, school, email, phone } = payload || {};
  if (!regId) throw new Error('กรุณาระบุ regId ที่ต้องการแก้ไข');

  const ss = getSpreadsheet();
  ensureRequiredSheets(ss);
  const sheet = ss.getSheetByName('Onsite_Registrations');
  if (!sheet) throw new Error('ไม่พบชีต Onsite_Registrations');

  const data = sheet.getDataRange().getValues();

  for (let r = 1; r < data.length; r++) {
    if (String(data[r][0]).trim() === String(regId).trim()) {
      const rowIdx = r + 1;
      if (nameTh !== undefined) sheet.getRange(rowIdx, 4).setValue(sanitizeSheetCell_(nameTh));
      if (nameEn !== undefined) sheet.getRange(rowIdx, 5).setValue(sanitizeSheetCell_(nameEn));
      if (school !== undefined) sheet.getRange(rowIdx, 6).setValue(sanitizeSheetCell_(school));
      if (email !== undefined) sheet.getRange(rowIdx, 7).setValue(sanitizeSheetCell_(email));
      if (phone !== undefined) sheet.getRange(rowIdx, 8).setValue(sanitizeSheetCell_(phone));

      handleLogAuditTrail({
        eventId: String(data[r][1] || ''),
        operatorName: payload.operatorName || 'System',
        actionType: 'UPDATE_ATTENDEE',
        details: 'แก้ไขข้อมูลผู้เข้าร่วม: ' + (nameTh || '') + ' (' + regId + ')'
      });

      return { success: true, regId: regId, message: 'อัปเดตข้อมูลผู้เข้าร่วมเรียบร้อยแล้ว' };
    }
  }

  return { success: false, message: 'ไม่พบรหัสผู้ลงทะเบียน: ' + regId };
}

function doPost(e) {
  if (!e || !e.postData || !e.postData.contents) {
    return createJsonResponse({ status: 'ERROR', message: 'ไม่พบข้อมูล Payload ในคำขอ' });
  }

  let request;
  try {
    request = JSON.parse(e.postData.contents);
  } catch(err) {
    return createJsonResponse({ status: 'ERROR', message: 'Payload JSON ไม่ถูกต้อง: ' + err.message });
  }

  const action = request.action;
  const payload = request.payload || {};
  const sessionToken = request.sessionToken || (payload && payload.sessionToken) || '';
  const session = getSessionFromToken_(sessionToken);
  let result = {};

  if (isSystemLocked_() && action !== 'PING' && action !== 'ADMIN_LOGIN' && action !== 'ADMIN_TOGGLE_LOCKDOWN' && action !== 'LOGOUT_SESSION') {
    return createJsonResponse({ status: 'ERROR', code: 'ERR_SYSTEM_LOCKDOWN', message: 'ERR_SYSTEM_LOCKDOWN: ระบบอยู่ระหว่างการปิดปรับปรุงฉุกเฉินโดยผู้ดูแลระบบ', version: SYSTEM_VERSION });
  }

  try {
    authorizeAction_(action, session);
  } catch (authErr) {
    logSecurityEvent_('UNAUTHORIZED_ACCESS', session ? session.username : 'anon', action, 'DENIED', authErr.message || String(authErr));
    return createJsonResponse({ status: 'ERROR', message: authErr.message || String(authErr), version: SYSTEM_VERSION });
  }

  // แยกคำสั่งอ่านข้อมูล (Read-Only Actions): ทำงานพร้อมกันได้ทันที ไม่ต้องแย่งคิว ScriptLock
  const isReadOnly = (
    action === 'PING' ||
    action === 'GET_INITIAL_DATA' ||
    action === 'GET_ANNUAL_PLANS' ||
    action === 'GET_EVENT_REGISTRATIONS' ||
    action === 'GET_PPC_REPORT_DATA' ||
    action === 'ADMIN_GET_LOGS' ||
    action === 'GET_FY2569_TU_DATA' ||
    action === 'SYNC_PULSE' ||
    action === 'GET_SURVEY_EVENT' ||
    action === 'GET_GLOBAL_BRANDING' ||
    action === 'LIST_EVENT_BACKUP' ||
    action === 'GET_CARD_ORDER' ||
    action === 'GET_SIGNATURES_VAULT' ||
    action === 'GET_ECERT_RESEND_PREVIEW' ||
    action === 'GET_TEAM_ACCOUNTS' ||
    action === 'GET_TEAM_MEMBERS' ||
    action === 'VERIFY_USER_LOGIN' ||
    action === 'ADMIN_LOGIN' ||
    action === 'LOGOUT_SESSION'
  );

  if (!isReadOnly) {
    const rlActor = (session && session.username) || (payload && payload.eventId) || 'public';
    if (!checkRateLimit_(rlActor + '_' + action, WRITE_RATE_LIMIT_MAX, 60)) {
      logSecurityEvent_('RATE_LIMIT_HIT', rlActor, action, 'THROTTLED', 'Exceeded ' + WRITE_RATE_LIMIT_MAX + ' writes/min');
      return createJsonResponse({ status: 'ERROR', code: 'ERR_RATE_LIMIT', message: 'ERR_RATE_LIMIT: ส่งคำขอถี่เกินไป กรุณารอสักครู่แล้วลองใหม่', version: SYSTEM_VERSION });
    }
  }

  let lock = null;
  if (!isReadOnly) {
    lock = LockService.getScriptLock();
    try {
      const hasLock = lock.tryLock(15000); // รอคิวล็อกเฉพาะคำสั่งบันทึกข้อมูลสูงสุด 15 วินาที
      if (!hasLock) {
        return createJsonResponse({
          status: 'ERROR',
          message: 'ระบบกำลังประมวลผลคำขอบันทึกของผู้ใช้อื่นพร้อมกัน กรุณาลองใหม่อีกครั้งใน 5 วินาที'
        });
      }
    } catch(lockErr) {
      // ดำเนินการต่อหากเซอร์วิสล็อกมีข้อผิดพลาดชั่วคราว
    }
  }

  try {

    switch(action) {
      case 'PING':
        result = handlePing();
        break;
      case 'GET_INITIAL_DATA':
        result = getInitialData(session);
        break;
      case 'GET_SURVEY_EVENT':
        result = getSurveyEventFast(payload);
        break;
      case 'GET_GLOBAL_BRANDING':
        result = handleGetGlobalBranding();
        break;
      case 'UPLOAD_BRAND_IMAGE':
        result = handleUploadBrandImage(payload);
        break;
      case 'SAVE_GLOBAL_BRANDING':
        result = handleSaveGlobalBranding(payload);
        break;
      case 'SAVE_EVENT_BRANDING':
        result = handleSaveEventBranding(payload);
        break;
      case 'LIST_EVENT_BACKUP':
        result = handleListEventBackup();
        break;
      case 'RESTORE_EVENTS_FROM_BACKUP':
        result = handleRestoreEventsFromBackup(payload);
        break;
      case 'GET_CARD_ORDER':
        result = handleGetCardOrder();
        break;
      case 'SAVE_CARD_ORDER':
        result = handleSaveCardOrder(payload);
        break;
      case 'CREATE_REQUEST_A':
        result = createRequestTeamA(payload, session);
        break;
      case 'REVIEW_SALES_INTAKE':
        result = handleReviewSalesIntake(payload, session);
        break;
      case 'TEAM_B_PICK_JOB':
        result = handleTeamBPickJob(payload);
        break;
      case 'UPDATE_REVIEW_B':
        result = updateReviewTeamB(payload);
        break;
      case 'SAVE_EXPENSES':
        result = handleSaveExpenses(payload);
        break;
      case 'EXEC_DECISION':
        result = handleExecDecision(payload);
        break;
      case 'SUBMIT_EVALUATION':
        result = submitEvaluationResponse(payload);
        break;
      case 'ADMIN_LOGIN':
        result = handleAdminLogin(payload);
        break;
      case 'ADMIN_INIT_SHEETS':
        result = handleAdminInitSheets(payload);
        break;
      case 'ADMIN_GET_LOGS':
        result = handleAdminGetLogs(payload);
        break;
      case 'ADMIN_UPDATE_SETTINGS':
        result = handleAdminUpdateSettings(payload);
        break;
      case 'SETUP_ALL_PPC_SHEETS':
        result = setupAllPpcSheets();
        break;
      case 'GET_PPC_REPORT_DATA':
        result = getPpcReportData(payload.eventId);
        break;
      case 'EXPORT_PPC_REPORT_PDF':
        result = exportPpcReportPdf(payload);
        break;
      case 'EXPORT_PPC_REPORT_DOCX':
        result = exportPpcReportDocx(payload);
        break;
      case 'SEND_ECERTIFICATE_EMAIL':
        result = handleSendECertificateEmail(payload);
        break;
      case 'GET_ECERT_RESEND_PREVIEW':
        result = handleGetECertResendPreview(payload);
        break;
      case 'RESEND_EVENT_ECERTIFICATES':
        result = handleResendEventECertificates(payload);
        break;
      case 'GET_EVENT_REGISTRATIONS':
        result = handleGetEventRegistrations(payload, session);
        break;
      case 'CONSOLIDATE_5111':
        result = consolidateOnsite5111(ss);
        break;
      case 'CONFIRM_RSVP':
      case 'CHECKIN_PARTICIPANT':
        result = handleCheckinParticipant(payload);
        break;
      case 'VERIFY_USER_LOGIN':
        result = handleVerifyUserLogin(payload);
        break;
      case 'LOGOUT_SESSION':
        result = revokeSessionToken_(sessionToken);
        break;
      case 'ADMIN_RESET_LOCKOUT':
        result = resetAuthLockout(payload && payload.username);
        break;
      case 'ADMIN_TOGGLE_LOCKDOWN':
        result = (payload && payload.lock === true) ? activateEmergencyLockdown(payload.reason) : deactivateEmergencyLockdown();
        break;
      case 'GET_TEAM_ACCOUNTS':
        result = handleGetTeamAccounts();
        break;
      case 'SAVE_TEAM_ACCOUNT':
        result = handleSaveTeamAccount(payload);
        break;
      case 'GET_TEAM_MEMBERS':
        result = handleGetTeamMembers();
        break;
      case 'SAVE_TEAM_MEMBERS':
        result = handleSaveTeamMembers(payload);
        break;
      case 'ADD_TEAM_MEMBER':
        result = handleAddOrUpdateTeamMember(payload);
        break;
      case 'DELETE_TEAM_MEMBER':
        result = handleDeleteTeamMember(payload);
        break;
      case 'PURGE_DEMO_TEAM_MEMBERS':
        result = handlePurgeDemoTeamMembers(payload);
        break;
      case 'APPROVE_REVISION_UNLOCK':
        result = handleApproveRevisionUnlock(payload);
        break;
      case 'REJECT_REVISION':
        result = handleRejectRevision(payload);
        break;
      case 'UPDATE_OPERATION_CHECKLIST':
        result = handleUpdateOperationChecklist(payload);
        break;
      case 'LOG_AUDIT_TRAIL':
        result = handleLogAuditTrail(payload);
        break;
      case 'DELETE_REGISTRATION':
        result = handleDeleteRegistration(payload);
        break;
      case 'UPDATE_REGISTRATION':
        result = handleUpdateRegistration(payload);
        break;
      case 'CANCEL_CHECKIN':
      case 'UNDO_CHECKIN':
        result = handleCancelCheckin(payload);
        break;
      case 'REGISTER_WALKIN':
        result = handleRegisterWalkin(payload);
        break;
      case 'IMPORT_REGISTRATIONS':
        result = handleBatchImportRegistrations(payload);
        break;
      case 'GET_ANNUAL_PLANS':
        result = handleGetAnnualPlans();
        break;
      case 'SAVE_ANNUAL_PLANS':
        result = handleSaveAnnualPlans(payload);
        break;
      case 'DELETE_ANNUAL_PLAN':
        result = handleDeleteAnnualPlan(payload);
        break;
      case 'TOGGLE_SKIP_ECERT':
        result = handleToggleSkipECert(payload);
        break;
      case 'DELETE_EVENT_REQUEST':
        result = handleDeleteEventRequest(payload, session);
        break;
      case 'GET_SIGNATURES_VAULT':
        result = handleGetSignaturesVault(payload);
        break;
      case 'SAVE_SIGNATURE_TO_VAULT':
        result = handleSaveSignatureToVault(payload);
        break;
      case 'SAVE_EVENT_SIGNATURES':
        result = handleSaveEventSignatures(payload);
        break;
      case 'UPDATE_COURSE_TOPIC':
        result = handleUpdateCourseTopic(payload);
        break;
      case 'UPDATE_TEAM_B_ATTENDEES':
        result = handleUpdateTeamBAttendees(payload);
        break;
      case 'GET_FY2569_TU_DATA':
        result = handleGetFy2569TuData();
        break;
      case 'SAVE_FY2569_TU_DATA':
        result = handleSaveFy2569TuData(payload);
        break;
      case 'MIGRATE_EVENTS_TO_FY2569_TU':
        result = handleMigrateEventsToFy2569Tu(payload);
        break;
      case 'SYNC_PULSE':
        result = handleSyncPulse(payload);
        break;
      case 'CLEAR_EVENT_ROSTER_BATCH':
        result = handleClearEventRosterBatch(payload);
        break;
      default:
        throw new Error('ไม่พบ Action ที่ระบุ: ' + action);
    }

    let syncMeta = null;
    if (!isReadOnly && action !== 'ADMIN_LOGIN' && action !== 'VERIFY_USER_LOGIN') {
      invalidateInitialDataCache_();
      syncMeta = bumpSyncRevision_(action, payload, result);
    } else if (action === 'PING' || action === 'GET_INITIAL_DATA') {
      syncMeta = getSyncState_();
    }

    const respObj = {
      status: 'SUCCESS',
      data: result,
      version: SYSTEM_VERSION,
      meta: { appVersion: SYSTEM_VERSION, releaseDate: SYSTEM_RELEASE_DATE, entityId: ENTITY_ID }
    };
    if (syncMeta) {
      respObj.syncRev = syncMeta.syncRev;
      respObj.lastChange = syncMeta.lastChange;
    }
    return createJsonResponse(respObj);
  } catch (err) {
    return createJsonResponse({ status: 'ERROR', message: err.toString(), version: SYSTEM_VERSION });
  } finally {
    if (lock) {
      try { lock.releaseLock(); } catch(e) {}
    }
  }
}

function createJsonResponse(data) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

// ------------------- PING & HEALTH CHECK -------------------

function handlePing() {
  const ss = getSpreadsheet();
  const syncState = getSyncState_();
  return {
    pong: true,
    serverTime: new Date().toISOString(),
    spreadsheetId: ss.getId(),
    spreadsheetName: ss.getName(),
    version: SYSTEM_VERSION,
    syncRev: syncState.syncRev,
    lastChange: syncState.lastChange
  };
}

// ------------------- INITIAL DATA FETCH (WITH 60s CHUNKED CACHE) -------------------

const INITIAL_DATA_CACHE_PREFIX = 'twp_init_v1_';
const INITIAL_DATA_CACHE_TTL = 60; // seconds; auto-invalidated on any write

function getCachedInitialData_() {
  try {
    const cache = CacheService.getScriptCache();
    const metaRaw = cache.get(INITIAL_DATA_CACHE_PREFIX + 'meta');
    if (!metaRaw) return null;
    const meta = JSON.parse(metaRaw);
    if (!meta || !meta.chunks || meta.ver !== SYSTEM_VERSION) return null;
    const keys = [];
    for (let i = 0; i < meta.chunks; i++) keys.push(INITIAL_DATA_CACHE_PREFIX + 'c_' + i);
    const map = cache.getAll(keys);
    let joined = '';
    for (let i = 0; i < meta.chunks; i++) {
      const part = map[INITIAL_DATA_CACHE_PREFIX + 'c_' + i];
      if (part == null) return null;
      joined += part;
    }
    return JSON.parse(joined);
  } catch (err) {
    Logger.log('[CacheReadSkip] ' + err);
    return null;
  }
}

function setCachedInitialData_(obj) {
  try {
    const str = JSON.stringify(obj);
    const CHUNK_SIZE = 90000;
    const chunks = Math.ceil(str.length / CHUNK_SIZE);
    if (chunks > 12) return; // safety cap (~1MB)
    const cache = CacheService.getScriptCache();
    const putObj = {};
    for (let i = 0; i < chunks; i++) {
      putObj[INITIAL_DATA_CACHE_PREFIX + 'c_' + i] = str.slice(i * CHUNK_SIZE, (i + 1) * CHUNK_SIZE);
    }
    putObj[INITIAL_DATA_CACHE_PREFIX + 'meta'] = JSON.stringify({ chunks: chunks, ver: SYSTEM_VERSION, ts: Date.now() });
    cache.putAll(putObj, INITIAL_DATA_CACHE_TTL);
  } catch (err) {
    Logger.log('[CacheWriteSkip] ' + err);
  }
}

function invalidateInitialDataCache_() {
  try {
    CacheService.getScriptCache().remove(INITIAL_DATA_CACHE_PREFIX + 'meta');
  } catch (err) {
    Logger.log('[CacheInvalidateSkip] ' + err);
  }
}

function buildCalendarSchedules_(requests) {
  const scheduledStatuses = { WAITING_B: true, WAITING_EXEC: true, APPROVED: true, COMPLETED: true };
  return (requests || []).filter(function(r) {
    return r && r.eventDate && scheduledStatuses[String(r.status || '').trim().toUpperCase()];
  }).map(function(r) {
    const meta = r.salesIntakeMeta || (r.operationChecklist && r.operationChecklist.salesIntakeMeta) || {};
    const topic = String(r.courseTopic || r.customTopic || r.activityType || 'กิจกรรมอบรม').trim();
    const reqName = String(r.saleName || r.createdBy || 'ฝ่ายขาย').replace(/\s*\([^)]*\)\s*/g, '').trim();
    const school = String(r.schoolName || '').trim();
    const prov = String(r.province || '').trim();
    const venue = String(r.venueType || '').trim();
    const locParts = [school, venue, prov ? ('จ.' + prov) : ''].filter(Boolean);
    return {
      eventId: String(r.eventId || ''),
      eventDate: String(r.eventDate || ''),
      province: prov,
      schoolName: school,
      venueType: venue,
      location: locParts.join(' • '),
      requesterName: reqName,
      courseTopic: topic,
      activityType: String(r.activityType || ''),
      trainingTypes: Array.isArray(meta.trainingTypes) ? meta.trainingTypes : [],
      status: String(r.status || ''),
      topicSummary: topic.slice(0, 120)
    };
  });
}

function isRequestOwnedBySalesUser_(req, session) {
  if (!req || !session) return false;
  const sUser = String(session.username || '').trim().toLowerCase();
  const sName = String(session.fullName || '').replace(/\s*\([^)]*\)\s*/g, '').trim().toLowerCase();
  const meta = req.salesIntakeMeta || (req.operationChecklist && req.operationChecklist.salesIntakeMeta) || {};
  const subUser = String(meta.submittedByUsername || '').trim().toLowerCase();
  if (sUser && subUser && subUser === sUser) return true;
  const saleClean = String(req.saleName || '').replace(/\s*\([^)]*\)\s*/g, '').trim().toLowerCase();
  const creatorClean = String(req.createdBy || '').replace(/\s*\([^)]*\)\s*/g, '').trim().toLowerCase();
  if (sName && (saleClean === sName || creatorClean === sName || (sName.length >= 4 && saleClean.indexOf(sName) !== -1))) return true;
  return false;
}

function scopeInitialDataForSession_(fullData, session) {
  const calendarSchedules = buildCalendarSchedules_(fullData.requests || []);
  const role = session && session.teamRole ? String(session.teamRole).toUpperCase() : '';
  if (role === 'TEAM_A_MEMBER') {
    return {
      masterData: fullData.masterData || { provinces: [], sales: [], schools: [] },
      requests: (fullData.requests || []).filter(function(r) { return isRequestOwnedBySalesUser_(r, session); }),
      calendarSchedules: calendarSchedules,
      evaluations: [],
      teamMembers: [],
      teamAccounts: [],
      annualPlans: [],
      fy2569Projects: [],
      fy2569TuLedger: [],
      rosterFilesByEvent: {},
      globalBranding: fullData.globalBranding || {},
      cardOrderConfig: fullData.cardOrderConfig || {},
      syncRev: fullData.syncRev || 0,
      lastChange: fullData.lastChange || null,
      recentChanges: [],
      activeDevices: fullData.activeDevices || [],
      scopedRole: 'TEAM_A_MEMBER'
    };
  }
  const cloned = Object.assign({}, fullData);
  cloned.calendarSchedules = calendarSchedules;
  return cloned;
}

function getInitialData(session) {
  const cached = getCachedInitialData_();
  if (cached) return scopeInitialDataForSession_(cached, session);

  const ss = getSpreadsheet();
  
  // ตรวจสอบและสร้างชีตอัตโนมัติเฉพาะเมื่อยังไม่มีชีตหลัก (ลดหน่วงจาก ~19s เหลือ ~2s)
  if (!ss.getSheetByName('Event_Requests') || !ss.getSheetByName('PPC_Master')) {
    ensureRequiredSheets(ss);
  }

  // ดึง PPC Master Data
  const ppcSheet = ss.getSheetByName('PPC_Master');
  const ppcData = ppcSheet.getDataRange().getValues();
  const masterData = {
    provinces: [],
    sales: [],
    schools: []
  };

  const provinceSet = new Set();
  const salesMap = new Map();

  for (let i = 1; i < ppcData.length; i++) {
    const row = ppcData[i];
    if (!row[0] && !row[1]) continue;
    const zone = String(row[0] || '').trim();
    const prov = String(row[1] || '').trim();
    const saleId = String(row[2] || '').trim();
    const saleName = String(row[3] || '').trim();
    const schoolId = String(row[4] || '').trim();
    const schoolName = String(row[5] || '').trim();
    const tier = String(row[6] || '').trim();

    if (prov) provinceSet.add(prov);
    if (saleName && !salesMap.has(saleName)) {
      salesMap.set(saleName, { saleId, saleName, province: prov, zone });
    }
    if (schoolId) {
      masterData.schools.push({ schoolId, schoolName, province: prov, zone, tier, saleName });
    }
  }

  masterData.provinces = Array.from(provinceSet).sort();
  masterData.sales = Array.from(salesMap.values());

  // ดึง QR Tokens เพื่อผูกรหัสลับแบบ Zero-Trust
  const tokenSheet = ss.getSheetByName('QR_Tokens');
  const tokenRows = tokenSheet ? tokenSheet.getDataRange().getValues() : [];
  const tokenMap = {};
  for (let i = 1; i < tokenRows.length; i++) {
    const tr = tokenRows[i];
    if (tr[0] && tr[1]) {
      tokenMap[tr[1]] = tr[0]; // eventId -> Token_ID
    }
  }

  // ดึง Event Requests
  const reqSheet = ss.getSheetByName('Event_Requests');
  const reqRows = reqSheet.getDataRange().getValues();
  const requests = [];
  const seenEventIds = new Set();

  for (let i = 1; i < reqRows.length; i++) {
    const r = reqRows[i];
    if (String(r[2] || '').trim().toUpperCase() === 'CANCELLED_DELETED') continue;
    const hasData = !!(r[3] || r[4] || r[6] || r[7] || r[8] || r[10] || r[14] || r[15]);
    if (!r[0] && !hasData) continue;

    let eventId = String(r[0] || '').trim();

    // 1. AUTO-HEAL MISSING ID: If Event_ID is blank, auto-assign valid unique ID and write to sheet
    if (!eventId || eventId === 'undefined' || eventId === 'null') {
      eventId = 'EVT-' + Utilities.formatDate(r[1] ? new Date(r[1]) : new Date(), "GMT+7", "yyyyMMdd") + '-' + Math.floor(1000 + Math.random() * 9000);
      try {
        reqSheet.getRange(i + 1, 1).setValue(eventId);
      } catch(e) {}
      r[0] = eventId;
    }

    // 2. AUTO-HEAL DUPLICATE ID: If Event_ID already seen, auto-deduplicate
    if (seenEventIds.has(eventId)) {
      eventId = 'EVT-' + Utilities.formatDate(r[1] ? new Date(r[1]) : new Date(), "GMT+7", "yyyyMMdd") + '-' + Math.floor(1000 + Math.random() * 9000);
      try {
        reqSheet.getRange(i + 1, 1).setValue(eventId);
      } catch(e) {}
      r[0] = eventId;
    }
    seenEventIds.add(eventId);

    let actualExp = null;
    if (r[42]) {
      try {
        actualExp = typeof r[42] === 'string' ? JSON.parse(r[42]) : r[42];
      } catch (e) {
        actualExp = null;
      }
    } else if (r[35] && typeof r[35] === 'string' && r[35].trim().startsWith('{')) {
      try {
        actualExp = JSON.parse(r[35]);
      } catch (e) {
        actualExp = null;
      }
    }

    const isEvt5111 = (eventId === 'EVT-20261116-5111' || eventId.includes('5111'));
    let speakerVal = r[16] || '';
    if (isEvt5111 && (!speakerVal || speakerVal.includes('ประสาน'))) {
      speakerVal = '黎艳玲 Elaine Li';
    }
    let sigVal = r[40] || '';
    if (isEvt5111 && !sigVal) {
      sigVal = 'assets/speaker_elaine_li_sig.png';
    }

    requests.push({
      eventId: r[0],
      createdAt: r[1],
      status: r[2],
      activityType: r[3],
      courseTopic: (isEvt5111 && (!r[4] || r[4] === 'อบรมใหญ่')) ? 'Beyond the textbook! Transform Reading & Writing into Active Learning' : r[4],
      customTopic: r[5],
      eventDate: r[6] ? Utilities.formatDate(new Date(r[6]), "GMT+7", "yyyy-MM-dd") : '',
      province: r[7],
      saleName: (r[8] && String(r[8]).includes('สมชาย')) ? 'กิตติศักดิ์ ฉันทวุฒินันท์' : (r[8] || ''),
      schoolId: r[9],
      schoolName: r[10],
      speakerType: r[11],
      venueType: r[12],
      objective: r[13],
      targetSales: Number(r[14]) || 0,
      estBudget: Number(r[15]) || 0,
      teamBSpeaker: speakerVal,
      teamBNotes: r[17] || '',
      actualBudget: Number(r[18]) || 0,
      createdBy: (r[19] && String(r[19]).includes('สมชาย')) ? 'กิตติศักดิ์ ฉันทวุฒินันท์ (หัวหน้าทีมขาย A)' : (r[19] || ''),
      reviewedBy: (r[20] && String(r[20]).includes('สมชาย')) ? 'ฝ่ายวิชาการ (ทีม B)' : (r[20] || ''),
      approvedBy: r[21] || '',
      lastModifiedBy: (r[22] && String(r[22]).includes('สมชาย')) ? 'กิตติศักดิ์ ฉันทวุฒินันท์ (หัวหน้าทีมขาย A)' : (r[22] || ''),
      submittedToBAt: r[23] || '',
      reviewedByBAt: r[24] || '',
      approvedAt: r[25] || '',
      pdfUrl: r[26] || '',
      needAccommodation: r[27] || 'NO',
      roomCount: Number(r[28]) || 0,
      needTransportation: r[29] || 'NO',
      transportDetails: r[30] || '',
      docxUrl: r[31] || '',
      isOutOfPlan: r[32] || 'NO',
      outOfPlanReason: r[33] || '',
      annualPlanId: r[34] || '',
      actualExpenses: actualExp,
      actualExpensesTotal: actualExp ? ((Number(actualExp.expSpeaker)||0) + (Number(actualExp.expTravel)||0) + (Number(actualExp.expAccom)||0) + (Number(actualExp.expFood)||0) + (Number(actualExp.expDocKit)||0) + (Number(actualExp.expVenue)||0) + (Number(actualExp.expMisc)||0)) : (Number(r[18]) || 0),
      token: tokenMap[r[0]] || (r[36] || ''),
      expectedTrainees: (r[35] !== '' && r[35] !== undefined && r[35] !== null) ? Number(r[35]) : 50,
      actualTrainees: (r[36] !== '' && r[36] !== undefined && r[36] !== null) ? Number(r[36]) : ((r[35] !== '' && r[35] !== undefined && r[35] !== null) ? Number(r[35]) : 50),
      needCatering: r[37] || 'NO',
      needProductMedia: r[38] || 'NO',
      otherSupportDetails: r[39] || '',
      speakerSignature: sigVal || (function() { try { var arr = r[41] ? JSON.parse(r[41]) : []; return (arr[0] && arr[0].signature) ? arr[0].signature : ''; } catch(e) { return ''; } })(),
      speakers: (function() {
        var arr = [];
        if (r[41]) { try { arr = JSON.parse(r[41]); } catch(e) { arr = []; } }
        if (Array.isArray(arr) && arr.length > 0 && sigVal && !arr[0].signature) {
          arr[0].signature = sigVal;
        }
        return Array.isArray(arr) ? arr : [];
      })(),
      skipECert: (r[43] === 'YES' || r[43] === true || false),
      approverSignature: r[44] || '',
      executiveSignature: r[44] || '',
      operationChecklist: r[45] ? (function() { try { return JSON.parse(r[45]); } catch(e) { return {}; } })() : {},
      salesIntakeMeta: r[45] ? (function() { try { var p = JSON.parse(r[45]); return (p && p.salesIntakeMeta) ? p.salesIntakeMeta : null; } catch(e) { return null; } })() : null,
      updatedAt: r[46] ? String(r[46]) : (r[25] || r[24] || r[23] || r[1] || ''),
      eventBranding: parseEventBranding_(r[47]),
      rowIndex: i + 1
    });
  }

  // ดึงสถิติ Evaluation (รองรับทั้งแถวเก่า 5 ข้อ และแถวใหม่ครบ 10 ข้อ ไม่กระทบข้อมูลเดิม)
  const evalSheet = ss.getSheetByName('Evaluation_Responses');
  const evalRows = evalSheet ? evalSheet.getDataRange().getValues() : [];
  const evalMap = {};
  for (let i = 1; i < evalRows.length; i++) {
    const er = evalRows[i];
    const eId = String(er[1] || '').trim();
    if (!eId) continue;
    if (!evalMap[eId]) {
      evalMap[eId] = { count: 0, totalScore: 0, totalQuestions: 0 };
    }
    evalMap[eId].count += 1;
    const base5 = (Number(er[3]) || 0) + (Number(er[4]) || 0) + (Number(er[5]) || 0) + (Number(er[6]) || 0) + (Number(er[7]) || 0);
    const hasQ6To10 = (er.length >= 15) && (Number(er[10]) > 0 || Number(er[11]) > 0 || Number(er[12]) > 0 || Number(er[13]) > 0 || Number(er[14]) > 0);
    if (hasQ6To10) {
      const extra5 = (Number(er[10]) || 0) + (Number(er[11]) || 0) + (Number(er[12]) || 0) + (Number(er[13]) || 0) + (Number(er[14]) || 0);
      evalMap[eId].totalScore += (base5 + extra5);
      evalMap[eId].totalQuestions += 10;
    } else {
      evalMap[eId].totalScore += base5;
      evalMap[eId].totalQuestions += 5;
    }
  }

  // ดึงสถิติ Onsite Registrations
  const regSheet = ss.getSheetByName('Onsite_Registrations');
  const regMap = {};
  if (regSheet) {
    const regRows = regSheet.getDataRange().getValues();
    for (let i = 1; i < regRows.length; i++) {
      const rr = regRows[i];
      const rEventId = rr[1];
      if (!rEventId) continue;
      if (!regMap[rEventId]) {
        regMap[rEventId] = { total: 0, checkedIn: 0, walkIns: 0 };
      }
      regMap[rEventId].total += 1;
      if (rr[8] === 'CHECKED_IN') regMap[rEventId].checkedIn += 1;
      if (rr[10] === 'WALK_IN') regMap[rEventId].walkIns += 1;
    }
  }

  // ผูกคะแนนเฉลี่ยและสถิติ Onsite ลงใน Requests
  requests.forEach(function(req) {
    const stats = evalMap[req.eventId];
    if (stats && stats.count > 0 && stats.totalQuestions > 0) {
      req.evalCount = stats.count;
      req.evalAvg = Number((stats.totalScore / stats.totalQuestions).toFixed(2));
    } else {
      req.evalCount = 0;
      req.evalAvg = 0;
    }

    const rStats = regMap[req.eventId];
    if (rStats) {
      req.onsiteTotal = rStats.total;
      req.onsiteCheckedIn = rStats.checkedIn;
      req.onsiteWalkIns = rStats.walkIns;
      if (req.eventId === 'EVT-20261116-5111' || req.eventId.includes('5111')) {
        req.actualTrainees = rStats.checkedIn;
      }
    } else {
      req.onsiteTotal = 0;
      req.onsiteCheckedIn = 0;
      req.onsiteWalkIns = 0;
    }
  });

  // รวมตัวเลือกอัตโนมัติ (Auto-Learned Options จากประวัติที่เคยบันทึก)
  const optionSets = {
    activityTypes: new Set(['อบรมวิชาการ', 'Workshop เชิงปฏิบัติการ', 'Workshop Hosting', 'ติวนักเรียน', 'สัมมนาวิชาการผู้บริหาร', 'อบรมออนไลน์']),
    courseTopics: new Set(['อบรมคศ.3-4 นวัตกรรมการเรียนรู้', 'Active Learning สู่สมรรถนะผู้เรียน', 'Coding & STEM Education', 'เทคนิคการวัดและประเมินผล', 'AI เพื่อการจัดการเรียนการสอน']),
    speakerTypes: new Set(['อาจารย์ที่ปรึกษา', 'ทีมวิชาการภายใน', 'อาจารย์ภายนอก', 'Supplier/Partner']),
    venueTypes: new Set(['โรงเรียน', 'โรงแรม', 'ออนไลน์ (Zoom/Meet)', 'หอประชุมประจำจังหวัด']),
    teamBSpeakers: new Set(['วิทยากรประจำหลักสูตร', 'อาจารย์ผู้ทรงคุณวุฒิ']),
    transportDetails: new Set(['รถตู้รับ-ส่งสนามบิน-โรงแรม', 'รถตู้รับ-ส่งสถานีรถไฟ-โรงเรียน', 'รถตู้บริษัทพร้อมคนขับ'])
  };

  requests.forEach(function(req) {
    if (req.activityType) optionSets.activityTypes.add(req.activityType);
    if (req.courseTopic) optionSets.courseTopics.add(req.courseTopic);
    if (req.speakerType) optionSets.speakerTypes.add(req.speakerType);
    if (req.venueType) optionSets.venueTypes.add(req.venueType);
    if (req.teamBSpeaker) optionSets.teamBSpeakers.add(req.teamBSpeaker);
    if (req.transportDetails) optionSets.transportDetails.add(req.transportDetails);
  });

  const autoOptions = {
    activityTypes: Array.from(optionSets.activityTypes),
    courseTopics: Array.from(optionSets.courseTopics),
    speakerTypes: Array.from(optionSets.speakerTypes),
    venueTypes: Array.from(optionSets.venueTypes),
    teamBSpeakers: Array.from(optionSets.teamBSpeakers),
    transportDetails: Array.from(optionSets.transportDetails)
  };

  // Load Incident_Logs
  const incSheet = ss.getSheetByName('Incident_Logs');
  const incRows = incSheet ? incSheet.getDataRange().getValues() : [];
  const incidentLogs = [];
  for (let i = 1; i < incRows.length; i++) {
    const ir = incRows[i];
    if (ir[0]) {
      incidentLogs.push({
        logId: String(ir[0]),
        eventId: String(ir[1] || ''),
        createdAt: ir[2] ? Utilities.formatDate(new Date(ir[2]), "GMT+7", "yyyy-MM-dd HH:mm") : '',
        category: String(ir[3] || 'GENERAL'),
        severity: String(ir[4] || 'NORMAL'),
        details: String(ir[5] || ''),
        resolution: String(ir[6] || ''),
        operatorName: String(ir[7] || 'Team B')
      });
    }
  }

  // Load Audit_Logs
  const auditSheet = ss.getSheetByName('Audit_Logs');
  const auditRows = auditSheet ? auditSheet.getDataRange().getValues() : [];
  const auditLogs = [];
  for (let i = 1; i < auditRows.length; i++) {
    const ar = auditRows[i];
    if (ar[0]) {
      auditLogs.push({
        logId: String(ar[0]),
        eventId: String(ar[1] || ''),
        createdAt: ar[2] ? Utilities.formatDate(new Date(ar[2]), "GMT+7", "yyyy-MM-dd HH:mm") : '',
        operatorName: String(ar[3] || 'System'),
        actionType: String(ar[4] || 'UPDATE'),
        details: String(ar[5] || ''),
        oldData: ar[6] || '',
        newData: ar[7] || ''
      });
    }
  }

  const fy2569Data = (function() {
    try { return handleGetFy2569TuData() || { projects: [], ledger: [] }; }
    catch(e) { Logger.log('[FY2569ReadSkip] ' + e); return { projects: [], ledger: [] }; }
  })();
  const syncStateNow = getSyncState_();

  const initialDataResult = {
    masterData: masterData,
    requests: requests.reverse(), // คำขอล่าสุดขึ้นก่อน
    autoOptions: autoOptions,
    systemVersion: SYSTEM_VERSION,
    incidentLogs: incidentLogs,
    auditLogs: auditLogs,
    teamMembers: (function() {
      try {
        const sheet = ss.getSheetByName('Team_Directory');
        if (!sheet || sheet.getLastRow() <= 1) return [];
        const rows = sheet.getDataRange().getValues();
        const list = [];
        for (let r = 1; r < rows.length; r++) {
          const row = rows[r];
          const id = String(row[0] || '').trim();
          const name = String(row[1] || '').trim();
          const team = String(row[2] || '').trim();
          const pos = String(row[3] || '').trim();
          const comp = String(row[4] || '').trim();
          const active = String(row[7] || '').trim().toUpperCase();
          if (id && name && active !== 'FALSE' && active !== 'NO') {
            list.push({ id: id, name: name, team: team, position: pos, company: comp });
          }
        }
        return list;
      } catch(e) { return []; }
    })(),
    teamAccounts: (function() {
      const accSheet = ss.getSheetByName('Team_Accounts');
      if (!accSheet) return [];
      const rows = accSheet.getDataRange().getValues();
      const accounts = [];
      for (let i = 1; i < rows.length; i++) {
        const r = rows[i];
        if (r[0] && r[1]) {
          accounts.push({
            userId: String(r[0]),
            username: String(r[1]),
            hasPassword: Boolean(r[2]),
            fullName: String(r[3]),
            teamRole: String(r[4]),
            assignedZone: String(r[5] || 'ALL'),
            status: String(r[6] || 'ACTIVE')
          });
        }
      }
      return accounts;
    })(),
    annualPlans: (function() {
      try {
        const apRes = handleGetAnnualPlans();
        return (apRes && Array.isArray(apRes.plans)) ? apRes.plans : [];
      } catch(e) {
        return [];
      }
    })(),
    fy2569Projects: fy2569Data.projects || [],
    fy2569TuLedger: fy2569Data.ledger || [],
    rosterFilesByEvent: getActiveRosterFilesMap_(ss),
    globalBranding: getGlobalBranding_(ss),
    cardOrderConfig: getCardOrderConfig_(ss),
    syncRev: syncStateNow.syncRev,
    lastChange: syncStateNow.lastChange,
    recentChanges: syncStateNow.recentChanges,
    activeDevices: getActiveDevicesFromCache_()
  };
  setCachedInitialData_(initialDataResult);
  return scopeInitialDataForSession_(initialDataResult, session);
}

// ------------------- TEAM A: CREATE / EDIT REQUEST & SALES INTAKE GATE -------------------

function parseChecklistCellSafe_(raw) {
  if (!raw) return {};
  try {
    const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
    return (parsed && typeof parsed === 'object') ? parsed : {};
  } catch (e) { return {}; }
}

function buildSalesIntakeMeta_(payload, session, existingMeta, isEdit, now) {
  const prev = (existingMeta && typeof existingMeta === 'object') ? existingMeta : {};
  const types = Array.isArray(payload.trainingTypes)
    ? payload.trainingTypes.map(function(t) { return sanitizeSheetCell_(String(t || '').trim()); }).filter(Boolean)
    : (Array.isArray(prev.trainingTypes) ? prev.trainingTypes : []);
  const timeline = Array.isArray(prev.timeline) ? prev.timeline.slice(-15) : [];
  timeline.push({
    at: now,
    by: (session && session.fullName) || payload.operatorName || payload.saleName || 'ฝ่ายขาย',
    action: isEdit ? 'SALE_EDITED' : 'SALE_SUBMITTED',
    note: isEdit ? 'ปรับปรุงรายละเอียดคำขอและส่งพิจารณาใหม่' : 'ส่งคำขอจัดอบรมเข้าคิวพิจารณา'
  });
  return {
    trainingTypes: types,
    otherTrainingType: sanitizeSheetCell_(payload.otherTrainingType !== undefined ? payload.otherTrainingType : (prev.otherTrainingType || '')),
    salesBrief: sanitizeSheetCell_(payload.salesBrief !== undefined ? payload.salesBrief : (prev.salesBrief || '')),
    submittedByUsername: prev.submittedByUsername || (session && session.username ? String(session.username).trim().toLowerCase() : ''),
    submittedByName: prev.submittedByName || (session && session.fullName ? String(session.fullName) : String(payload.saleName || '')),
    intakeStage: payload.intakeStage || prev.intakeStage || 'STANDARD',
    leadReviewNote: prev.leadReviewNote || '',
    leadReviewedBy: prev.leadReviewedBy || '',
    leadReviewedAt: prev.leadReviewedAt || '',
    timeline: timeline
  };
}

function createRequestTeamA(payload, session) {
  const ss = getSpreadsheet();
  const sheet = ss.getSheetByName('Event_Requests');
  const now = new Date().toISOString();
  const role = session && session.teamRole ? String(session.teamRole).toUpperCase() : '';
  const isSalesMember = role === 'TEAM_A_MEMBER';
  const isIntakeFlow = isSalesMember || String(payload.intakeStage || '').toUpperCase() === 'SALES_INTAKE';
  // EDIT_REQUEST_A_CHECK: Support editing request prior to Team B review
  if (payload.eventId) {
    const data = sheet.getDataRange().getValues();
    let targetRowIndex = -1;
    let existingStatus = '';
    let oldValues = null;
    let existingChecklist = {};

    for (let r = 1; r < data.length; r++) {
      if (String(data[r][0]).trim() === String(payload.eventId).trim()) {
        targetRowIndex = r + 1; // 1-based index
        existingStatus = String(data[r][2]).trim();
        existingChecklist = parseChecklistCellSafe_(data[r][45]);
        oldValues = {
          topic: data[r][4],
          school: data[r][10],
          targetSales: data[r][14],
          estBudget: data[r][15],
          saleName: data[r][8],
          createdBy: data[r][19]
        };
        break;
      }
    }

    if (targetRowIndex > -1) {
      if (isSalesMember) {
        const fakeReq = { saleName: oldValues.saleName, createdBy: oldValues.createdBy, salesIntakeMeta: existingChecklist.salesIntakeMeta || null };
        if (!isRequestOwnedBySalesUser_(fakeReq, session)) {
          throw new Error('ERR_FORBIDDEN: ไม่อนุญาตให้แก้ไขคำขอของพนักงานขายท่านอื่น');
        }
        if (existingStatus !== 'WAITING_A_LEAD' && existingStatus !== 'RETURNED_TO_SALE') {
          throw new Error('คำขอนี้อยู่ในขั้นตอนดำเนินการต่อแล้ว (' + existingStatus + ') ไม่สามารถแก้ไขได้โดยตรง กรุณาติดต่อ ผจก.ธุรการขาย');
        }
      }
      if (existingStatus === 'APPROVED' || existingStatus === 'COMPLETED') {
        throw new Error('ไม่อนุญาตให้แก้ไขโครงการที่ได้รับการอนุมัติงบประมาณแล้ว (Status: ' + existingStatus + ') เพื่อความถูกต้องตามระเบียบการเงิน');
      }
      if (existingStatus === 'WAITING_EXEC') {
        throw new Error('คำขอนี้อยู่ระหว่างการพิจารณาอนุมัติของผู้บริหาร ไม่สามารถแก้ไขได้โดยตรง');
      }

      const operator = sanitizeSheetCell_(payload.operatorName || (session && session.fullName) || payload.saleName || 'ทีม A (Sales)');
      if (isSalesMember && existingStatus === 'RETURNED_TO_SALE') {
        sheet.getRange(targetRowIndex, 3).setValue('WAITING_A_LEAD');
      }
      sheet.getRange(targetRowIndex, 4).setValue(sanitizeSheetCell_(payload.activityType || ''));
      sheet.getRange(targetRowIndex, 5).setValue(sanitizeSheetCell_(payload.courseTopic || ''));
      sheet.getRange(targetRowIndex, 6).setValue(sanitizeSheetCell_(payload.customTopic || ''));
      sheet.getRange(targetRowIndex, 7).setValue(sanitizeSheetCell_(payload.eventDate || ''));
      sheet.getRange(targetRowIndex, 8).setValue(sanitizeSheetCell_(payload.province || ''));
      sheet.getRange(targetRowIndex, 9).setValue(sanitizeSheetCell_(payload.saleName || ''));
      sheet.getRange(targetRowIndex, 10).setValue(sanitizeSheetCell_(payload.schoolId || ''));
      sheet.getRange(targetRowIndex, 11).setValue(sanitizeSheetCell_(payload.schoolName || ''));
      sheet.getRange(targetRowIndex, 12).setValue(sanitizeSheetCell_(payload.speakerType || ''));
      sheet.getRange(targetRowIndex, 13).setValue(sanitizeSheetCell_(payload.venueType || ''));
      sheet.getRange(targetRowIndex, 14).setValue(sanitizeSheetCell_(payload.objective || ''));
      sheet.getRange(targetRowIndex, 15).setValue(Number(payload.targetSales) || 0);
      sheet.getRange(targetRowIndex, 16).setValue(Number(payload.estBudget) || 0);
      sheet.getRange(targetRowIndex, 23).setValue(operator); // Last_Modified_By
      sheet.getRange(targetRowIndex, 28).setValue(payload.needAccommodation ? 'YES' : 'NO');
      sheet.getRange(targetRowIndex, 29).setValue(Number(payload.roomCount) || 0);
      sheet.getRange(targetRowIndex, 30).setValue(payload.needTransportation ? 'YES' : 'NO');
      sheet.getRange(targetRowIndex, 31).setValue(payload.transportDetails || '');
      sheet.getRange(targetRowIndex, 33).setValue(payload.isOutOfPlan || 'NO');
      sheet.getRange(targetRowIndex, 34).setValue(payload.outOfPlanReason || '');
      sheet.getRange(targetRowIndex, 35).setValue(payload.annualPlanId || '');
      const editTrainees = Number(payload.expectedTrainees) || 50;
      sheet.getRange(targetRowIndex, 36).setValue(editTrainees);
      sheet.getRange(targetRowIndex, 37).setValue(editTrainees);
      sheet.getRange(targetRowIndex, 38).setValue(payload.needCatering === 'YES' ? 'YES' : 'NO');
      sheet.getRange(targetRowIndex, 39).setValue(payload.needProductMedia === 'YES' ? 'YES' : 'NO');
      sheet.getRange(targetRowIndex, 40).setValue(payload.otherSupportDetails || '');
      if (isIntakeFlow || payload.trainingTypes || payload.salesBrief !== undefined) {
        existingChecklist.salesIntakeMeta = buildSalesIntakeMeta_(payload, session, existingChecklist.salesIntakeMeta, true, now);
        sheet.getRange(targetRowIndex, 46).setValue(JSON.stringify(existingChecklist));
      }
      sheet.getRange(targetRowIndex, 47).setValue(now);

      handleLogAuditTrail({
        eventId: payload.eventId,
        operatorName: operator,
        actionType: isSalesMember ? 'SALE_EDIT_INTAKE' : 'EDIT_REQUEST_A',
        details: isSalesMember ? 'พนักงานขายแก้ไขคำขอและส่งให้ ผจก.ธุรการขาย พิจารณา' : 'ทีม A ปรับปรุงคำขอจัดอบรมก่อนทีม B รับงาน',
        oldData: oldValues,
        newData: {
          topic: payload.courseTopic,
          school: payload.schoolName,
          targetSales: payload.targetSales,
          estBudget: payload.estBudget
        }
      });

      return {
        success: true,
        eventId: payload.eventId,
        status: (isSalesMember && existingStatus === 'RETURNED_TO_SALE') ? 'WAITING_A_LEAD' : existingStatus,
        message: 'อัปเดตคำขอจัดอบรม ' + payload.eventId + ' เรียบร้อยแล้ว'
      };
    }
  }
  
  const eventId = (payload.eventId && String(payload.eventId).trim().startsWith('EVT-'))
    ? String(payload.eventId).trim()
    : ('EVT-' + Utilities.formatDate(new Date(), "GMT+7", "yyyyMMdd") + '-' + Math.floor(1000 + Math.random() * 9000));
  const operator = sanitizeSheetCell_(payload.operatorName || (session && session.fullName) || payload.saleName || 'ทีม A (Sales)');
  const initialStatus = isIntakeFlow ? 'WAITING_A_LEAD' : 'WAITING_B';

  const expectedTrainees = (payload.expectedTrainees !== undefined && payload.expectedTrainees !== null && payload.expectedTrainees !== '') ? Number(payload.expectedTrainees) : 50;
  const needCatering = payload.needCatering === 'YES' ? 'YES' : 'NO';
  const needProductMedia = payload.needProductMedia === 'YES' ? 'YES' : 'NO';
  const otherSupportDetails = sanitizeSheetCell_(payload.otherSupportDetails || '');
  const speakersJson = JSON.stringify(payload.speakers || []);
  const speakerSig = payload.speakerSignature || (payload.speakers && payload.speakers[0] ? payload.speakers[0].signature : '') || '';
  const checklistJson = JSON.stringify({
    salesIntakeMeta: buildSalesIntakeMeta_(payload, session, null, false, now)
  });

  const rowData = [
    eventId,
    now,
    initialStatus,
    sanitizeSheetCell_(payload.activityType || ''),
    sanitizeSheetCell_(payload.courseTopic || ''),
    sanitizeSheetCell_(payload.customTopic || ''),
    sanitizeSheetCell_(payload.eventDate || ''),
    sanitizeSheetCell_(payload.province || ''),
    sanitizeSheetCell_(payload.saleName || ''),
    sanitizeSheetCell_(payload.schoolId || ''),
    sanitizeSheetCell_(payload.schoolName || ''),
    sanitizeSheetCell_(payload.speakerType || ''),
    sanitizeSheetCell_(payload.venueType || ''),
    sanitizeSheetCell_(payload.objective || ''),
    Number(payload.targetSales) || 0,
    Number(payload.estBudget) || 0,
    '', // TeamB_Speaker
    '', // TeamB_Notes
    0,  // Actual_Budget
    operator, // Created_By
    '',       // Reviewed_By
    '',       // Approved_By
    operator, // Last_Modified_By
    initialStatus === 'WAITING_B' ? now : '', // Submitted_To_B_At
    '',       // Reviewed_By_B_At
    '',       // Approved_At
    '',       // A4_PDF_Url
    payload.needAccommodation ? 'YES' : 'NO',
    Number(payload.roomCount) || 0,
    payload.needTransportation ? 'YES' : 'NO',
    sanitizeSheetCell_(payload.transportDetails || ''),
    '', // A4_Docx_Url (col 32)
    payload.isOutOfPlan || 'NO', // Is_Out_Of_Plan (col 33)
    sanitizeSheetCell_(payload.outOfPlanReason || ''), // Out_Of_Plan_Reason (col 34)
    sanitizeSheetCell_(payload.annualPlanId || ''), // Annual_Plan_ID (col 35)
    expectedTrainees, // Expected_Trainees (col 36)
    expectedTrainees, // Actual_Trainees default (col 37)
    needCatering, // Need_Catering (col 38)
    needProductMedia, // Need_Product_Media (col 39)
    otherSupportDetails, // Other_Support_Details (col 40)
    speakerSig, // Speaker_Signature_Data (col 41)
    speakersJson, // Speakers_JSON (col 42)
    '', // Actual_Expenses_JSON (col 43)
    'NO', // Skip_ECert (col 44)
    '', // Approver_Signature (col 45)
    checklistJson, // Operation_Checklist_JSON (col 46)
    now // Updated_At (col 47)
  ];

  sheet.appendRow(rowData);

  if (initialStatus === 'WAITING_B') {
    sendWorkflowEmailNotification('TEAM_A_CREATED', { eventId: eventId, schoolName: payload.schoolName, province: payload.province, courseTopic: payload.courseTopic || payload.customTopic, eventDate: payload.eventDate, estBudget: payload.estBudget, targetSales: payload.targetSales, saleName: payload.saleName || operator, isOutOfPlan: payload.isOutOfPlan || 'NO', outOfPlanReason: payload.outOfPlanReason || '' });
  } else if (initialStatus === 'WAITING_A_LEAD') {
    sendWorkflowEmailNotification('SALES_INTAKE_WAITING_A_LEAD', { eventId: eventId, schoolName: payload.schoolName, province: payload.province, courseTopic: payload.courseTopic || payload.customTopic, eventDate: payload.eventDate, estBudget: payload.estBudget, targetSales: payload.targetSales, saleName: payload.saleName || operator, trainingTypes: (payload.trainingTypes || []).join(', ') });
  }

  logSystemAction(eventId, isIntakeFlow ? 'SALES_INTAKE_CREATE' : 'TEAM_A_CREATE', operator, {
    status: initialStatus,
    estBudget: payload.estBudget,
    targetSales: payload.targetSales,
    schoolName: payload.schoolName
  });

  return { success: true, eventId: eventId, status: initialStatus };
}

function handleReviewSalesIntake(payload, session) {
  const eventId = String((payload && payload.eventId) || '').trim();
  const decision = String((payload && payload.decision) || '').trim().toUpperCase();
  const note = sanitizeSheetCell_(String((payload && payload.note) || '').trim());
  if (!eventId) throw new Error('กรุณาระบุรหัสคำขอ (eventId)');
  if (['APPROVE_TO_B', 'RETURN_TO_SALE', 'REJECT'].indexOf(decision) === -1) {
    throw new Error('รูปแบบการพิจารณาไม่ถูกต้อง (รองรับ APPROVE_TO_B, RETURN_TO_SALE, REJECT)');
  }
  if ((decision === 'RETURN_TO_SALE' || decision === 'REJECT') && !note) {
    throw new Error('กรุณาระบุเหตุผลหรือหมายเหตุประกอบการส่งกลับ/ไม่อนุมัติ');
  }
  const ss = getSpreadsheet();
  const sheet = ss.getSheetByName('Event_Requests');
  if (!sheet) throw new Error('ไม่พบชีต Event_Requests');
  const data = sheet.getDataRange().getValues();
  let targetRow = -1;
  let rowArr = null;
  for (let r = 1; r < data.length; r++) {
    if (String(data[r][0] || '').trim() === eventId) {
      targetRow = r + 1;
      rowArr = data[r];
      break;
    }
  }
  if (targetRow === -1) throw new Error('ไม่พบคำขอรหัส ' + eventId);
  const currentStatus = String(rowArr[2] || '').trim().toUpperCase();
  if (currentStatus !== 'WAITING_A_LEAD' && currentStatus !== 'RETURNED_TO_SALE') {
    throw new Error('คำขอนี้ไม่อยู่ในสถานะรอ ผจก.ธุรการขาย พิจารณา (สถานะปัจจุบัน: ' + currentStatus + ')');
  }
  const now = new Date().toISOString();
  const reviewer = sanitizeSheetCell_((session && session.fullName) || (payload && payload.operatorName) || 'ผจก.ธุรการขาย');
  const newStatus = decision === 'APPROVE_TO_B' ? 'WAITING_B' : (decision === 'RETURN_TO_SALE' ? 'RETURNED_TO_SALE' : 'REJECTED_BY_A_LEAD');

  const checklist = parseChecklistCellSafe_(rowArr[45]);
  const meta = (checklist.salesIntakeMeta && typeof checklist.salesIntakeMeta === 'object') ? checklist.salesIntakeMeta : {};
  meta.leadReviewNote = note;
  meta.leadReviewedBy = reviewer;
  meta.leadReviewedAt = now;
  const tl = Array.isArray(meta.timeline) ? meta.timeline.slice(-15) : [];
  tl.push({ at: now, by: reviewer, action: decision, note: note || 'เห็นชอบและส่งต่อเข้าสู่กระบวนการปกติ (ทีม B)' });
  meta.timeline = tl;
  checklist.salesIntakeMeta = meta;

  sheet.getRange(targetRow, 3).setValue(newStatus);
  sheet.getRange(targetRow, 23).setValue(reviewer);
  if (decision === 'APPROVE_TO_B') {
    sheet.getRange(targetRow, 24).setValue(now);
  }
  sheet.getRange(targetRow, 46).setValue(JSON.stringify(checklist));
  sheet.getRange(targetRow, 47).setValue(now);

  if (decision === 'APPROVE_TO_B') {
    sendWorkflowEmailNotification('TEAM_A_CREATED', {
      eventId: eventId, schoolName: rowArr[10], province: rowArr[7],
      courseTopic: rowArr[4] || rowArr[5], eventDate: rowArr[6],
      estBudget: rowArr[15], targetSales: rowArr[14],
      saleName: rowArr[8] || reviewer, isOutOfPlan: rowArr[32] || 'NO', outOfPlanReason: rowArr[33] || ''
    });
  } else {
    sendWorkflowEmailNotification('SALES_INTAKE_' + decision, {
      eventId: eventId, schoolName: rowArr[10], province: rowArr[7],
      courseTopic: rowArr[4] || rowArr[5], eventDate: rowArr[6],
      saleName: rowArr[8] || '', submittedByUsername: meta.submittedByUsername || '',
      reviewer: reviewer, note: note
    });
  }

  logSystemAction(eventId, 'TEAM_A_LEAD_' + decision, reviewer, { from: currentStatus, to: newStatus, note: note });
  logSecurityEvent_('SALES_INTAKE_REVIEW', reviewer, 'REVIEW_SALES_INTAKE', 'OK', eventId + ' -> ' + newStatus);

  return {
    success: true,
    eventId: eventId,
    status: newStatus,
    message: decision === 'APPROVE_TO_B'
      ? ('อนุมัติส่งต่อคำขอ ' + eventId + ' เข้าสู่กระบวนการปกติ (รอทีม B) เรียบร้อยแล้ว')
      : (decision === 'RETURN_TO_SALE' ? ('ส่งกลับคำขอ ' + eventId + ' ให้พนักงานขายแก้ไขเรียบร้อยแล้ว') : ('บันทึกไม่อนุมัติคำขอ ' + eventId + ' เรียบร้อยแล้ว'))
  };
}

// ------------------- TEAM B: REVIEW & CONFIRM -------------------

function handleTeamBPickJob(payload) {
  const eventId = payload ? payload.eventId : '';
  if (!eventId) throw new Error('กรุณาระบุ eventId ที่ต้องการรับงาน');
  const operator = payload.operatorName || 'ฝ่ายวิชาการ (ทีม B)';

  const ss = getSpreadsheet();
  const sheet = ss.getSheetByName('Event_Requests');
  const data = sheet.getDataRange().getValues();
  let targetRow = -1;

  for (let i = 1; i < data.length; i++) {
    if (String(data[i][0]).trim() === String(eventId).trim()) {
      targetRow = i + 1;
      break;
    }
  }

  if (targetRow === -1) throw new Error('ไม่พบคำขอ ' + eventId);

  // Set Status to B_PICKED_UP (col 3)
  sheet.getRange(targetRow, 3).setValue('B_PICKED_UP');
  // Set Reviewed_By to operator (col 21)
  sheet.getRange(targetRow, 21).setValue(operator);
  // Set Last_Modified_By (col 23)
  sheet.getRange(targetRow, 23).setValue(operator);
  // Set Reviewed_By_B_At (col 25)
  sheet.getRange(targetRow, 25).setValue(new Date().toISOString());

  logSystemAction(eventId, 'TEAM_B_PICK_JOB', operator, {
    status: 'B_PICKED_UP',
    message: 'ฝ่ายวิชาการ (ทีม B) กดรับงานเข้าคิวปฏิบัติการแล้ว'
  });

  return { success: true, eventId: eventId, status: 'B_PICKED_UP', reviewedBy: operator };
}

function updateReviewTeamB(payload) {
  const { eventId, decision, teamBSpeaker, teamBNotes, actualBudget, operatorName, reviewedBy, actualTrainees, speakerSignature, speakers, targetSales } = payload;
  const ss = getSpreadsheet();
  const sheet = ss.getSheetByName('Event_Requests');
  const data = sheet.getDataRange().getValues();
  const now = new Date().toISOString();
  let operator = reviewedBy || operatorName || 'ฝ่ายวิชาการ (ทีม B)';
  if (operator.includes('ทีม A') || operator.includes('ฝ่ายขาย') || operator.includes('Sales')) {
    operator = 'ฝ่ายวิชาการ (ทีม B)';
  }

  let targetRow = -1;
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] === eventId) {
      targetRow = i + 1;
      break;
    }
  }

  if (targetRow === -1) throw new Error('ไม่พบรหัสคำขอ ' + eventId);

  const nextStatus = decision === 'RETURN_TO_A' ? 'RETURNED_TO_A' : (decision === 'REVERT_TO_WAITING_B' ? 'WAITING_B' : 'WAITING_EXEC');

  sheet.getRange(targetRow, 3).setValue(nextStatus);
  sheet.getRange(targetRow, 17).setValue(teamBSpeaker || '');
  if (payload.courseTopic && String(payload.courseTopic).trim()) {
    sheet.getRange(targetRow, 5).setValue(String(payload.courseTopic).trim());
    sheet.getRange(targetRow, 6).setValue(String(payload.courseTopic).trim());
  }
  sheet.getRange(targetRow, 18).setValue(teamBNotes || '');
  sheet.getRange(targetRow, 19).setValue(Number(actualBudget) || 0);
  sheet.getRange(targetRow, 21).setValue(operator);
  sheet.getRange(targetRow, 23).setValue(operator);
  sheet.getRange(targetRow, 25).setValue(now); // Reviewed_By_B_At

  // Col 15: Target_Sales (หากทีม B ปรับเป้าหมายยอดขายตามพื้นที่จัดอบรมจริง)
  if (targetSales !== undefined && targetSales !== null && targetSales !== '') {
    sheet.getRange(targetRow, 15).setValue(Number(targetSales) || 0);
  }

  // Col 37: Actual_Trainees (ทีม B ปรับยอดผู้เข้าร่วมจริง)
  if (actualTrainees !== undefined && actualTrainees !== null && actualTrainees !== '') {
    const numTrainees = Number(actualTrainees) || 0;
    sheet.getRange(targetRow, 37).setValue(numTrainees);
    sheet.getRange(targetRow, 36).setValue(numTrainees);
  }
  // Col 41: Speaker_Signature_Data (auto-upload data:image to Drive to avoid Base64 sheet bloat)
  let persistedSpeakerSig = speakerSignature || '';
  if (persistedSpeakerSig && String(persistedSpeakerSig).indexOf('data:image') === 0) {
    persistedSpeakerSig = uploadSignatureToDrive_(persistedSpeakerSig, 'SPEAKER', eventId + '_' + (teamBSpeaker || 'speaker'));
  }
  if (persistedSpeakerSig) {
    sheet.getRange(targetRow, 41).setValue(persistedSpeakerSig);
  }
  // Col 42: Speakers_JSON
  if (speakers && Array.isArray(speakers) && speakers.length > 0) {
    const cleanSpeakers = speakers.map(function(sp, idx) {
      const copy = {
        name: String((sp && sp.name) || '').trim(),
        role: String((sp && sp.role) || '').trim(),
        dept: String((sp && sp.dept) || '').trim(),
        signature: String((sp && sp.signature) || '').trim()
      };
      if (copy.signature && copy.signature.indexOf('data:image') === 0) {
        copy.signature = uploadSignatureToDrive_(copy.signature, 'SPEAKER', eventId + '_' + idx + '_' + (copy.name || 'speaker'));
      }
      if (idx === 0 && !copy.signature && persistedSpeakerSig) {
        copy.signature = persistedSpeakerSig;
      }
      return copy;
    });
    if (!persistedSpeakerSig && cleanSpeakers[0] && cleanSpeakers[0].signature) {
      sheet.getRange(targetRow, 41).setValue(cleanSpeakers[0].signature);
    }
    sheet.getRange(targetRow, 42).setValue(JSON.stringify(cleanSpeakers));
  }

  logSystemAction(eventId, decision === 'RETURN_TO_A' ? 'TEAM_B_RETURN' : 'TEAM_B_CONFIRM', operator, {
    status: nextStatus,
    actualBudget: actualBudget,
    targetSales: targetSales,
    actualTrainees: actualTrainees,
    teamBSpeaker: teamBSpeaker
  });

  return { success: true, eventId: eventId, newStatus: nextStatus };
}

// ------------------- TEAM B: ACTUAL EXPENSES SETTLEMENT (7 หมวด) -------------------

function handleSaveExpenses(payload) {
  const { eventId, actualExpenses, actualBudget, operatorName, actualTrainees } = payload;
  const ss = getSpreadsheet();
  const sheet = ss.getSheetByName('Event_Requests');
  const data = sheet.getDataRange().getValues();
  const now = new Date().toISOString();
  const operator = operatorName || 'ฝ่ายพัฒนาวิชาการ (ทีม B)';

  let targetRow = -1;
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] === eventId) {
      targetRow = i + 1;
      break;
    }
  }

  if (targetRow === -1) throw new Error('ไม่พบรหัสคำขอ ' + eventId);

  // ปรับสถานะเป็น COMPLETED (ปิดงานสมบูรณ์) และบันทึกยอดงบตัดจ่ายจริง 7 หมวด
  sheet.getRange(targetRow, 3).setValue('COMPLETED');
  if (actualBudget !== undefined && actualBudget !== null) {
    sheet.getRange(targetRow, 19).setValue(Number(actualBudget) || 0); // Col 19: Actual_Budget
  }
  sheet.getRange(targetRow, 23).setValue(operator); // Last_Modified_By
  
  // Col 37: Actual_Trainees (ถ้าส่งยอดผู้เข้าอบรมจริงมาด้วย)
  if (actualTrainees !== undefined && actualTrainees !== null && actualTrainees !== '') {
    const expTrainees = Number(actualTrainees) || 0;
    sheet.getRange(targetRow, 37).setValue(expTrainees);
    sheet.getRange(targetRow, 36).setValue(expTrainees);
  }

  // บันทึก JSON ค่าใช้จ่ายจริง 7 หมวดลงใน Column 43 (Actual_Expenses_JSON)
  const expensesJson = JSON.stringify(actualExpenses || {});
  sheet.getRange(targetRow, 43).setValue(expensesJson);

  // Col 44: Skip_ECert (หากทีม B ระบุเปิด/ปิด E-Cert ก่อนประเมิน)
  if (payload.skipECert !== undefined) {
    sheet.getRange(targetRow, 44).setValue(payload.skipECert ? 'YES' : 'NO');
  }


  logSystemAction(eventId, 'SETTLE_EXPENSES', operator, {
    actualBudget: actualBudget,
    actualTrainees: actualTrainees,
    actualExpenses: actualExpenses
  });

  return {
    success: true,
    eventId: eventId,
    status: 'COMPLETED',
    actualBudget: actualBudget,
    actualExpenses: actualExpenses
  };
}

// ------------------- EXECUTIVE: APPROVAL / REJECTION -------------------

function handleExecDecision(payload) {
  const { eventId, decision, approvedBy, rejectReason } = payload;
  const ss = getSpreadsheet();
  const sheet = ss.getSheetByName('Event_Requests');
  const data = sheet.getDataRange().getValues();
  const now = new Date().toISOString();
  const operator = approvedBy || 'ผู้บริหาร (Management)';

  let targetRow = -1;
  let eventRow = null;

  for (let i = 1; i < data.length; i++) {
    if (data[i][0] === eventId) {
      targetRow = i + 1;
      eventRow = data[i];
      break;
    }
  }

  if (targetRow === -1) throw new Error('ไม่พบรหัสคำขอ ' + eventId);

  if (decision === 'REJECT') {
    sheet.getRange(targetRow, 3).setValue('REJECTED');
    sheet.getRange(targetRow, 22).setValue(operator);
    sheet.getRange(targetRow, 23).setValue(operator);
    sheet.getRange(targetRow, 26).setValue(now);

    logSystemAction(eventId, 'EXEC_REJECT', operator, { reason: rejectReason || 'ไม่อนุมัติ' });
    sendWorkflowEmailNotification('EXEC_REJECTED', {
      eventId: eventId, schoolName: eventRow[10], province: eventRow[7],
      courseTopic: eventRow[4] || eventRow[5], eventDate: eventRow[6],
      saleName: eventRow[8] || '', reviewer: operator, note: rejectReason || 'ไม่อนุมัติ'
    });
    return { success: true, eventId: eventId, status: 'REJECTED' };
  }

  // กรณีอนุมัติ (APPROVE)
  // 1. ออกรหัสลับ Token ป้องกันข้อมูลรั่วไหล (Zero-Trust)
  const token = Utilities.getUuid().replace(/-/g, '').substring(0, 16);
  const tokenSheet = ss.getSheetByName('QR_Tokens');
  const courseName = eventRow[4] === 'อื่นๆ' ? eventRow[5] : eventRow[4];
  const speakerName = eventRow[16] || eventRow[11] || 'วิทยากรผู้ทรงคุณวุฒิ';
  const eventDate = eventRow[6] ? Utilities.formatDate(new Date(eventRow[6]), "GMT+7", "yyyy-MM-dd") : '';
  const expiresAt = new Date(new Date().getTime() + (7 * 24 * 60 * 60 * 1000)).toISOString();

  tokenSheet.appendRow([
    token,
    eventId,
    courseName,
    speakerName,
    eventDate,
    expiresAt,
    'ACTIVE'
  ]);

  // 2. สร้างเอกสาร Memo A4 PDF ลง Google Drive
  let pdfUrl = '';
  try {
    pdfUrl = generateA4MemoPDF(eventRow, operator);
  } catch (pdfErr) {
    pdfUrl = 'PDF_GEN_ERROR: ' + pdfErr.toString();
  }

  // 3. ปรับสถานะเป็น APPROVED และบันทึก Audit
  sheet.getRange(targetRow, 3).setValue('APPROVED');
  sheet.getRange(targetRow, 22).setValue(operator);
  sheet.getRange(targetRow, 23).setValue(operator);
  sheet.getRange(targetRow, 26).setValue(now);
  sheet.getRange(targetRow, 27).setValue(pdfUrl);

  logSystemAction(eventId, 'EXEC_APPROVE', operator, {
    tokenIssued: token,
    pdfUrl: pdfUrl
  });
  sendWorkflowEmailNotification('EXEC_APPROVED', {
    eventId: eventId, schoolName: eventRow[10], province: eventRow[7],
    courseTopic: courseName, eventDate: eventDate,
    saleName: eventRow[8] || '', reviewer: operator, actualBudget: eventRow[18] || eventRow[15] || 0
  });

  return {
    success: true,
    eventId: eventId,
    status: 'APPROVED',
    token: token,
    pdfUrl: pdfUrl
  };
}


// ------------------- BRANDING & EVENT MOTTO MANAGER (v1.22.75) -------------------
// Zero-Storage-Bloat: All uploaded images go to Google Drive (YYYY > MM > scope);
// only compact Direct View URLs & text mottos are persisted in Sheets!

function assertCanEditBranding_(operatorRole) {
  const r = String(operatorRole || '').trim().toUpperCase();
  const allowed = (
    r === 'ADMIN' ||
    r === 'EXEC' ||
    r === 'EXECUTIVE' ||
    r === 'TEAMB' ||
    r === 'TEAM_B' ||
    r === 'TEAM_B_LEAD' ||
    r === 'TEAM_B_MEMBER' ||
    r.indexOf('TEAM_B') === 0 ||
    r.indexOf('ADMIN') === 0 ||
    r.indexOf('EXEC') === 0
  );
  if (!allowed) {
    throw new Error('ไม่มีสิทธิ์แก้ไขโลโก้หรือคำขวัญ (อนุญาตเฉพาะทีมวิชาการ B, ผู้บริหาร และ Admin เท่านั้น)');
  }
}

function parseEventBranding_(raw) {
  const empty = { motto: '', partnerLogoUrl: '', partnerName: '', bannerUrl: '', updatedBy: '', updatedAt: '' };
  if (!raw) return empty;
  try {
    const obj = (typeof raw === 'string') ? JSON.parse(raw) : raw;
    if (!obj || typeof obj !== 'object') return empty;
    return {
      motto: String(obj.motto || '').trim(),
      partnerLogoUrl: String(obj.partnerLogoUrl || '').trim(),
      partnerName: String(obj.partnerName || '').trim(),
      bannerUrl: String(obj.bannerUrl || '').trim(),
      updatedBy: String(obj.updatedBy || '').trim(),
      updatedAt: String(obj.updatedAt || '').trim()
    };
  } catch (e) {
    return empty;
  }
}

function getGlobalBranding_(ss) {
  const result = { logoUrl: '', tagline: '', updatedBy: '', updatedAt: '' };
  if (!ss) return result;
  const setSheet = ss.getSheetByName('System_Settings');
  if (!setSheet) return result;
  const rows = setSheet.getDataRange().getValues();
  for (let i = 1; i < rows.length; i++) {
    const key = String(rows[i][0] || '').trim();
    const val = String(rows[i][1] || '').trim();
    if (key === 'BRAND_LOGO_URL') {
      result.logoUrl = val;
      if (rows[i][3]) result.updatedAt = String(rows[i][3]);
    } else if (key === 'BRAND_TAGLINE') {
      result.tagline = val;
      if (rows[i][3] && !result.updatedAt) result.updatedAt = String(rows[i][3]);
    } else if (key === 'BRAND_UPDATED_BY') {
      result.updatedBy = val;
    }
  }
  return result;
}

function handleGetGlobalBranding() {
  const ss = getSpreadsheet();
  return { success: true, globalBranding: getGlobalBranding_(ss) };
}

function upsertSystemSetting_(setSheet, key, value, description, nowIso) {
  const rows = setSheet.getDataRange().getValues();
  for (let i = 1; i < rows.length; i++) {
    if (String(rows[i][0] || '').trim() === key) {
      setSheet.getRange(i + 1, 2).setValue(value);
      if (description) setSheet.getRange(i + 1, 3).setValue(description);
      setSheet.getRange(i + 1, 4).setValue(nowIso);
      return;
    }
  }
  setSheet.appendRow([key, value, description || '', nowIso]);
}

function getOrCreateSubFolder_(parentFolder, name) {
  const iter = parentFolder ? parentFolder.getFoldersByName(name) : DriveApp.getFoldersByName(name);
  if (iter.hasNext()) return iter.next();
  const created = parentFolder ? parentFolder.createFolder(name) : DriveApp.createFolder(name);
  try { created.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); } catch (e) {}
  return created;
}

function handleUploadBrandImage(payload) {
  const p = payload || {};
  assertCanEditBranding_(p.operatorRole);

  const dataUrl = String(p.dataUrl || '').trim();
  const scope = String(p.scope || 'GLOBAL').trim().replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 48);
  const slot = String(p.slot || 'logo').trim().replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 24);
  if (!dataUrl.startsWith('data:image/')) {
    throw new Error('ไฟล์ที่อัปโหลดต้องเป็นรูปภาพ PNG, JPEG หรือ WebP เท่านั้น');
  }

  const m = dataUrl.match(/^data:(image\/(?:png|jpeg|jpg|webp));base64,(.+)$/i);
  if (!m) {
    throw new Error('รูปแบบข้อมูลรูปภาพไม่รองรับ (รองรับเฉพาะ PNG / JPEG / WebP)');
  }
  const mimeType = m[1].toLowerCase() === 'image/jpg' ? 'image/jpeg' : m[1].toLowerCase();
  validateUploadPayload_(mimeType, p.fileName || (scope + '_' + slot + '.png'), Math.ceil(m[2].length * 0.75));
  const base64Body = m[2];
  // Enforce client-side compression limit (~600 KB binary max = ~820 KB base64)
  if (base64Body.length > 850000) {
    throw new Error('ไฟล์รูปภาพมีขนาดใหญ่เกิน 600 KB กรุณาให้ระบบย่อภาพหรือเลือกไฟล์ที่เล็กลง');
  }

  const ext = mimeType === 'image/png' ? 'png' : (mimeType === 'image/webp' ? 'webp' : 'jpg');
  const now = new Date();
  const yyyy = String(now.getFullYear());
  const mm = ('0' + (now.getMonth() + 1)).slice(-2);

  // Automated Drive Taxonomy: TWP_Brand_Assets > YYYY > MM > [GLOBAL or eventId]
  const rootFolder = getOrCreateSubFolder_(null, 'TWP_Brand_Assets');
  const yearFolder = getOrCreateSubFolder_(rootFolder, yyyy);
  const monthFolder = getOrCreateSubFolder_(yearFolder, mm);
  const scopeFolder = getOrCreateSubFolder_(monthFolder, scope || 'GLOBAL');

  const decoded = Utilities.base64Decode(base64Body);
  const fileName = 'BRAND_' + scope + '_' + slot + '_' + now.getTime() + '.' + ext;
  const blob = Utilities.newBlob(decoded, mimeType, fileName);
  const file = scopeFolder.createFile(blob);
  try { file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); } catch (e) {}

  const fileId = file.getId();
  const directUrl = 'https://lh3.googleusercontent.com/d/' + fileId;

  return {
    success: true,
    fileId: fileId,
    directUrl: directUrl,
    driveUrl: file.getUrl(),
    fileName: fileName
  };
}

function handleSaveGlobalBranding(payload) {
  const p = payload || {};
  assertCanEditBranding_(p.operatorRole);

  const logoUrl = String(p.logoUrl || '').trim();
  const tagline = String(p.tagline || '').trim().slice(0, 240);
  const operatorName = String(p.operatorName || 'Admin').trim();

  if (logoUrl.startsWith('data:image')) {
    throw new Error('ห้ามบันทึก Base64 ลงใน Google Sheets กรุณาอัปโหลดรูปขึ้น Google Drive ผ่าน UPLOAD_BRAND_IMAGE ก่อน');
  }
  if (logoUrl && !/^https?:\/\//i.test(logoUrl) && !logoUrl.startsWith('assets/')) {
    throw new Error('URL ของโลโก้ต้องขึ้นต้นด้วย https:// หรือ assets/');
  }

  const ss = getSpreadsheet();
  ensureRequiredSheets(ss);
  const setSheet = ss.getSheetByName('System_Settings');
  const nowIso = new Date().toISOString();

  upsertSystemSetting_(setSheet, 'BRAND_LOGO_URL', logoUrl, 'Global Brand Logo Direct URL (Drive)', nowIso);
  upsertSystemSetting_(setSheet, 'BRAND_TAGLINE', tagline, 'Global Training Tagline / Motto', nowIso);
  upsertSystemSetting_(setSheet, 'BRAND_UPDATED_BY', operatorName, 'Last Updated By', nowIso);

  handleLogAuditTrail({
    eventId: 'GLOBAL',
    operatorName: operatorName,
    actionType: 'UPDATE_GLOBAL_BRANDING',
    details: 'อัปเดตโลโก้/คำขวัญกลาง: ' + (tagline || '(ไม่ระบุคำขวัญ)')
  });

  return {
    success: true,
    globalBranding: { logoUrl: logoUrl, tagline: tagline, updatedBy: operatorName, updatedAt: nowIso }
  };
}

function handleSaveEventBranding(payload) {
  const p = payload || {};
  assertCanEditBranding_(p.operatorRole);

  const eventId = String(p.eventId || '').trim();
  if (!eventId) throw new Error('กรุณาระบุรหัสกิจกรรม (eventId)');

  const motto = String(p.motto || '').trim().slice(0, 280);
  const partnerLogoUrl = String(p.partnerLogoUrl || '').trim();
  const partnerName = String(p.partnerName || '').trim().slice(0, 120);
  const bannerUrl = String(p.bannerUrl || '').trim();
  const operatorName = String(p.operatorName || 'Team B').trim();

  if (partnerLogoUrl.startsWith('data:image') || bannerUrl.startsWith('data:image')) {
    throw new Error('ห้ามบันทึก Base64 ลงใน Google Sheets กรุณาอัปโหลดรูปผ่าน Google Drive ก่อน');
  }

  const ss = getSpreadsheet();
  ensureRequiredSheets(ss);
  const reqSheet = ss.getSheetByName('Event_Requests');
  if (!reqSheet) throw new Error('ไม่พบชีต Event_Requests');

  const rows = reqSheet.getDataRange().getValues();
  const targetUp = eventId.toUpperCase();
  const nowIso = new Date().toISOString();
  const brandingObj = {
    motto: motto,
    partnerLogoUrl: partnerLogoUrl,
    partnerName: partnerName,
    bannerUrl: bannerUrl,
    updatedBy: operatorName,
    updatedAt: nowIso
  };

  for (let i = 1; i < rows.length; i++) {
    if (String(rows[i][0] || '').trim().toUpperCase() === targetUp) {
      const rowNum = i + 1;
      reqSheet.getRange(rowNum, 47).setValue(nowIso); // Col 47: Updated_At
      reqSheet.getRange(rowNum, 48).setValue(JSON.stringify(brandingObj)); // Col 48: Event_Branding_JSON

      handleLogAuditTrail({
        eventId: String(rows[i][0]).trim(),
        operatorName: operatorName,
        actionType: 'UPDATE_EVENT_BRANDING',
        details: 'บันทึกคำขวัญ/โลโก้เสริมประจำงาน: ' + (motto || partnerName || 'อัปเดตรูปภาพ')
      });

      return {
        success: true,
        eventId: String(rows[i][0]).trim(),
        eventBranding: brandingObj
      };
    }
  }

  throw new Error('ไม่พบโครงการรหัส ' + eventId + ' ในระบบ');
}

// ------------------- FAST SINGLE-EVENT SURVEY LOOKUP (v1.22.75) -------------------
function getSurveyEventFast(payload) {
  const p = payload || {};
  const rawEventId = String(p.eventId || p.evt || '').trim();
  const rawToken = String(p.token || '').trim();
  const ss = getSpreadsheet();

  let targetEventId = rawEventId;

  // Check QR_Tokens first only if rawEventId is absent or to enrich token mapping
  const tokenSheet = ss.getSheetByName('QR_Tokens');
  let tokenRow = null;
  if (tokenSheet && (rawToken || rawEventId)) {
    const tRows = tokenSheet.getDataRange().getValues();
    for (let i = 1; i < tRows.length; i++) {
      const tId = String(tRows[i][0] || '').trim();
      const tEvt = String(tRows[i][1] || '').trim();
      if (rawEventId && tEvt.toUpperCase() === rawEventId.toUpperCase()) {
        tokenRow = tRows[i];
        break;
      }
      if (!targetEventId && rawToken && tId === rawToken) {
        targetEventId = tEvt;
        tokenRow = tRows[i];
        break;
      }
    }
  }

  const reqSheet = ss.getSheetByName('Event_Requests');
  if (reqSheet) {
    const rows = reqSheet.getDataRange().getValues();
    const targetUp = targetEventId.toUpperCase();
    const tokUp = rawToken.toUpperCase();
    let matchedRow = null;

    // Pass 1: Strict Event_ID match across all rows
    if (targetUp) {
      for (let i = 1; i < rows.length; i++) {
        if (String(rows[i][0] || '').trim().toUpperCase() === targetUp) {
          matchedRow = rows[i];
          break;
        }
      }
    }
    // Pass 2: Fallback match by token stored in Col 37 (index 36) or Event_ID === token
    if (!matchedRow && tokUp) {
      for (let i = 1; i < rows.length; i++) {
        const eid = String(rows[i][0] || '').trim().toUpperCase();
        const colTok = String(rows[i][36] || '').trim().toUpperCase();
        if (eid === tokUp || (colTok && colTok === tokUp)) {
          matchedRow = rows[i];
          break;
        }
      }
    }

    if (matchedRow) {
      const r = matchedRow;
      const eid = String(r[0] || '').trim();
      const isEvt5111 = (eid === 'EVT-20261116-5111' || eid.includes('5111'));
      let speakerVal = r[16] || '';
      if (isEvt5111 && (!speakerVal || String(speakerVal).includes('ประสาน'))) {
        speakerVal = '黎艳玲 Elaine Li';
      }
      let sigVal = r[40] || '';
      if (isEvt5111 && !sigVal) {
        sigVal = 'assets/speaker_elaine_li_sig.png';
      }
      let speakersArr = [];
      if (r[41]) {
        try { speakersArr = JSON.parse(r[41]); } catch (e) { speakersArr = []; }
      }
      if (!Array.isArray(speakersArr)) speakersArr = [];
      if (!sigVal && speakersArr.length > 0 && speakersArr[0] && speakersArr[0].signature) {
        sigVal = speakersArr[0].signature;
      } else if (sigVal && speakersArr.length > 0 && speakersArr[0] && !speakersArr[0].signature) {
        speakersArr[0].signature = sigVal;
      }
      const approverSigVal = r[44] || '';
      return {
        found: true,
        event: {
          eventId: eid,
          status: r[2] || '',
          courseTopic: (isEvt5111 && (!r[4] || r[4] === 'อบรมใหญ่')) ? 'Beyond the textbook! Transform Reading & Writing into Active Learning' : (r[4] || ''),
          eventDate: r[6] ? Utilities.formatDate(new Date(r[6]), "GMT+7", "yyyy-MM-dd") : '',
          province: r[7] || '',
          schoolName: r[10] || '',
          speakerType: r[11] || '',
          teamBSpeaker: speakerVal,
          approvedBy: r[21] || '',
          speakerSignature: sigVal,
          approverSignature: approverSigVal,
          executiveSignature: approverSigVal,
          speakers: speakersArr,
          skipECert: (r[43] === 'YES' || r[43] === true || false),
          eventBranding: parseEventBranding_(r[47]),
          token: (tokenRow && tokenRow[0]) ? String(tokenRow[0]) : (rawToken || '')
        },
        globalBranding: getGlobalBranding_(ss)
      };
    }
  }

  if (tokenRow) {
    return {
      found: true,
      event: {
        eventId: String(tokenRow[1] || targetEventId || '').trim(),
        courseTopic: String(tokenRow[2] || '').trim(),
        teamBSpeaker: String(tokenRow[3] || '').trim(),
        eventDate: tokenRow[4] ? Utilities.formatDate(new Date(tokenRow[4]), "GMT+7", "yyyy-MM-dd") : '',
        eventBranding: parseEventBranding_(''),
        token: String(tokenRow[0] || rawToken || '').trim()
      },
      globalBranding: getGlobalBranding_(ss)
    };
  }

  return { found: false, message: 'ไม่พบข้อมูลกิจกรรมในระบบ', globalBranding: getGlobalBranding_(ss) };
}

// ------------------- ZERO-TRUST SURVEY VALIDATION & SUBMISSION -------------------

function validateAndGetSurveyData(token) {
  const ss = getSpreadsheet();
  const tokenSheet = ss.getSheetByName('QR_Tokens');
  if (!tokenSheet) return { valid: false, message: 'ระบบยังไม่พร้อมให้บริการ' };

  const data = tokenSheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] === token) {
      const status = data[i][6];
      const expiresAt = new Date(data[i][5]);
      if (status !== 'ACTIVE' || (expiresAt && expiresAt < new Date())) {
        return { valid: false, message: 'ลิงก์การประเมินนี้หมดอายุหรือถูกปิดแล้ว' };
      }
      return {
        valid: true,
        token: token,
        courseTitle: data[i][2],
        speakerName: data[i][3],
        eventDate: data[i][4] ? Utilities.formatDate(new Date(data[i][4]), "GMT+7", "dd/MM/yyyy") : '-'
      };
    }
  }
  return { valid: false, message: 'ไม่พบรหัสโครงการ หรือลิงก์การประเมินไม่ถูกต้อง' };
}

function submitEvaluationResponse(payload) {
  const p = payload || {};
  const token = String(p.token || '').trim();
  const rawEventId = String(p.eventId || p.evt || '').trim();
  const suggestions = String(p.suggestions || '').trim();
  const clientHash = String(p.clientHash || '').trim();

  const ss = getSpreadsheet();
  ensureRequiredSheets(ss);

  let targetEventId = null;

  // Priority 1: Resolve active token from QR_Tokens sheet
  const tokenSheet = ss.getSheetByName('QR_Tokens');
  if (tokenSheet && token) {
    const tokenData = tokenSheet.getDataRange().getValues();
    for (let i = 1; i < tokenData.length; i++) {
      if (String(tokenData[i][0] || '').trim() === token && String(tokenData[i][6] || '').trim().toUpperCase() === 'ACTIVE') {
        targetEventId = String(tokenData[i][1] || '').trim();
        break;
      }
    }
  }

  // Priority 2: Safe Event_ID fallback verified against Event_Requests (prevents silent drop if QR token wasn't pre-inserted!)
  if (!targetEventId) {
    const candidateId = rawEventId || (token.toUpperCase().startsWith('EVT-') ? token : '');
    const reqSheet = ss.getSheetByName('Event_Requests');
    if (reqSheet && candidateId) {
      const targetUp = candidateId.toUpperCase();
      const reqRows = reqSheet.getDataRange().getValues();
      for (let r = 1; r < reqRows.length; r++) {
        const rowId = String(reqRows[r][0] || '').trim();
        if (rowId && rowId.toUpperCase() === targetUp) {
          targetEventId = rowId;
          break;
        }
      }
    }
    // Priority 3: If candidateId is a well-formed EVT- ID (e.g. from printed QR), still accept it rather than losing scores
    if (!targetEventId && candidateId && candidateId.toUpperCase().startsWith('EVT-')) {
      targetEventId = candidateId;
    }
  }

  if (!targetEventId) {
    throw new Error('Token หรือรหัสกิจกรรมไม่ถูกต้อง หรือหมดอายุแล้ว');
  }

  const evalSheet = ss.getSheetByName('Evaluation_Responses');

  // ตรวจจับ Duplicate จาก Client Hash หากส่งมา (Col 10 / index 9 คงตำแหน่งเดิม 100%)
  if (clientHash && evalSheet) {
    const evalData = evalSheet.getDataRange().getValues();
    for (let i = 1; i < evalData.length; i++) {
      if (String(evalData[i][1] || '').trim().toUpperCase() === targetEventId.toUpperCase() && String(evalData[i][9] || '').trim() === clientHash) {
        throw new Error('ท่านได้ส่งแบบประเมินสำหรับกิจกรรมนี้เรียบร้อยแล้ว ขอบคุณครับ');
      }
    }
  }

  const s1 = Number(p.q1) || 5;
  const s2 = Number(p.q2) || 5;
  const s3 = Number(p.q3) || 5;
  const s4 = Number(p.q4) || 5;
  const s5 = Number(p.q5) || 5;
  const hasExtended10Q = [p.q6, p.q7, p.q8, p.q9, p.q10].some(v => v !== undefined && v !== null && String(v).trim() !== '');
  const s6 = hasExtended10Q ? (Number(p.q6) || 5) : '';
  const s7 = hasExtended10Q ? (Number(p.q7) || 5) : '';
  const s8 = hasExtended10Q ? (Number(p.q8) || 5) : '';
  const s9 = hasExtended10Q ? (Number(p.q9) || 5) : '';
  const s10 = hasExtended10Q ? (Number(p.q10) || 5) : '';
  const avgScore = hasExtended10Q
    ? Number(((s1 + s2 + s3 + s4 + s5 + s6 + s7 + s8 + s9 + s10) / 10).toFixed(2))
    : Number(((s1 + s2 + s3 + s4 + s5) / 5).toFixed(2));

  const responseId = 'RES-' + new Date().getTime();
  // Col 1-10 remain 100% identical to legacy schema; Col 11-16 append Q6-Q10 & Avg_Score_10Q safely!
  evalSheet.appendRow([
    responseId,
    targetEventId,
    new Date().toISOString(),
    s1, s2, s3, s4, s5,
    suggestions,
    clientHash,
    s6, s7, s8, s9, s10,
    avgScore
  ]);

  return { success: true, responseId: responseId, eventId: targetEventId, avgScore: avgScore, questionCount: hasExtended10Q ? 10 : 5 };
}

// ------------------- AUDIT LOGGING -------------------

function logSystemAction(eventId, action, actionBy, detailsObj) {
  try {
    const ss = getSpreadsheet();
    const logSheet = ss.getSheetByName('System_Logs');
    if (!logSheet) return;
    const logId = 'LOG-' + new Date().getTime();
    logSheet.appendRow([
      logId,
      eventId || '',
      action,
      actionBy || 'SYSTEM',
      new Date().toISOString(),
      JSON.stringify(detailsObj || {})
    ]);
  } catch (e) {
    Logger.log('Log Error: ' + e.toString());
  }
}

// ------------------- PDF MEMO ENGINE (A4 / SARABUN FONT) -------------------

function generateA4MemoPDF(eventRow, approvedBy) {
  const eventId = eventRow[0];
  const createdAtFormatted = eventRow[1] ? Utilities.formatDate(new Date(eventRow[1]), "GMT+7", "dd/MM/yyyy") : '-';
  const eventDateFormatted = eventRow[6] ? Utilities.formatDate(new Date(eventRow[6]), "GMT+7", "dd/MM/yyyy") : '-';
  const courseTopic = eventRow[4] === 'อื่นๆ' ? (eventRow[5] || eventRow[4]) : eventRow[4];
  const schoolDisplay = (eventRow[10] || '-') + (eventRow[9] ? ' (' + eventRow[9] + ')' : '');
  const estBudgetNum = Number(eventRow[15]) || 0;
  const actualBudgetNum = Number(eventRow[18]) || estBudgetNum;
  const targetSalesNum = Number(eventRow[14]) || 0;

  const costRatio = targetSalesNum > 0 ? ((actualBudgetNum / targetSalesNum) * 100).toFixed(1) : 'N/A';

  const needAccom = eventRow[27] === 'YES' || eventRow[27] === 'ต้องการ';
  const roomCount = Number(eventRow[28]) || 0;
  const accomDisplay = needAccom ? `ต้องการห้องพัก (${roomCount} ห้อง)` : 'ไม่ต้องการห้องพัก';

  const needTrans = eventRow[29] === 'YES' || eventRow[29] === 'ต้องการ';
  const transDetails = eventRow[30] || '';
  const transDisplay = needTrans ? `ต้องการรถรับ-ส่ง ${transDetails ? '(' + transDetails + ')' : ''}` : 'ไม่ต้องการรถรับ-ส่ง';

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <link href="https://fonts.googleapis.com/css2?family=Sarabun:wght@400;600;700&display=swap" rel="stylesheet">
      <style>
        @page { size: A4 portrait; margin: 18mm; }
        body { font-family: 'Sarabun', sans-serif; font-size: 13pt; line-height: 1.4; color: #1f2937; }
        .header { text-align: center; border-bottom: 2px solid #2563eb; padding-bottom: 12px; margin-bottom: 16px; }
        .org-title { font-size: 18pt; font-weight: bold; color: #1e3a8a; }
        .doc-title { font-size: 15pt; font-weight: 600; margin-top: 4px; color: #374151; }
        .doc-meta { font-size: 11pt; color: #6b7280; margin-top: 4px; }
        .table-section { width: 100%; border-collapse: collapse; margin-top: 14px; margin-bottom: 16px; }
        .table-section th, .table-section td { border: 1px solid #d1d5db; padding: 7px 10px; font-size: 12pt; }
        .table-section th { background-color: #f3f4f6; text-align: left; font-weight: 600; }
        .highlight-box { background-color: #eff6ff; border-left: 4px solid #3b82f6; padding: 10px 14px; margin: 14px 0; font-size: 12pt; }
        .sign-grid { width: 100%; border-collapse: collapse; margin-top: 36px; text-align: center; font-size: 12pt; }
        .sign-grid td { padding: 8px; vertical-align: bottom; }
        .stamp-status { border: 2px solid #16a34a; color: #16a34a; font-weight: bold; padding: 4px 8px; border-radius: 4px; display: inline-block; }
      </style>
    </head>
    <body>
      <div class="header">
        <div class="org-title">บันทึกข้อความขออนุมัติจัดกิจกรรมและจัดสรรงบประมาณ</div>
        <div class="doc-title">EMS Enterprise Training & Workshop Approval Memo</div>
        <div class="doc-meta">รหัสคำขอ: <strong>${eventId}</strong> | วันที่ทำรายการ: ${createdAtFormatted} | สถานะ: <span class="stamp-status">APPROVED</span></div>
      </div>

      <table class="table-section">
        <tr>
          <th width="25%">ประเภทกิจกรรม</th>
          <td width="75%">${eventRow[3] || '-'} - <strong>${courseTopic}</strong></td>
        </tr>
        <tr>
          <th>หน่วยงาน/โรงเรียน (PPC)</th>
          <td>${schoolDisplay} | <strong>จังหวัด:</strong> ${eventRow[7] || '-'}</td>
        </tr>
        <tr>
          <th>วันที่จัดกิจกรรม</th>
          <td>${eventDateFormatted} | <strong>สถานที่:</strong> ${eventRow[12] || '-'}</td>
        </tr>
        <tr>
          <th>ผู้แทนขายผู้ดูแล (ทีม A)</th>
          <td>${eventRow[8] || '-'}</td>
        </tr>
        <tr>
          <th>วัตถุประสงค์เชิงกลยุทธ์</th>
          <td>${eventRow[13] || '-'}</td>
        </tr>
        <tr>
          <th>ที่พักและยานพาหนะ</th>
          <td><strong>ห้องพัก:</strong> ${accomDisplay} &nbsp;|&nbsp; <strong>รถรับ-ส่ง:</strong> ${transDisplay}</td>
        </tr>
      </table>

      <table class="table-section">
        <thead>
          <tr>
            <th width="34%">รายการตรวจสอบ</th>
            <th width="33%">ข้อเสนอเบื้องต้น (ทีม A)</th>
            <th width="33%">การกลั่นกรองวิชาการ (ทีม B)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>วิทยากรผู้บรรยาย</strong></td>
            <td>${eventRow[11] || '-'}</td>
            <td><strong style="color:#2563eb;">${eventRow[16] || '-'}</strong></td>
          </tr>
          <tr>
            <td><strong>งบประมาณที่ขอ / ตัดจ่าย</strong></td>
            <td>${estBudgetNum.toLocaleString()} บาท</td>
            <td><strong style="color:#16a34a;">${actualBudgetNum.toLocaleString()} บาท</strong></td>
          </tr>
          <tr>
            <td><strong>เป้าหมายยอดขายอ้างอิง</strong></td>
            <td>${targetSalesNum.toLocaleString()} บาท</td>
            <td>Cost-to-Sales: <strong>${costRatio}%</strong></td>
          </tr>
        </tbody>
      </table>

      <div class="highlight-box">
        <strong>ความเห็นและข้อเสนอแนะเพิ่มเติมจากฝ่ายวิชาการ (ทีม B):</strong><br>
        ${eventRow[17] || 'หลักสูตรและวิทยากรมีความพร้อม สอดคล้องตามมาตรฐานวิชาการ'}
      </div>

      <table class="sign-grid">
        <tr>
          <td width="33%">
            ................................................<br>
            ( ${eventRow[19] || eventRow[8] || 'ผู้แทนขาย'} )<br>
            <strong>ผู้ขออนุมัติ (ทีม A)</strong><br>
            <span style="font-size: 10pt; color: #6b7280;">วันที่: ${createdAtFormatted}</span>
          </td>
          <td width="33%">
            ................................................<br>
            ( ${eventRow[20] || 'ฝ่ายวิชาการ/ปฏิบัติการ'} )<br>
            <strong>ผู้ตรวจสอบ (ทีม B)</strong><br>
            <span style="font-size: 10pt; color: #6b7280;">ผ่านการตรวจสอบวิชาการ</span>
          </td>
          <td width="33%">
            ................................................<br>
            ( ${approvedBy || 'ผู้มีอำนาจลงนาม'} )<br>
            <strong>ผู้อนุมัติ (ผู้บริหาร)</strong><br>
            <span style="font-size: 10pt; color: #6b7280;">อนุมัติเมื่อ: ${Utilities.formatDate(new Date(), "GMT+7", "dd/MM/yyyy HH:mm")}</span>
          </td>
        </tr>
      </table>
    </body>
    </html>
  `;

  const blob = Utilities.newBlob(html, 'text/html', eventId + '_Memo.html').getAs('application/pdf');
  const file = DriveApp.createFile(blob).setName(eventId + '_Approval_Memo.pdf');
  try {
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  } catch (shareErr) {
    // โดเมนองค์กรบางแห่งอาจปิดสิทธิ์ ANYONE_WITH_LINK ให้ข้ามโดยไม่ให้ฟังก์ชันพัง
  }
  return file.getUrl();
}

// ------------------- ADMIN CONTROLLER (PASSWORD: admin0000) -------------------

function verifyAdmin(password) {
  const ss = getSpreadsheet();
  const setSheet = ss.getSheetByName('System_Settings');
  let validPass = DEFAULT_ADMIN_PASS;

  if (setSheet) {
    const data = setSheet.getDataRange().getValues();
    for (let i = 1; i < data.length; i++) {
      if (data[i][0] === 'ADMIN_PASS' && data[i][1]) {
        validPass = String(data[i][1]).trim();
        break;
      }
    }
  }

  if (password !== validPass) {
    throw new Error('รหัสผ่าน Admin ไม่ถูกต้อง');
  }
  return true;
}

function handleAdminLogin(payload) {
  checkLoginLockout_('admin');
  try {
    verifyAdmin(payload && payload.password);
  } catch (err) {
    recordLoginFailure_('admin');
    throw err;
  }
  clearLoginFailures_('admin');
  const token = createSessionToken_({ userId: 'USR-001', username: 'admin', fullName: 'ผู้ดูแลระบบส่วนกลาง (Admin)', teamRole: 'ADMIN', assignedZone: 'ALL' });
  return { authorized: true, sessionToken: token, message: 'เข้าสู่ระบบ Admin สำเร็จ' };
}

function handleAdminInitSheets(payload) {
  verifyAdmin(payload.password);
  const ss = getSpreadsheet();
  ensureRequiredSheets(ss);
  return { success: true, message: 'ตรวจสอบและสร้างโครงสร้าง Sheet ทั้ง 6 แผ่นเรียบร้อยแล้ว' };
}

function handleAdminGetLogs(payload) {
  verifyAdmin(payload.password);
  const ss = getSpreadsheet();
  const logSheet = ss.getSheetByName('System_Logs');
  if (!logSheet) return { logs: [] };

  const data = logSheet.getDataRange().getValues();
  const logs = [];
  for (let i = 1; i < data.length; i++) {
    if (!data[i][0]) continue;
    logs.push({
      logId: data[i][0],
      eventId: data[i][1],
      action: data[i][2],
      actionBy: data[i][3],
      timestamp: data[i][4],
      details: data[i][5]
    });
  }
  return { logs: logs.reverse().slice(0, 100) };
}

function handleAdminUpdateSettings(payload) {
  verifyAdmin(payload.password);
  const ss = getSpreadsheet();
  const setSheet = ss.getSheetByName('System_Settings');
  if (!setSheet) ensureRequiredSheets(ss);

  if (payload.newPassword) {
    setSheet.appendRow(['ADMIN_PASS', payload.newPassword, 'รหัสผ่านเข้าหลังบ้าน', new Date().toISOString()]);
  }

  logSystemAction('ADMIN', 'UPDATE_SETTINGS', 'ADMIN', { update: 'Settings modified' });
  return { success: true, message: 'บันทึกการตั้งค่าเรียบร้อยแล้ว' };
}

// ------------------- SCHEMA AUTO-INITIALIZATION -------------------

function ensureRequiredSheets(ss) {
  // Auto-heal legacy Somchai occurrences in Team_Accounts & Event_Requests
  try {
    const accSheet = ss.getSheetByName('Team_Accounts');
    if (accSheet) {
      const aData = accSheet.getDataRange().getValues();
      for (let r = 1; r < aData.length; r++) {
        if (String(aData[r][3] || '').includes('สมชาย')) {
          accSheet.getRange(r + 1, 4).setValue('จรรยารักษ์ ประดิษฐ์ด้วง (ผู้จัดการส่วนงานธุรการขาย)');
        }
      }
    }
    const evtSheet = ss.getSheetByName('Event_Requests');
    if (evtSheet) {
      const eData = evtSheet.getDataRange().getValues();
      for (let i = 1; i < eData.length; i++) {
        if (String(eData[i][8] || '').includes('สมชาย')) evtSheet.getRange(i + 1, 9).setValue('กิตติศักดิ์ ฉันทวุฒินันท์');
        if (String(eData[i][19] || '').includes('สมชาย')) evtSheet.getRange(i + 1, 20).setValue('กิตติศักดิ์ ฉันทวุฒินันท์ (หัวหน้าทีมขาย A)');
        if (String(eData[i][20] || '').includes('สมชาย')) evtSheet.getRange(i + 1, 21).setValue('ฝ่ายวิชาการ (ทีม B)');
        if (String(eData[i][22] || '').includes('สมชาย')) evtSheet.getRange(i + 1, 23).setValue('กิตติศักดิ์ ฉันทวุฒินันท์ (หัวหน้าทีมขาย A)');
      }
    }
  } catch(e) {}

  const required = [
    {
      name: 'Signatures_Vault',
      headers: ['Signatory_ID', 'Name', 'Role', 'Signatory_Type', 'Signature_Data', 'Drive_File_Id', 'Drive_File_Url', 'Updated_At', 'Updated_By']
    },
    {
      name: 'PPC_Master',
      headers: ['Zone_ID', 'Province', 'Sale_ID', 'Sale_Name', 'School_ID', 'School_Name', 'Account_Tier']
    },
    {
      name: 'Event_Requests',
      headers: [
        'Event_ID', 'Created_At', 'Status', 'Activity_Type', 'Course_Topic', 'Custom_Topic',
        'Event_Date', 'Province', 'Sale_Name', 'School_ID', 'School_Name', 'Speaker_Type',
        'Venue_Type', 'Objective', 'Target_Sales', 'Est_Budget', 'TeamB_Speaker', 'TeamB_Notes',
        'Actual_Budget', 'Created_By', 'Reviewed_By', 'Approved_By', 'Last_Modified_By',
        'Submitted_To_B_At', 'Reviewed_By_B_At', 'Approved_At', 'A4_PDF_Url',
        'Need_Accommodation', 'Room_Count', 'Need_Transportation', 'Transport_Details', 'A4_Docx_Url', 'Is_Out_Of_Plan', 'Out_Of_Plan_Reason', 'Annual_Plan_ID',
        'Expected_Trainees', 'Actual_Trainees', 'Need_Catering', 'Need_Product_Media', 'Other_Support_Details', 'Speaker_Signature_Data', 'Speakers_JSON', 'Actual_Expenses_JSON', 'Skip_ECert', 'Approver_Signature_Data', 'Operation_Checklist_JSON', 'Updated_At', 'Event_Branding_JSON'
      ]
    },
    {
      name: 'Onsite_Registrations',
      headers: ['Reg_ID', 'Event_ID', 'Timestamp', 'Name_TH', 'Name_EN', 'School_Name', 'Email', 'Phone', 'Checkin_Status', 'Checkin_Time', 'Reg_Type', 'Source_File', 'Batch_ID']
    },
    {
      name: 'Event_Roster_Files',
      headers: ['Batch_ID', 'Event_ID', 'File_Name', 'File_Size', 'Row_Count', 'Import_Mode', 'Uploaded_By', 'Uploaded_At', 'Status']
    },
    {
      name: 'QR_Tokens',
      headers: ['Token_ID', 'Event_ID', 'Course_Title', 'Speaker_Name', 'Event_Date', 'Expires_At', 'Status']
    },
    {
      name: 'Annual_Plans',
      headers: ['Plan_ID', 'Seq_No', 'Title', 'Target_Audience', 'Principle_Budget', 'Target_Sales', 'Quarter_Or_Date', 'Approver_Name', 'Approver_Role', 'Status', 'Notes', 'Created_At']
    },
    {
      name: 'Evaluation_Responses',
      headers: ['Response_ID', 'Event_ID', 'Timestamp', 'Score_Q1', 'Score_Q2', 'Score_Q3', 'Score_Q4', 'Score_Q5', 'Suggestions', 'Client_Hash', 'Score_Q6', 'Score_Q7', 'Score_Q8', 'Score_Q9', 'Score_Q10', 'Avg_Score_10Q']
    },
    {
      name: 'System_Logs',
      headers: ['Log_ID', 'Event_ID', 'Action', 'Action_By', 'Timestamp', 'Details']
    },
    {
      name: 'System_Settings',
      headers: ['Setting_Key', 'Setting_Value', 'Description', 'Updated_At']
    },
    {
      name: 'Audit_Logs',
      headers: ['Log_ID', 'Event_ID', 'Timestamp', 'Operator_Name', 'Action_Type', 'Details', 'Old_Data', 'New_Data']
    },
    {
      name: 'Incident_Logs',
      headers: ['Incident_ID', 'Event_ID', 'Timestamp', 'Category', 'Severity', 'Details', 'Resolution', 'Operator_Name']
    },
    {
      name: 'Team_Accounts',
      headers: ['User_ID', 'Username', 'Password', 'Full_Name', 'Team_Role', 'Assigned_Zone', 'Status', 'Created_At', 'Last_Login']
    },
    {
      name: 'Team_Directory',
      headers: ['Member_ID', 'Full_Name', 'Team', 'Position', 'Company', 'Updated_At', 'Updated_By', 'Is_Active']
    },
    {
      name: 'FY2569_TU_Projects',
      headers: ['Project_ID', 'School_Code', 'School_Name', 'Province', 'Sales_Rep', 'Topic', 'Event_Date', 'Budget', 'Target_Sales', 'Remarks', 'Source_Event_ID', 'Created_At', 'Updated_At']
    },
    {
      name: 'FY2569_TU_Ledger',
      headers: ['Project_ID', 'TU_Invoice_No', 'TU_Invoice_Date', 'TU_Actual_Sales', 'TU_Status', 'TU_Items', 'Updated_At']
    },
    {
      name: 'Event_Requests_Backup',
      headers: ['Backup_Timestamp', 'Event_ID', 'Created_At', 'Status', 'Activity_Type', 'Course_Topic', 'Event_Date', 'Province', 'Sale_Name', 'School_ID', 'School_Name', 'Target_Sales', 'Est_Budget', 'Raw_JSON']
    }
  ];

  required.forEach(function(item) {
    let sheet = ss.getSheetByName(item.name);
    if (!sheet) {
      sheet = ss.insertSheet(item.name);
      sheet.appendRow(item.headers);
      sheet.setFrozenRows(1);
      sheet.getRange(1, 1, 1, item.headers.length)
        .setBackground('#1e3a8a')
        .setFontColor('#ffffff')
        .setFontWeight('bold');
    } else {
      // ตรวจสอบและอัปเกรดคอลัมน์ใหม่หากชีตเดิมมีคอลัมน์ไม่ครบ
      const lastCol = sheet.getLastColumn();
      if (lastCol < item.headers.length) {
        for (let c = lastCol; c < item.headers.length; c++) {
          sheet.getRange(1, c + 1).setValue(item.headers[c])
            .setBackground('#1e3a8a')
            .setFontColor('#ffffff')
            .setFontWeight('bold');
        }
      }
    }
  });

  // ตรวจสอบและสร้างชีตสรุปภาพรวม KPI ของ PPC
  // Seed default team accounts if Team_Accounts sheet is newly created
  const teamAccSheet = ss.getSheetByName('Team_Accounts');
  if (teamAccSheet && teamAccSheet.getLastRow() <= 1) {
    const defaultAccounts = [
      ['USR-001', 'admin', 'admin0000', 'ผู้ดูแลระบบส่วนกลาง (Admin)', 'ADMIN', 'ALL', 'ACTIVE', new Date().toISOString(), ''],
      ['USR-002', 'sale.lead', 'sale1234', 'จรรยารักษ์ ประดิษฐ์ด้วง (ผู้จัดการส่วนงานธุรการขาย)', 'TEAM_A_LEAD', 'ALL', 'ACTIVE', new Date().toISOString(), ''],
      ['USR-004', 'acad.lead', 'acad1234', 'ฝ่ายวิชาการ (หัวหน้าทีม B)', 'TEAM_B_LEAD', 'ส่วนกลาง', 'ACTIVE', new Date().toISOString(), ''],
      ['USR-005', 'acad.member', 'acad1234', 'ฝ่ายวิชาการ (เจ้าหน้าที่ทีม B)', 'TEAM_B_MEMBER', 'ส่วนกลาง', 'ACTIVE', new Date().toISOString(), ''],
      ['USR-006', 'exec.lead', 'exec1234', 'คุณอินทิรา บุนนาค (กรรมการผู้จัดการ)', 'EXEC', 'ALL', 'ACTIVE', new Date().toISOString(), ''],
      ['USR-007', 'exec.gm', 'exec1234', 'คุณนิพนธ์ ศรแก้ว (ผู้จัดการทั่วไป)', 'EXEC', 'ALL', 'ACTIVE', new Date().toISOString(), '']
    ];
    defaultAccounts.forEach(acc => teamAccSheet.appendRow(acc));
  }

  if (typeof createPpcSummarySheet === 'function') {
    createPpcSummarySheet(ss, '#08539E', '#FFFFFF');
  }
}


// ==========================================
// WORKFLOW NOTIFICATION SETTINGS & HELPER
// ==========================================
const NOTIFICATION_CONFIG = {
  ENABLE_EMAIL: true,
  // ระบุอีเมลทีมวิชาการ (ทีม B) เพื่อรับแจ้งเตือนเมื่อทีม A สร้างคำขอ
  ACADEMIC_TEAM_EMAIL: '', 
  // ระบุอีเมลผู้บริหาร (คุณอินทิรา บุนนาค / ผู้จัดการทั่วไป) เพื่อรับแจ้งเตือนเมื่อทีม B ตรวจสอบผ่าน
  EXECUTIVE_EMAIL: '',
  // URL หน้าเว็บระบบ TWP เพื่อสร้างลิงก์ตรงในอีเมล
  WEB_APP_URL: '' 
};

function escapeHtmlEmail_(val) {
  return String(val == null ? '' : val)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function resolveWorkflowRecipients_(propKey, roleCode, targetUsername) {
  const scriptProps = PropertiesService.getScriptProperties();
  const emails = [];
  const addEmail = function (raw) {
    String(raw || '').split(/[,;]/).forEach(function (part) {
      const e = part.trim();
      if (e && e.indexOf('@') !== -1 && emails.indexOf(e) === -1) emails.push(e);
    });
  };
  if (propKey) addEmail(scriptProps.getProperty(propKey));
  try {
    const ss = getSpreadsheet();
    const sheet = ss.getSheetByName('Team_Accounts');
    const rows = sheet ? sheet.getDataRange().getValues() : [];
    const wantUser = String(targetUsername || '').trim().toLowerCase();
    const wantRole = String(roleCode || '').trim().toUpperCase();
    for (let i = 1; i < rows.length; i++) {
      const r = rows[i];
      if (!r[0] || String(r[6] || 'ACTIVE').toUpperCase() === 'INACTIVE') continue;
      const cellEmail = String(r[7] || '').trim();
      if (!cellEmail || cellEmail.indexOf('@') === -1) continue;
      if (wantUser && String(r[1] || '').trim().toLowerCase() === wantUser) addEmail(cellEmail);
      if (wantRole && String(r[4] || '').trim().toUpperCase() === wantRole) addEmail(cellEmail);
    }
  } catch (err) {
    Logger.log('[WorkflowRecipientLookupSkip] ' + err.message);
  }
  if (!emails.length) addEmail(scriptProps.getProperty('ADMIN_ALERT_EMAIL'));
  return emails.join(',');
}

function sendWorkflowEmailNotification(type, data) {
  try {
    if (!NOTIFICATION_CONFIG.ENABLE_EMAIL) return;
    const scriptProps = PropertiesService.getScriptProperties();
    const appUrl = NOTIFICATION_CONFIG.WEB_APP_URL || scriptProps.getProperty('WEB_APP_URL') || 'https://doit-on.github.io/twp-training-system/';
    const evId = escapeHtmlEmail_(data && data.eventId);
    const school = escapeHtmlEmail_(data && data.schoolName);
    const prov = escapeHtmlEmail_(data && data.province);
    const topic = escapeHtmlEmail_(data && data.courseTopic);
    const evDate = escapeHtmlEmail_((data && data.eventDate) || '-');
    const sale = escapeHtmlEmail_((data && data.saleName) || '-');
    const note = escapeHtmlEmail_((data && data.note) || '');

    const academicEmail = NOTIFICATION_CONFIG.ACADEMIC_TEAM_EMAIL || resolveWorkflowRecipients_('ACADEMIC_TEAM_EMAIL', 'TEAM_B_LEAD', '');
    const execEmail = NOTIFICATION_CONFIG.EXECUTIVE_EMAIL || resolveWorkflowRecipients_('EXECUTIVE_EMAIL', 'EXEC', '');
    const teamALeadEmail = resolveWorkflowRecipients_('TEAM_A_LEAD_EMAIL', 'TEAM_A_LEAD', '');

    let to = '';
    let subject = '';
    let heading = '';
    let accent = '#08539E';
    let extraHtml = '';
    let tabParam = 'dashboard';

    if (type === 'SALES_INTAKE_WAITING_A_LEAD') {
      to = teamALeadEmail;
      subject = '📝 [TWP Training] พนักงานขายส่งคำขอจัดอบรมรอ ผจก.ธุรการขาย พิจารณา: ' + (data.schoolName || '') + ' (' + data.eventId + ')';
      heading = 'คำขอจัดอบรมใหม่รอ ผจก.ธุรการขาย พิจารณา';
      extraHtml = (data.trainingTypes ? '<p><strong>ประเภทการอบรม:</strong> ' + escapeHtmlEmail_(data.trainingTypes) + '</p>' : '')
        + '<p><strong>งบประมาณเสนอขอ:</strong> ฿' + Number(data.estBudget || 0).toLocaleString() + ' บาท</p>';
      tabParam = 'salesIntake';
    } else if (type === 'SALES_INTAKE_RETURN_TO_SALE' || type === 'SALES_INTAKE_REJECT') {
      to = resolveWorkflowRecipients_('', '', data.submittedByUsername || '');
      const isRet = (type === 'SALES_INTAKE_RETURN_TO_SALE');
      subject = (isRet ? '↩️ [TWP Training] ส่งกลับแก้ไขคำขอจัดอบรม: ' : '⛔ [TWP Training] คำขอจัดอบรมไม่ผ่านการพิจารณา: ') + (data.schoolName || '') + ' (' + data.eventId + ')';
      heading = isRet ? 'ผจก.ธุรการขาย ส่งกลับคำขอเพื่อให้แก้ไขข้อมูล' : 'คำขอจัดอบรมไม่ผ่านการพิจารณา';
      accent = isRet ? '#d97706' : '#dc2626';
      extraHtml = '<p><strong>ผู้พิจารณา:</strong> ' + escapeHtmlEmail_(data.reviewer || 'ผจก.ธุรการขาย') + '</p>'
        + (note ? '<p><strong>หมายเหตุ/เหตุผล:</strong> ' + note + '</p>' : '');
      tabParam = 'salesIntake';
    } else if (type === 'TEAM_A_CREATED') {
      to = academicEmail;
      subject = '🔔 [TWP Training] มีคำขอจัดอบรมใหม่รอฝ่ายวิชาการ (ทีม B): ' + (data.schoolName || '') + ' (' + data.eventId + ')';
      heading = 'คำขอจัดอบรมผ่านการกลั่นกรองแล้ว รอฝ่ายวิชาการ (ทีม B) ตรวจสอบ';
      extraHtml = '<p><strong>งบประมาณที่ขอ:</strong> ฿' + Number(data.estBudget || 0).toLocaleString() + ' บาท</p>';
      tabParam = 'teamB';
    } else if (type === 'TEAM_B_APPROVED') {
      to = execEmail;
      subject = '📑 [TWP Training] คำขอจัดอบรมรอผู้บริหารอนุมัติ: ' + (data.schoolName || '') + ' (' + data.eventId + ')';
      heading = 'คำขอจัดอบรมรอท่านพิจารณาลงนามอนุมัติ';
      accent = '#d97706';
      extraHtml = '<p><strong>วิทยากร:</strong> ' + escapeHtmlEmail_(data.teamBSpeaker || '-') + '</p>'
        + '<p><strong>งบประมาณตัดจ่ายจริง:</strong> ฿' + Number(data.actualBudget || 0).toLocaleString() + ' บาท</p>'
        + '<p><strong>ความเห็นฝ่ายวิชาการ:</strong> ' + escapeHtmlEmail_(data.teamBNotes || '-') + '</p>';
      tabParam = 'exec';
    } else if (type === 'EXEC_APPROVED' || type === 'EXEC_REJECTED') {
      to = [academicEmail, teamALeadEmail].filter(Boolean).join(',');
      const ok = (type === 'EXEC_APPROVED');
      subject = (ok ? '✅ [TWP Training] ผู้บริหารอนุมัติจัดอบรมแล้ว: ' : '⛔ [TWP Training] ผู้บริหารส่งกลับ/ไม่อนุมัติคำขอ: ') + (data.schoolName || '') + ' (' + data.eventId + ')';
      heading = ok ? 'ผู้บริหารอนุมัติคำขอจัดอบรมเรียบร้อยแล้ว (พร้อมเตรียมงานและตรวจความพร้อม e-Cert)' : 'ผู้บริหารส่งกลับ/ไม่อนุมัติคำขอจัดอบรม';
      accent = ok ? '#047857' : '#dc2626';
      extraHtml = '<p><strong>ผู้พิจารณา:</strong> ' + escapeHtmlEmail_(data.reviewer || 'ผู้บริหาร') + '</p>'
        + (note ? '<p><strong>เหตุผล:</strong> ' + note + '</p>' : '');
      tabParam = 'teamB';
    }

    if (!to) return;
    const directLink = appUrl ? (appUrl + (appUrl.indexOf('?') !== -1 ? '&' : '?') + 'tab=' + tabParam + '&eventId=' + encodeURIComponent(data.eventId || '')) : '';
    MailApp.sendEmail({
      to: to,
      subject: subject,
      htmlBody: '<div style="font-family: Sarabun, Arial, sans-serif; max-width: 600px; padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px; color: #0f172a;">' +
        '<h2 style="color: ' + accent + '; margin-top: 0;">' + heading + '</h2>' +
        '<p><strong>รหัสคำขอ:</strong> ' + evId + '</p>' +
        '<p><strong>โรงเรียน / หน่วยงาน:</strong> ' + school + (prov ? ' (จ.' + prov + ')' : '') + '</p>' +
        '<p><strong>หัวข้ออบรม:</strong> ' + topic + '</p>' +
        '<p><strong>วันที่จัดงาน:</strong> ' + evDate + '</p>' +
        '<p><strong>ผู้เสนอขอ:</strong> ' + sale + '</p>' +
        extraHtml +
        (directLink ? '<p style="margin-top: 20px;"><a href="' + directLink + '" style="background-color: ' + accent + '; color: #ffffff; padding: 10px 18px; text-decoration: none; border-radius: 8px; font-weight: bold;">คลิกเพื่อเปิดระบบงานอบรม</a></p>' : '') +
        '<hr style="border:none;border-top:1px solid #e2e8f0;margin:18px 0 10px;">' +
        '<p style="font-size:12px;color:#64748b;margin:0;">ระบบบริหารงานฝึกอบรม TWP Training System (' + SYSTEM_VERSION + ') • บริษัท พีดูเอ็ด จำกัด</p>' +
        '</div>'
    });
  } catch (err) {
    Logger.log('sendWorkflowEmailNotification error: ' + err.message);
  }
}

// ==========================================
// E-CERTIFICATE PARTICIPANT EMAIL DISPATCHER
// ==========================================
function escapeEmailHtml_(val) {
  return String(val == null ? '' : val)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function toPublicCertAssetUrl_(rawSrc) {
  const s = String(rawSrc || '').trim();
  if (!s || s === 'OFFICIAL_DIGITAL_SIGNATURE' || s.indexOf('data:image/svg+xml') === 0) return '';
  if (/^https?:\/\//i.test(s)) return s;
  if (s.indexOf('assets/') === 0) {
    return 'https://doit-on.github.io/twp-training-system/' + s;
  }
  return '';
}

function formatThaiCertDateSafe_(rawDate) {
  if (!rawDate) return '';
  const str = String(rawDate).trim();
  if (!str) return '';
  if (/[\u0E00-\u0E7F]/.test(str)) return str;
  try {
    const d = (rawDate instanceof Date) ? rawDate : new Date(str);
    if (!isNaN(d.getTime())) {
      const thMonths = [
        'มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน',
        'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'
      ];
      const bkk = Utilities.formatDate(d, 'GMT+7', 'yyyy-MM-dd').split('-');
      const y = Number(bkk[0]) + 543;
      const m = thMonths[Number(bkk[1]) - 1] || '';
      const day = Number(bkk[2]);
      if (m && day) return day + ' ' + m + ' ' + y;
    }
  } catch (e) {
    Logger.log('formatThaiCertDateSafe_ warning: ' + e.message);
  }
  return str;
}

function resolveEventECertMeta_(ss, eventId, token) {
  const cleanEid = String(eventId || '').trim().toUpperCase();
  const cleanTok = String(token || '').trim();
  const result = {
    found: false,
    eventId: cleanEid,
    courseTopic: '',
    eventDate: '',
    schoolName: '',
    speakerName: '',
    speakerRole: 'วิทยากรประจำหลักสูตร',
    speakerSignature: '',
    speakers: [],
    executiveName: 'คุณอินทิรา บุนนาค',
    executiveRole: 'กรรมการผู้จัดการ',
    executiveSignature: 'https://doit-on.github.io/twp-training-system/assets/executive_intira_bunnag_sig.jpg',
    token: cleanTok,
    resourceLink: ''
  };
  if (!ss) return result;

  let targetEid = cleanEid;
  const tokenSheet = ss.getSheetByName('QR_Tokens');
  if (tokenSheet && (cleanEid || cleanTok)) {
    const tRows = tokenSheet.getDataRange().getValues();
    for (let i = 1; i < tRows.length; i++) {
      const tId = String(tRows[i][0] || '').trim();
      const tEvt = String(tRows[i][1] || '').trim().toUpperCase();
      if (cleanEid && tEvt === cleanEid) {
        if (!result.token && tId) result.token = tId;
        break;
      }
      if (!targetEid && cleanTok && tId === cleanTok) {
        targetEid = tEvt;
        result.eventId = tEvt;
        break;
      }
    }
  }

  const reqSheet = ss.getSheetByName('Event_Requests');
  if (!reqSheet) return result;
  const rows = reqSheet.getDataRange().getValues();
  let row = null;
  for (let i = 1; i < rows.length; i++) {
    const rEid = String(rows[i][0] || '').trim().toUpperCase();
    const rTok = String(rows[i][36] || '').trim();
    if ((targetEid && rEid === targetEid) || (!targetEid && cleanTok && rTok === cleanTok)) {
      row = rows[i];
      break;
    }
  }
  if (!row) return result;

  const eid = String(row[0] || '').trim();
  const is5111 = (eid.toUpperCase() === 'EVT-20261116-5111' || eid.indexOf('5111') !== -1);
  let speakersArr = [];
  try {
    if (row[41]) speakersArr = JSON.parse(row[41]);
  } catch (e) {
    speakersArr = [];
  }
  if (!Array.isArray(speakersArr)) speakersArr = [];

  let rawSpkSig = toPublicCertAssetUrl_(row[40]);
  if (!rawSpkSig && speakersArr.length > 0 && speakersArr[0]) {
    rawSpkSig = toPublicCertAssetUrl_(speakersArr[0].signature);
  }
  if (is5111 && !rawSpkSig) {
    rawSpkSig = 'https://doit-on.github.io/twp-training-system/assets/speaker_elaine_li_sig.png';
  }

  let spkName = String(row[16] || '').trim();
  if (is5111 && (!spkName || spkName.indexOf('ประสาน') !== -1)) {
    spkName = '黎艳玲 Elaine Li';
  }
  const spkRole = String(row[11] || '').trim() || 'วิทยากรประจำหลักสูตร';

  const normalizedSpeakers = speakersArr.length > 0
    ? speakersArr.map(function (sp, idx) {
        const sUrl = toPublicCertAssetUrl_(sp && sp.signature) || (idx === 0 ? rawSpkSig : '');
        return {
          name: String((sp && sp.name) || (idx === 0 ? spkName : '')).trim(),
          role: String((sp && sp.role) || (idx === 0 ? spkRole : 'วิทยากรร่วม')).trim(),
          dept: String((sp && sp.dept) || 'ฝ่ายพัฒนาวิชาการและนวัตกรรมการเรียนรู้').trim(),
          signature: sUrl
        };
      })
    : [{
        name: spkName,
        role: spkRole,
        dept: 'ฝ่ายพัฒนาวิชาการและนวัตกรรมการเรียนรู้',
        signature: rawSpkSig
      }];

  const joinedNames = normalizedSpeakers.map(function (s) { return s.name; }).filter(Boolean).join(', ');
  if (joinedNames) spkName = joinedNames;

  const execName = String(row[21] || '').trim() || 'คุณอินทิรา บุนนาค';
  const execRole = execName.indexOf('นิพนธ์') !== -1 ? 'ผู้จัดการทั่วไป' : 'กรรมการผู้จัดการ';
  let execSig = toPublicCertAssetUrl_(row[44]);
  if (!execSig && execName.indexOf('อินทิรา') !== -1) {
    execSig = 'https://doit-on.github.io/twp-training-system/assets/executive_intira_bunnag_sig.jpg';
  }

  result.found = true;
  result.eventId = eid;
  result.courseTopic = String(row[4] || '').trim();
  result.eventDate = formatThaiCertDateSafe_(row[6]);
  result.schoolName = String(row[10] || '').trim();
  result.speakerName = spkName;
  result.speakerRole = (normalizedSpeakers[0] && normalizedSpeakers[0].role) || spkRole;
  result.speakerSignature = rawSpkSig;
  result.speakers = normalizedSpeakers;
  result.executiveName = execName;
  result.executiveRole = execRole;
  result.executiveSignature = execSig;
  if (!result.token && row[36]) result.token = String(row[36]).trim();
  return result;
}

function ensureECertDispatchLogsSheet_(ss) {
  let sheet = ss.getSheetByName('ECert_Dispatch_Logs');
  if (!sheet) {
    sheet = ss.insertSheet('ECert_Dispatch_Logs');
    sheet.appendRow([
      'Log_ID', 'Event_ID', 'Batch_ID', 'Reg_ID', 'Email', 'Name_Th',
      'Cert_ID', 'Mode', 'Status', 'Sent_By', 'Sent_At', 'Error_Detail'
    ]);
    sheet.getRange(1, 1, 1, 12).setFontWeight('bold').setBackground('#08539E').setFontColor('#FFFFFF');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function handleSendECertificateEmail(payload) {
  if (!payload || !payload.email) {
    const defaultEmail = Session.getActiveUser().getEmail() || Session.getEffectiveUser().getEmail() || 'admin@twp.co.th';
    payload = {
      email: defaultEmail,
      nameTh: 'ผู้ทดสอบระบบ (Test Admin)',
      nameEn: 'System Administrator',
      school: 'โรงเรียนสาธิตพัฒนา',
      courseTopic: 'การพัฒนาศักยภาพครูผู้สอนสู่สมรรถนะ',
      certId: 'TWP-TEST-' + Date.now().toString().slice(-6),
      eventDate: new Date().toLocaleDateString('th-TH')
    };
  }

  const ss = getSpreadsheet();
  const eventIdParam = String(payload.eventId || '').trim();
  const tokenParam = String(payload.token || '').trim();
  const meta = resolveEventECertMeta_(ss, eventIdParam, tokenParam);

  const recipient = String(payload.email || '').trim();
  const nameTh = String(payload.nameTh || 'ผู้เข้าร่วมการอบรม').trim();
  const nameEn = String(payload.nameEn || '').trim();
  const school = String(payload.school || meta.schoolName || '-').trim();
  const courseTopic = String(payload.courseTopic || meta.courseTopic || 'หลักสูตรพัฒนาศักยภาพครูผู้สอน').trim();
  const certId = String(payload.certId || ('TWP-ECERT-' + Date.now())).trim();
  const eventDate = String(payload.eventDate || meta.eventDate || formatThaiCertDateSafe_(new Date())).trim();
  const token = tokenParam || meta.token || '';
  const resolvedEventId = eventIdParam || meta.eventId || '';
  const isResend = Boolean(payload.isResend);
  const isTestPreview = Boolean(payload.isTestPreview);

  const speakerName = String(meta.speakerName || payload.speakerName || '').trim();
  const speakersList = (meta.speakers && meta.speakers.length > 0)
    ? meta.speakers
    : [{
        name: speakerName,
        role: String(payload.speakerRole || meta.speakerRole || 'วิทยากรประจำหลักสูตร').trim(),
        dept: 'ฝ่ายพัฒนาวิชาการและนวัตกรรมการเรียนรู้',
        signature: toPublicCertAssetUrl_(payload.speakerSignature) || meta.speakerSignature || ''
      }];
  const execName = String(payload.executiveName || meta.executiveName || 'คุณอินทิรา บุนนาค').trim();
  const execRole = String(payload.executiveRole || meta.executiveRole || 'กรรมการผู้จัดการ').trim();
  const execSigUrl = toPublicCertAssetUrl_(payload.executiveSignature) || meta.executiveSignature || '';

  const driveUrl = payload.driveUrl || meta.resourceLink || 'https://drive.google.com/drive/u/0/folders/1GxHFu2kMPwtl7j3PvnD6wHRb_YwlQGqk';
  const driveQrImageUrl = 'https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=' + encodeURIComponent(driveUrl);

  const certWebUrl = 'https://doit-on.github.io/twp-training-system/survey.html'
    + '?step=2'
    + '&view=cert'
    + (resolvedEventId ? '&evt=' + encodeURIComponent(resolvedEventId) : '')
    + '&cert=' + encodeURIComponent(certId)
    + '&name=' + encodeURIComponent(nameTh)
    + (nameEn ? '&nameEn=' + encodeURIComponent(nameEn) : '')
    + '&school=' + encodeURIComponent(school)
    + '&topic=' + encodeURIComponent(courseTopic)
    + '&date=' + encodeURIComponent(eventDate)
    + (speakerName ? '&speaker=' + encodeURIComponent(speakerName) : '')
    + '&t=' + encodeURIComponent(token);

  const subjectPrefix = isTestPreview
    ? '🧪 [ทดสอบก่อนส่งจริง] '
    : (isResend ? '🏅 [ฉบับสมบูรณ์ / อัปเดตลายเซ็น] ' : '🏅 ');
  const subject = subjectPrefix + 'วุฒิบัตรการฝึกอบรม (e-Certificate): ' + nameTh + ' - สำนักพิมพ์ไทยวัฒนาพานิช จำกัด';

  // Render real signature <img> for each speaker (ZERO fake cursive placeholder!)
  const spkColWidth = speakersList.length >= 2 ? Math.floor(38 / speakersList.length) : 35;
  const speakerCellsHtml = speakersList.map(function (sp) {
    const spSig = toPublicCertAssetUrl_(sp && sp.signature);
    const spName = String((sp && sp.name) || '').trim();
    const spRole = String((sp && sp.role) || 'วิทยากรประจำหลักสูตร').trim();
    const spDept = String((sp && sp.dept) || 'ฝ่ายพัฒนาวิชาการและนวัตกรรมการเรียนรู้').trim();
    const showRole = Boolean(spRole && spRole !== spName);
    const sigGraphic = spSig
      ? '<img src="' + escapeEmailHtml_(spSig) + '" alt="ลายเซ็นวิทยากร" style="max-height: 46px; max-width: 150px; width: auto; height: auto; display: block; margin: 0 auto;">'
      : '<div style="height: 36px; width: 120px; border-bottom: 1.5px dashed #cbd5e1; margin: 0 auto;"></div>';
    return '<td style="width: ' + spkColWidth + '%; text-align: center; vertical-align: bottom; padding: 0 4px;">' +
      '<div style="height: 48px; line-height: 48px; text-align: center;">' + sigGraphic + '</div>' +
      '<div style="font-size: 13px; font-weight: bold; color: #1e293b; margin-top: 4px;">' + escapeEmailHtml_(spName || spRole) + '</div>' +
      (showRole ? '<div style="font-size: 11px; color: #64748b;">' + escapeEmailHtml_(spRole) + '</div>' : '') +
      '<div style="font-size: 10px; color: #94a3b8;">' + escapeEmailHtml_(spDept) + '</div>' +
    '</td>';
  }).join('');

  const execSigGraphic = execSigUrl
    ? '<img src="' + escapeEmailHtml_(execSigUrl) + '" alt="ลายเซ็นผู้บริหาร" style="max-height: 46px; max-width: 150px; width: auto; height: auto; display: block; margin: 0 auto;">'
    : '<div style="height: 36px; width: 120px; border-bottom: 1.5px dashed #cbd5e1; margin: 0 auto;"></div>';

  const resendNoticeHtml = isResend
    ? '<div style="background: #fef3c7; border: 1.5px solid #f59e0b; color: #92400e; padding: 12px 16px; border-radius: 10px; margin-bottom: 14px; font-size: 13px; line-height: 1.55; text-align: left;">' +
        '<strong>📌 ประกาศจัดส่งวุฒิบัตรฉบับสมบูรณ์ (อัปเดตลายเซ็นวิทยากรเรียบร้อยแล้ว):</strong><br>' +
        'สำนักพิมพ์ไทยวัฒนาพานิช ขออภัยในความไม่สะดวกที่วุฒิบัตรฉบับก่อนหน้าแสดงลายเซ็นวิทยากรไม่ครบถ้วน จึงขอจัดส่งวุฒิบัตรฉบับสมบูรณ์นี้ทดแทนเพื่อให้ท่านนำไปใช้งานได้อย่างถูกต้องครับ' +
      '</div>'
    : '';

  const htmlBody =
    '<div style="background-color: #0f172a; padding: 24px 12px; font-family: Sarabun, Tahoma, Arial, sans-serif;">' +
      '<div style="max-width: 780px; margin: 0 auto;">' +
        resendNoticeHtml +
        '<!-- Verified Alert Header -->' +
        '<div style="background: #10b981; color: #ffffff; padding: 10px 16px; border-radius: 12px 12px 0 0; font-size: 13px; font-weight: bold; text-align: center; letter-spacing: 0.3px;">' +
          '✓ วุฒิบัตรการฝึกอบรมพัฒนาวิชาชีพทางการศึกษา (Official e-Certificate) • ฉบับจริงสมบูรณ์' +
        '</div>' +

        '<!-- THE OFFICIAL E-CERTIFICATE SHEET (A4 LANDSCAPE RATIO) -->' +
        '<div style="background: #ffffff; border: 8px solid #08539E; outline: 3px solid #C5A059; outline-offset: -5px; padding: 36px 28px; text-align: center; box-shadow: 0 12px 36px rgba(0,0,0,0.35); position: relative;">' +

          '<!-- TWP nex Official Logo -->' +
          '<div style="margin-bottom: 8px;">' +
            '<img src="https://doit-on.github.io/twp-training-system/assets/logo.png?v=twpnex2" alt="TWP nex Logo" style="height: 52px; width: auto; display: inline-block;">' +
          '</div>' +

          '<!-- Publisher Headline -->' +
          '<div style="font-size: 24px; font-weight: 900; color: #08539E; letter-spacing: 0.5px; line-height: 1.2; margin-bottom: 2px;">' +
            'สำนักพิมพ์ไทยวัฒนาพานิช' +
          '</div>' +
          '<div style="margin-bottom: 12px;"></div>' +

          '<!-- Certificate Title -->' +
          '<div style="font-size: 17px; font-weight: bold; color: #b45309; margin-bottom: 2px;">' +
            'วุฒิบัตรการฝึกอบรมพัฒนาวิชาชีพทางการศึกษา' +
          '</div>' +
          '<div style="font-size: 12px; color: #64748b; font-style: italic; margin-bottom: 14px;">' +
            'Certificate of Professional Educational Development' +
          '</div>' +

          '<div style="font-size: 13px; color: #475569; margin-bottom: 8px;">' +
            'วุฒิบัตรฉบับนี้ให้ไว้เพื่อแสดงว่า' +
          '</div>' +

          '<!-- PARTICIPANT NAME -->' +
          '<div style="font-size: 28px; font-weight: 900; color: #08539E; line-height: 1.25; margin: 8px 0 4px 0;">' +
            escapeEmailHtml_(nameTh) +
          '</div>' +
          (nameEn ? '<div style="font-size: 16px; font-weight: bold; color: #334155; font-style: italic; margin-bottom: 4px;">' + escapeEmailHtml_(nameEn) + '</div>' : '') +

          '<div style="font-size: 14px; font-weight: 600; color: #475569; margin-bottom: 16px;">' +
            escapeEmailHtml_(school) +
          '</div>' +

          '<!-- COURSE & ACHIEVEMENT DETAILS -->' +
          '<div style="font-size: 13px; color: #334155; margin-bottom: 6px;">' +
            'ได้ผ่านการฝึกอบรมเชิงปฏิบัติการตามโครงการพัฒนาศักยภาพครูผู้สอน หลักสูตร:' +
          '</div>' +
          '<div style="font-size: 19px; font-weight: 900; color: #08539E; margin-bottom: 10px; line-height: 1.4; padding: 0 10px;">' +
            '“' + escapeEmailHtml_(courseTopic) + '”' +
          '</div>' +
          '<div style="font-size: 12.5px; color: #64748b; margin-bottom: 22px;">' +
            'ให้ไว้ ณ วันที่ ' + escapeEmailHtml_(eventDate) +
          '</div>' +

          '<!-- REAL SIGNATURES, GOLD BADGE & VERIFICATION TABLE -->' +
          '<table style="width: 100%; border-top: 1.5px solid #e2e8f0; padding-top: 16px; margin-top: 14px;" cellpadding="0" cellspacing="0">' +
            '<tr>' +
              speakerCellsHtml +
              '<!-- Center: Gold Medal Seal & Cert ID -->' +
              '<td style="width: 26%; text-align: center; vertical-align: middle;">' +
                '<div style="display: inline-block; background: #fef3c7; border: 2px solid #f59e0b; border-radius: 50%; width: 54px; height: 54px; line-height: 52px; text-align: center; font-size: 24px; box-shadow: 0 2px 8px rgba(245,158,11,0.3);">' +
                  '🏅' +
                '</div>' +
                '<div style="font-size: 9px; font-family: monospace; font-weight: bold; color: #08539E; margin-top: 5px;">' +
                  'CERT NO: ' + escapeEmailHtml_(certId) +
                '</div>' +
              '</td>' +
              '<!-- Executive Signatory -->' +
              '<td style="width: 35%; text-align: center; vertical-align: bottom; padding: 0 4px;">' +
                '<div style="height: 48px; line-height: 48px; text-align: center;">' + execSigGraphic + '</div>' +
                '<div style="font-size: 13px; font-weight: bold; color: #1e293b; margin-top: 4px;">( ' + escapeEmailHtml_(execName) + ' )</div>' +
                '<div style="font-size: 11px; color: #64748b;">' + escapeEmailHtml_(execRole) + '</div>' +
                '<div style="font-size: 10px; color: #08539E; font-weight: bold;">บริษัท สำนักพิมพ์ ไทยวัฒนาพานิช จำกัด</div>' +
              '</td>' +
            '</tr>' +
          '</table>' +

          '<!-- Certificate Footnote -->' +
          '<table style="width: 100%; border-top: 1px solid #f1f5f9; margin-top: 16px; padding-top: 8px; font-size: 9.5px; color: #94a3b8;" cellpadding="0" cellspacing="0">' +
            '<tr>' +
              '<td style="text-align: left;">วุฒิบัตรอิเล็กทรอนิกส์ออกตามมาตรฐานการอบรม สำนักพิมพ์ไทยวัฒนาพานิช จำกัด</td>' +
              '<td style="text-align: right;">เอกสารนี้ได้รับการรับรองความถูกต้องแล้ว</td>' +
            '</tr>' +
          '</table>' +

        '</div>' +

        '<!-- DIRECT ACTION: PRINT / SAVE PDF -->' +
        '<div style="text-align: center; margin: 18px 0 14px 0;">' +
          '<a href="' + certWebUrl + '" target="_blank" style="background: #08539E; color: #ffffff; padding: 13px 30px; text-decoration: none; border-radius: 10px; font-weight: bold; font-size: 14.5px; display: inline-block; box-shadow: 0 4px 12px rgba(8,83,158,0.3);">' +
            '🖨️ เปิดดู / พิมพ์บันทึก PDF ฉบับสมบูรณ์ (A4 แนวนอน)' +
          '</a>' +
          '<div style="font-size: 11px; color: #94a3b8; margin-top: 6px;">' +
            '* ท่านสามารถกดปุ่มด้านบนเพื่อเปิดวุฒิบัตรพร้อมลายเซ็นจริงครบถ้วน และบันทึกเป็นไฟล์ PDF แนวนอนได้ทันที' +
          '</div>' +
        '</div>' +

        '<!-- GOOGLE DRIVE TRAINING MATERIALS BLOCK WITH QR CODE -->' +
        '<div style="background: #ffffff; border: 2px solid #fcd34d; border-radius: 14px; padding: 20px; margin-top: 18px;">' +
          '<table style="width: 100%;" cellpadding="0" cellspacing="0">' +
            '<tr>' +
              '<td style="width: 140px; text-align: center; vertical-align: middle;">' +
                '<img src="' + driveQrImageUrl + '" alt="QR Drive" style="width: 120px; height: 120px; border: 2px solid #f59e0b; border-radius: 8px; background: #ffffff; padding: 4px; display: block; margin: 0 auto;">' +
                '<div style="font-size: 10px; color: #92400e; font-weight: bold; margin-top: 5px;">สแกนเปิด Google Drive</div>' +
              '</td>' +
              '<td style="padding-left: 20px; vertical-align: middle; text-align: left;">' +
                '<div style="font-size: 16px; font-weight: 900; color: #92400e; margin-bottom: 4px;">' +
                  '📁 คลังสื่อและเอกสารประกอบการอบรม (Google Drive)' +
                '</div>' +
                '<div style="font-size: 13px; color: #78350f; line-height: 1.5; margin-bottom: 12px;">' +
                  'ท่านสามารถสแกน QR Code ด้านข้าง หรือคลิกปุ่มด้านล่างเพื่อดาวน์โหลดสไลด์บรรยาย คู่มือการจัดกิจกรรม และภาพถ่ายกิจกรรมความละเอียดสูงได้ทันที' +
                '</div>' +
                '<a href="' + escapeEmailHtml_(driveUrl) + '" target="_blank" style="background: #d97706; color: #ffffff; padding: 10px 22px; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 13px; display: inline-block; box-shadow: 0 2px 6px rgba(217,119,6,0.3);">' +
                  '📂 เข้าสู่ Google Drive เพื่อดาวน์โหลดไฟล์ &amp; สื่อการสอน &raquo;' +
                '</a>' +
              '</td>' +
            '</tr>' +
          '</table>' +
        '</div>' +

        '<!-- Footer -->' +
        '<div style="margin-top: 24px; padding-top: 16px; border-top: 1px dashed #334155; font-size: 11.5px; color: #64748b; text-align: center;">' +
          'บริษัท สำนักพิมพ์ ไทยวัฒนาพานิช จำกัด • ศูนย์ฝึกอบรมและพัฒนาวิชาชีพครู (TWP Training Center)<br>' +
          'ระบบจัดส่งวุฒิบัตรอิเล็กทรอนิกส์อัตโนมัติ (EMS Enterprise ' + SYSTEM_VERSION + ')' +
        '</div>' +
      '</div>' +
    '</div>';

  const mailOptions = {
    to: recipient,
    subject: subject,
    htmlBody: htmlBody,
    name: 'สำนักพิมพ์ไทยวัฒนาพานิช จำกัด (TWP Training Center)'
  };
  if (payload.fromEmail) {
    mailOptions.from = payload.fromEmail;
  }

  MailApp.sendEmail(mailOptions);

  return {
    sent: true,
    recipient: recipient,
    certId: certId,
    eventId: resolvedEventId,
    hasSpeakerSignature: Boolean(speakersList.some(function (s) { return Boolean(toPublicCertAssetUrl_(s && s.signature)); })),
    hasExecutiveSignature: Boolean(execSigUrl),
    timestamp: new Date().toISOString()
  };
}

function getResentEmailMap_(ss, eventId) {
  const sentMap = {};
  const sheet = ss.getSheetByName('ECert_Dispatch_Logs');
  if (!sheet || sheet.getLastRow() <= 1) return sentMap;
  const targetEid = String(eventId || '').trim().toUpperCase();
  const rows = sheet.getDataRange().getValues();
  for (let i = 1; i < rows.length; i++) {
    const r = rows[i];
    const rEid = String(r[1] || '').trim().toUpperCase();
    const rEmail = String(r[4] || '').trim().toLowerCase();
    const rMode = String(r[7] || '').trim().toUpperCase();
    const rStatus = String(r[8] || '').trim().toUpperCase();
    if (rEid === targetEid && rEmail && rMode === 'BATCH_RESEND' && rStatus === 'SENT') {
      sentMap[rEmail] = {
        certId: String(r[6] || ''),
        sentAt: String(r[10] || ''),
        sentBy: String(r[9] || '')
      };
    }
  }
  return sentMap;
}

function collectEventECertTargets_(ss, eventId, checkedInOnly) {
  const sheet = ss.getSheetByName('Onsite_Registrations');
  if (!sheet || sheet.getLastRow() <= 1) return { all: [], targets: [], stats: { totalRegistered: 0, checkedIn: 0, checkedInWithEmail: 0, allWithEmail: 0 } };
  const targetEid = String(eventId || '').trim().toUpperCase();
  const rows = sheet.getDataRange().getValues();
  const sentMap = getResentEmailMap_(ss, targetEid);
  const all = [];
  const targets = [];
  let checkedIn = 0;
  let checkedInWithEmail = 0;
  let allWithEmail = 0;
  const seenEmails = {};

  for (let i = 1; i < rows.length; i++) {
    const r = rows[i];
    const rEid = String(r[1] || '').trim().toUpperCase();
    if (rEid !== targetEid) continue;
    const isCheckedIn = (String(r[8] || '').trim().toUpperCase() === 'CHECKED_IN');
    const email = String(r[6] || '').trim();
    const hasValidEmail = Boolean(email && email.indexOf('@') > 0 && email.indexOf('.') > 0);
    if (isCheckedIn) checkedIn++;
    if (hasValidEmail) allWithEmail++;
    if (isCheckedIn && hasValidEmail) checkedInWithEmail++;

    const rec = {
      regId: String(r[0] || ('REG-' + i)).trim(),
      nameTh: String(r[3] || '').trim() || 'ผู้เข้าร่วมการอบรม',
      nameEn: String(r[4] || '').trim(),
      school: String(r[5] || '').trim(),
      email: email,
      checkinStatus: isCheckedIn ? 'CHECKED_IN' : String(r[8] || 'PENDING').trim(),
      alreadyResent: Boolean(hasValidEmail && sentMap[email.toLowerCase()]),
      lastResentAt: (hasValidEmail && sentMap[email.toLowerCase()]) ? sentMap[email.toLowerCase()].sentAt : ''
    };
    all.push(rec);

    if (!hasValidEmail) continue;
    if (checkedInOnly && !isCheckedIn) continue;
    const dedupeKey = email.toLowerCase() + '|' + rec.nameTh;
    if (seenEmails[dedupeKey]) continue;
    seenEmails[dedupeKey] = true;
    targets.push(rec);
  }

  return {
    all: all,
    targets: targets,
    stats: {
      totalRegistered: all.length,
      checkedIn: checkedIn,
      checkedInWithEmail: checkedInWithEmail,
      allWithEmail: allWithEmail
    }
  };
}

function handleGetECertResendPreview(payload) {
  const p = payload || {};
  const eventId = String(p.eventId || '').trim().toUpperCase();
  if (!eventId) throw new Error('กรุณาระบุรหัสโครงการ (eventId)');
  const checkedInOnly = (p.checkedInOnly !== false);
  const ss = getSpreadsheet();
  const meta = resolveEventECertMeta_(ss, eventId, '');
  if (!meta.found) throw new Error('ไม่พบโครงการรหัส ' + eventId + ' ในชีต Event_Requests');

  const collected = collectEventECertTargets_(ss, eventId, checkedInOnly);
  const hasSpeakerSig = Boolean(meta.speakers && meta.speakers.some(function (s) { return Boolean(toPublicCertAssetUrl_(s && s.signature)); }));
  const alreadyResentCount = collected.targets.filter(function (t) { return t.alreadyResent; }).length;
  let remainingQuota = -1;
  try {
    remainingQuota = MailApp.getRemainingDailyQuota();
  } catch (e) {
    remainingQuota = -1;
  }

  return {
    event: {
      eventId: meta.eventId,
      courseTopic: meta.courseTopic,
      eventDate: meta.eventDate,
      schoolName: meta.schoolName,
      speakerName: meta.speakerName,
      speakerRole: meta.speakerRole,
      speakerSignature: meta.speakerSignature,
      speakers: meta.speakers,
      executiveName: meta.executiveName,
      executiveRole: meta.executiveRole,
      executiveSignature: meta.executiveSignature
    },
    readiness: {
      hasSpeakerSignature: hasSpeakerSig,
      hasExecutiveSignature: Boolean(meta.executiveSignature),
      readyToDispatch: hasSpeakerSig,
      remainingDailyQuota: remainingQuota
    },
    filterMode: checkedInOnly ? 'CHECKED_IN_ONLY' : 'ALL_REGISTERED',
    stats: {
      totalRegistered: collected.stats.totalRegistered,
      checkedIn: collected.stats.checkedIn,
      checkedInWithEmail: collected.stats.checkedInWithEmail,
      allWithEmail: collected.stats.allWithEmail,
      targetCount: collected.targets.length,
      alreadyResentCount: alreadyResentCount,
      pendingCount: Math.max(0, collected.targets.length - alreadyResentCount)
    },
    recipients: collected.targets
  };
}

function handleResendEventECertificates(payload) {
  const p = payload || {};
  const eventId = String(p.eventId || '').trim().toUpperCase();
  if (!eventId) throw new Error('กรุณาระบุรหัสโครงการ (eventId)');

  const ss = getSpreadsheet();
  const meta = resolveEventECertMeta_(ss, eventId, '');
  if (!meta.found) throw new Error('ไม่พบโครงการรหัส ' + eventId + ' ในชีต Event_Requests');

  const hasSpeakerSig = Boolean(meta.speakers && meta.speakers.some(function (s) { return Boolean(toPublicCertAssetUrl_(s && s.signature)); }));
  if (!hasSpeakerSig && p.allowMissingSpeakerSig !== true) {
    throw new Error('ยังไม่ได้บันทึกรูปลายเซ็นวิทยากรสำหรับโครงการ ' + eventId + ' กรุณาอัปโหลด/วาดลายเซ็นวิทยากรใน Signature Studio และบันทึกก่อนส่งอีเมลครับ');
  }

  const checkedInOnly = (p.checkedInOnly !== false);
  const operatorName = String(p.operatorName || 'Admin').trim();
  const testEmail = String(p.testEmail || '').trim();
  const collected = collectEventECertTargets_(ss, eventId, checkedInOnly);

  // SAFE DRY-RUN: Test 1 single preview email to Admin before touching real participants
  if (testEmail) {
    if (testEmail.indexOf('@') <= 0) throw new Error('รูปแบบอีเมลทดสอบไม่ถูกต้อง: ' + testEmail);
    const sample = collected.targets[0] || {
      regId: 'TEST-01',
      nameTh: 'ตัวอย่างผู้เข้าอบรม (ทดสอบลายเซ็น)',
      nameEn: 'Sample Participant (Preview)',
      school: meta.schoolName || 'สถานศึกษาตัวอย่าง'
    };
    const testCertId = 'TWP-TEST-' + eventId.slice(-4) + '-' + Date.now().toString().slice(-4);
    const sendRes = handleSendECertificateEmail({
      email: testEmail,
      nameTh: sample.nameTh,
      nameEn: sample.nameEn,
      school: sample.school || meta.schoolName,
      courseTopic: meta.courseTopic,
      speakerName: meta.speakerName,
      certId: testCertId,
      eventDate: meta.eventDate,
      eventId: meta.eventId,
      token: meta.token,
      isResend: true,
      isTestPreview: true
    });
    return {
      mode: 'TEST_PREVIEW',
      eventId: meta.eventId,
      testEmail: testEmail,
      sampleName: sample.nameTh,
      sent: sendRes.sent,
      hasSpeakerSignature: sendRes.hasSpeakerSignature,
      hasExecutiveSignature: sendRes.hasExecutiveSignature,
      remainingDailyQuota: MailApp.getRemainingDailyQuota()
    };
  }

  const forceResend = Boolean(p.forceResend);
  const limit = Math.max(1, Math.min(40, Number(p.limit) || 20));
  const pendingTargets = collected.targets.filter(function (t) {
    return forceResend || !t.alreadyResent;
  });

  const quotaBefore = MailApp.getRemainingDailyQuota();
  if (quotaBefore <= 0) {
    throw new Error('โควต้าส่งอีเมลรายวันของ Google Apps Script หมดแล้ว (คงเหลือ 0 ฉบับ) กรุณาดำเนินการใหม่ในวันถัดไปครับ');
  }

  const batchId = String(p.batchId || ('RESEND-' + Date.now())).trim();
  const logSheet = ensureECertDispatchLogsSheet_(ss);
  const slice = pendingTargets.slice(0, Math.min(limit, quotaBefore));
  const results = [];
  let sentCount = 0;
  let failedCount = 0;

  for (let i = 0; i < slice.length; i++) {
    const rec = slice[i];
    const cleanRegSuffix = String(rec.regId || (i + 1)).replace(/[^0-9A-Za-z]/g, '').slice(-6) || String(i + 1);
    const certId = 'TWP-ECERT-' + eventId.slice(-4) + '-' + cleanRegSuffix;
    const nowIso = new Date().toISOString();
    try {
      handleSendECertificateEmail({
        email: rec.email,
        nameTh: rec.nameTh,
        nameEn: rec.nameEn,
        school: rec.school || meta.schoolName,
        courseTopic: meta.courseTopic,
        speakerName: meta.speakerName,
        certId: certId,
        eventDate: meta.eventDate,
        eventId: meta.eventId,
        token: meta.token,
        isResend: true
      });
      sentCount++;
      logSheet.appendRow([
        'EC-' + Date.now() + '-' + i, meta.eventId, batchId, rec.regId, rec.email,
        rec.nameTh, certId, 'BATCH_RESEND', 'SENT', operatorName, nowIso, ''
      ]);
      results.push({ regId: rec.regId, nameTh: rec.nameTh, email: rec.email, certId: certId, status: 'SENT' });
    } catch (sendErr) {
      failedCount++;
      const errMsg = String(sendErr && sendErr.message ? sendErr.message : sendErr).slice(0, 240);
      logSheet.appendRow([
        'EC-' + Date.now() + '-' + i, meta.eventId, batchId, rec.regId, rec.email,
        rec.nameTh, certId, 'BATCH_RESEND', 'FAILED', operatorName, nowIso, errMsg
      ]);
      results.push({ regId: rec.regId, nameTh: rec.nameTh, email: rec.email, certId: certId, status: 'FAILED', error: errMsg });
    }
    if (i < slice.length - 1) {
      Utilities.sleep(150);
    }
  }

  try {
    handleLogAuditTrail({
      eventId: meta.eventId,
      operatorName: operatorName,
      actionType: 'RESEND_EVENT_ECERTIFICATES',
      details: 'จัดส่ง e-Certificate ฉบับสมบูรณ์ซ้ำ (' + (checkedInOnly ? 'CHECKED_IN' : 'ALL') + ') สำเร็จ ' + sentCount + ' / ล้มเหลว ' + failedCount + ' (Batch: ' + batchId + ')'
    });
  } catch (logErr) {
    Logger.log('Audit log warning: ' + logErr.message);
  }

  const remainingPending = Math.max(0, pendingTargets.length - slice.length);
  return {
    mode: 'BATCH_RESEND',
    eventId: meta.eventId,
    batchId: batchId,
    filterMode: checkedInOnly ? 'CHECKED_IN_ONLY' : 'ALL_REGISTERED',
    totalTargets: collected.targets.length,
    processedInChunk: slice.length,
    sentCount: sentCount,
    failedCount: failedCount,
    remainingPending: remainingPending,
    remainingDailyQuota: MailApp.getRemainingDailyQuota(),
    results: results
  };
}

// ============================================================================
// ONSITE REGISTRATION & HYBRID ATTENDANCE CHECK-IN ENGINE (v1.19.1)
// ============================================================================

function handleGetEventRegistrations(payload, session) {
  const eventId = payload ? String(payload.eventId || '').trim().toUpperCase() : '';
  const isStaff = Boolean(session && session.teamRole);
  const ss = getSpreadsheet();
  ensureRequiredSheets(ss);
  const sheet = ss.getSheetByName('Onsite_Registrations');
  if (!sheet) return { registrations: [], stats: { total: 0, checkedIn: 0, walkIns: 0 } };

  const rows = sheet.getDataRange().getValues();
  const registrations = [];
  let checkedInCount = 0;
  let walkInCount = 0;

  const is5111Target = (eventId === 'EVT-20261116-5111' || eventId.includes('5111'));
  if (is5111Target && rows.length > 70) {
    try {
      consolidateOnsite5111(ss);
    } catch(e) {}
  }

  const currentRows = sheet.getDataRange().getValues();
  for (let i = 1; i < currentRows.length; i++) {
    const r = currentRows[i];
    const rowEid = String(r[1] || '').trim().toUpperCase();
    const matchesEvent = (!eventId) || (rowEid === eventId) || (is5111Target && (rowEid === 'EVT-20261116-5111' || rowEid.includes('5111')));
    if (matchesEvent) {
      const isCheckedIn = (r[8] === 'CHECKED_IN');
      const isWalkIn = (r[10] === 'WALK_IN' || r[10] === 'WALKIN' || String(r[0] || '').includes('WALKIN') || String(r[10] || '').toUpperCase().includes('WALK'));
      if (isCheckedIn) checkedInCount++;
      if (isWalkIn) walkInCount++;

      registrations.push({
        regId: String(r[0] || ''),
        eventId: String(r[1] || eventId || ''),
        timestamp: String(r[2] || ''),
        nameTh: String(r[3] || ''),
        nameEn: String(r[4] || ''),
        schoolName: String(r[5] || ''),
        email: isStaff ? String(r[6] || '') : maskEmailForPublic_(r[6]),
        phone: isStaff ? String(r[7] || '') : maskPhoneForPublic_(r[7]),
        checkinStatus: String(r[8] || 'PENDING'),
        checkinTime: String(r[9] || ''),
        regType: isWalkIn ? 'WALKIN' : String(r[10] || 'PRE_REGISTERED'),
        sourceFile: String(r[11] || ''),
        batchId: String(r[12] || ''),
        rowIndex: i + 1
      });
    }
  }

  // Lookup event metadata from Event_Requests sheet (Correct sheet and column mapping)
  let eventInfo = null;
  try {
    const reqSheet = ss.getSheetByName('Event_Requests');
    if (reqSheet && eventId) {
      const reqRows = reqSheet.getDataRange().getValues();
      for (let j = 1; j < reqRows.length; j++) {
        if (String(reqRows[j][0] || '').trim().toUpperCase() === eventId) {
          let parsedSpeakers = [];
          try {
            if (reqRows[j][41]) {
              parsedSpeakers = JSON.parse(reqRows[j][41]);
            }
          } catch(e) {
            Logger.log('Speakers JSON parse warning: ' + e.message);
          }

          eventInfo = {
            eventId: reqRows[j][0],
            status: reqRows[j][2] || '',
            courseTopic: reqRows[j][4] || '',
            eventDate: reqRows[j][6] || '',
            province: reqRows[j][7] || '',
            schoolName: reqRows[j][10] || '',
            speakerName: reqRows[j][16] || reqRows[j][15] || '',
            speakerType: reqRows[j][15] || '',
            approvedBy: reqRows[j][21] || 'คุณนิพนธ์ ศรแก้ว',
            approvedRole: 'กรรมการผู้จัดการ',
            speakers: parsedSpeakers,
            speakerSignature: reqRows[j][40] || '',
            approvedSignature: reqRows[j][44] || ''
          };
          break;
        }
      }
    }
  } catch (err) {
    Logger.log('Could not load eventInfo: ' + err.message);
  }

  const uploadedFiles = eventId ? getEventRosterFiles_(ss, eventId) : [];

  return {
    eventId: eventId,
    registrations: registrations,
    uploadedFiles: uploadedFiles,
    stats: {
      total: registrations.length,
      checkedIn: checkedInCount,
      walkIns: walkInCount
    },
    eventInfo: eventInfo
  };
}

function cleanThaiNameBackend(name) {
  if (!name) return '';
  return String(name)
    .replace(/^(นาย|นางสาว|นาง|ดร\.|อาจารย์|อ\.|ผศ\.|รศ\.|ศ\.|ว่าที่\s*ร\.ต\.|ครู)\s*/i, '')
    .replace(/\s+/g, '')
    .trim()
    .toLowerCase();
}

function cleanPhoneBackend(ph) {
  if (!ph) return '';
  let d = String(ph).replace(/\D/g, '');
  if (d.length === 9 && !d.startsWith('0')) d = '0' + d;
  return d;
}

function cleanEmailBackend(em) {
  if (!em) return '';
  return String(em).trim().toLowerCase();
}

function handleCheckinParticipant(payload) {
  const targetRegId = String(payload.regId || '').trim();
  const eventId = String(payload.eventId || 'EVT-20261116-5111').trim();
  const nameTh = String(payload.nameTh || payload.name || '').trim();
  const nameEn = String(payload.nameEn || '').trim();
  const phone = String(payload.phone || '').trim();
  const email = String(payload.email || '').trim();
  const schoolName = String(payload.schoolName || payload.school || '').trim();
  const checkinStatus = String(payload.checkinStatus || 'CHECKED_IN').toUpperCase();
  const checkinTime = payload.checkinTime || (checkinStatus === 'CHECKED_IN' ? (new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' }) + ' น.') : '');

  const ss = getSpreadsheet();
  ensureRequiredSheets(ss);
  const sheet = ss.getSheetByName('Onsite_Registrations');
  if (!sheet) throw new Error('ไม่พบชีต Onsite_Registrations');

  const data = sheet.getDataRange().getValues();
  const now = new Date().toISOString();
  let found = false;
  let targetRow = -1;

  const targetEventUpper = String(eventId || '').trim().toUpperCase();
  const is5111Evt = (targetEventUpper === 'EVT-20261116-5111' || targetEventUpper.includes('5111'));
  const targetCleanName = cleanThaiNameBackend(nameTh);
  const targetCleanEn = cleanThaiNameBackend(nameEn);
  const targetCleanPhone = cleanPhoneBackend(phone);
  const targetCleanEmail = cleanEmailBackend(email);
  let matchedIdx = -1;

  function rowMatchesEvent_(rowEidRaw) {
    if (!targetEventUpper) return true;
    const rEid = String(rowEidRaw || '').trim().toUpperCase();
    if (is5111Evt) return (!rEid || rEid === 'GENERAL' || rEid === targetEventUpper || rEid.includes('5111'));
    return rEid === targetEventUpper;
  }

  // Pass 1: Strict Reg_ID match within same event (prevents shared-email/shared-phone cross-checkin!)
  if (targetRegId) {
    for (let i = 1; i < data.length; i++) {
      if (!rowMatchesEvent_(data[i][1])) continue;
      if (String(data[i][0] || '').trim() === targetRegId) {
        matchedIdx = i;
        break;
      }
    }
  }

  // Pass 2: Strict cleaned Name match (Thai or English) within same event
  if (matchedIdx === -1 && (targetCleanName || targetCleanEn)) {
    for (let i = 1; i < data.length; i++) {
      if (!rowMatchesEvent_(data[i][1])) continue;
      const rowNameTh = cleanThaiNameBackend(data[i][3]);
      const rowNameEn = cleanThaiNameBackend(data[i][4]);
      if ((targetCleanName && rowNameTh && targetCleanName === rowNameTh) ||
          (targetCleanEn && rowNameEn && targetCleanEn === rowNameEn)) {
        matchedIdx = i;
        break;
      }
    }
  }

  // Pass 3: Phone/Email fallback ONLY when no name was provided (never cross-matches two different named teachers!)
  if (matchedIdx === -1 && !targetCleanName && !targetCleanEn) {
    for (let i = 1; i < data.length; i++) {
      if (!rowMatchesEvent_(data[i][1])) continue;
      const rowPhone = cleanPhoneBackend(data[i][7]);
      const rowEmail = cleanEmailBackend(data[i][6]);
      if ((targetCleanPhone && targetCleanPhone.length >= 8 && rowPhone === targetCleanPhone) ||
          (targetCleanEmail && targetCleanEmail.length >= 4 && rowEmail === targetCleanEmail)) {
        matchedIdx = i;
        break;
      }
    }
  }

  if (matchedIdx !== -1) {
    targetRow = matchedIdx + 1;
    sheet.getRange(targetRow, 9).setValue(checkinStatus);
    sheet.getRange(targetRow, 10).setValue(checkinStatus === 'CHECKED_IN' ? (checkinTime || now) : '');
    if (phone && (!data[matchedIdx][7] || String(data[matchedIdx][7]).length < 5)) sheet.getRange(targetRow, 8).setValue(phone);
    if (schoolName && !data[matchedIdx][5]) sheet.getRange(targetRow, 6).setValue(schoolName);
    found = true;
  }

  // Fallback: If not found in existing rows (e.g. brand new attendee), append row directly!
  if (!found) {
    const finalRegId = targetRegId || ('REG-' + Date.now().toString().slice(-6) + '-' + Math.floor(100 + Math.random() * 900));
    const isWalkin = finalRegId.includes('WALKIN') || (payload.regType === 'WALK_IN' || payload.regType === 'WALKIN');
    const newRow = [
      finalRegId,
      eventId || 'EVT-20261116-5111',
      now,
      nameTh || '',
      nameEn || '',
      schoolName || '',
      email || '',
      phone || '',
      checkinStatus,
      checkinStatus === 'CHECKED_IN' ? (checkinTime || now) : '',
      isWalkin ? 'WALK_IN' : 'PRE_REGISTERED'
    ];
    sheet.appendRow(newRow);
    return { success: true, regId: finalRegId, appended: true, checkinStatus: checkinStatus, checkinTime: checkinTime || now };
  }

  return { success: true, regId: targetRegId || data[targetRow - 1][0], checkinStatus: checkinStatus, checkinTime: checkinTime || now };
}

function handleRegisterWalkin(payload) {
  const { eventId, nameTh, nameEn, schoolName, school, email, phone, checkinStatus, checkinTime } = payload || {};
  const ss = getSpreadsheet();
  ensureRequiredSheets(ss);
  const sheet = ss.getSheetByName('Onsite_Registrations');
  const now = new Date().toISOString();
  const timeStr = checkinTime || (new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' }) + ' น.');
  const regId = (payload && payload.regId) || ('REG-' + Date.now().toString().slice(-6) + '-' + Math.floor(100 + Math.random() * 900));

  const row = [
    regId,
    eventId || 'EVT-20261116-5111',
    now,
    nameTh || '',
    nameEn || '',
    schoolName || school || '',
    email || '',
    phone || '',
    checkinStatus || 'CHECKED_IN',
    (checkinStatus === 'PENDING' ? '' : timeStr),
    'WALK_IN'
  ];

  sheet.appendRow(row);
  return { success: true, regId: regId, checkinTime: timeStr, nameTh: nameTh, checkinStatus: checkinStatus || 'CHECKED_IN' };
}

function handleBatchImportRegistrations(payload) {
  const rawEventId = payload ? String(payload.eventId || '').trim() : '';
  if (!rawEventId) {
    throw new Error('กรุณาระบุรหัสโครงการ (eventId) ให้ถูกต้องก่อนนำเข้ารายชื่อ');
  }
  const eventId = rawEventId;
  const targetEidUpper = eventId.toUpperCase();
  const mode = String((payload && payload.mode) || 'REPLACE').trim().toUpperCase();
  const fileName = String((payload && payload.fileName) || 'รายการนำเข้า Excel').trim();
  const fileSize = String((payload && payload.fileSize) || '').trim();
  const uploadedBy = String((payload && payload.operatorName) || 'เจ้าหน้าที่').trim();
  const batchId = String((payload && payload.batchId) || ('BATCH-' + Date.now())).trim();

  if (payload && payload.clearOnly === true) {
    return handleClearEventRosterBatch({
      eventId: eventId,
      batchId: payload.batchId || '',
      operatorName: uploadedBy
    });
  }

  const participants = (payload && (payload.participants || payload.attendees)) || [];
  if (!Array.isArray(participants)) {
    throw new Error('รูปแบบข้อมูลรายชื่อไม่ถูกต้อง');
  }
  if (participants.length === 0) {
    return handleClearEventRosterBatch({ eventId: eventId, operatorName: uploadedBy });
  }

  const ss = getSpreadsheet();
  ensureRequiredSheets(ss);
  const sheet = ss.getSheetByName('Onsite_Registrations');
  const fileSheet = ss.getSheetByName('Event_Roster_Files');
  const now = new Date().toISOString();

  const existingValues = sheet.getDataRange().getValues();
  const colCount = Math.max(13, existingValues[0] ? existingValues[0].length : 13);
  const otherEventsRows = [];
  const keptThisEventRows = [];

  function padRow13_(row) {
    const copy = row.slice(0, colCount);
    while (copy.length < 13) copy.push('');
    return copy;
  }

  for (let i = 1; i < existingValues.length; i++) {
    const r = existingValues[i];
    const rowEid = String(r[1] || '').trim().toUpperCase();
    if (rowEid !== targetEidUpper) {
      otherEventsRows.push(padRow13_(r));
      continue;
    }
    const status = String(r[8] || '').trim().toUpperCase();
    const rType = String(r[10] || '').trim().toUpperCase();
    const isWalkin = rType.includes('WALK') || String(r[0] || '').toUpperCase().includes('WALKIN');
    const isCheckedIn = (status === 'CHECKED_IN');

    if (mode === 'APPEND') {
      keptThisEventRows.push(padRow13_(r));
    } else {
      // REPLACE mode: strictly replace ONLY PENDING PRE_REGISTERED rows of THIS event; keep CHECKED_IN and WALK_IN safe!
      if (isWalkin || isCheckedIn) {
        keptThisEventRows.push(padRow13_(r));
      }
    }
  }

  // Strict Name-Based Deduplication ONLY within THIS event
  // (Allows multiple teachers from the same school to share school email or coordinator phone!)
  function buildAttendeeNameKey_(nTh, nEn) {
    const cTh = cleanThaiNameBackend(nTh);
    if (cTh && cTh !== '-') return cTh;
    const cEn = cleanThaiNameBackend(nEn);
    return (cEn && cEn !== '-') ? cEn : '';
  }

  const existingNameKeys = {};
  for (let k = 0; k < keptThisEventRows.length; k++) {
    const kr = keptThisEventRows[k];
    const nk = buildAttendeeNameKey_(kr[3], kr[4]);
    if (nk) existingNameKeys[nk] = true;
  }

  const newRows = [];
  let skippedDuplicateCount = 0;
  const duplicateNames = [];
  const tsPrefix = Date.now().toString().slice(-6);

  for (let idx = 0; idx < participants.length; idx++) {
    const p = participants[idx] || {};
    const nameTh = String(p.nameTh || p.name || '').trim();
    const nameEn = String(p.nameEn || '').trim();
    if (!nameTh && !nameEn) continue;

    const schoolName = String(p.schoolName || p.school || '').trim();
    const email = String(p.email || '').trim();
    const phone = String(p.phone || '').trim();
    const nk = buildAttendeeNameKey_(nameTh, nameEn);

    if (nk && existingNameKeys[nk]) {
      skippedDuplicateCount++;
      duplicateNames.push(nameTh || nameEn);
      continue;
    }
    if (nk) existingNameKeys[nk] = true;

    const regId = String(p.regId || ('REG-' + tsPrefix + '-' + (idx + 1))).trim();
    const pType = String(p.regType || 'PRE_REGISTERED').toUpperCase().includes('WALK') ? 'WALK_IN' : 'PRE_REGISTERED';
    const pStatus = String(p.checkinStatus || 'PENDING').toUpperCase() === 'CHECKED_IN' ? 'CHECKED_IN' : 'PENDING';
    const pTime = pStatus === 'CHECKED_IN' ? String(p.checkinTime || '') : '';

    newRows.push([
      regId,
      eventId,
      now,
      nameTh || nameEn,
      nameEn,
      schoolName,
      email,
      phone,
      pStatus,
      pTime,
      pType,
      fileName,
      batchId
    ]);
  }

  // Write back cleanly with zero cross-event interference
  const finalRows = otherEventsRows.concat(keptThisEventRows, newRows);
  const lastRow = sheet.getLastRow();
  if (lastRow > 1) {
    sheet.getRange(2, 1, lastRow - 1, Math.max(13, sheet.getLastColumn())).clearContent();
  }
  if (finalRows.length > 0) {
    sheet.getRange(2, 1, finalRows.length, 13).setValues(finalRows);
  }

  // Update Event_Roster_Files ledger strictly for this eventId
  if (fileSheet) {
    if (mode === 'REPLACE' && fileSheet.getLastRow() > 1) {
      const fRows = fileSheet.getDataRange().getValues();
      for (let f = 1; f < fRows.length; f++) {
        if (String(fRows[f][1] || '').trim().toUpperCase() === targetEidUpper && String(fRows[f][8] || '').trim().toUpperCase() === 'ACTIVE') {
          fileSheet.getRange(f + 1, 9).setValue('REPLACED');
        }
      }
    }
    fileSheet.appendRow([
      batchId,
      eventId,
      fileName,
      fileSize,
      newRows.length,
      mode,
      uploadedBy,
      now,
      'ACTIVE'
    ]);
  }

  return {
    success: true,
    eventId: eventId,
    batchId: batchId,
    fileName: fileName,
    mode: mode,
    importedCount: newRows.length,
    skippedDuplicateCount: skippedDuplicateCount,
    duplicateNames: duplicateNames,
    totalEventCount: keptThisEventRows.length + newRows.length,
    uploadedFiles: getEventRosterFiles_(ss, eventId)
  };
}

function handleClearEventRosterBatch(payload) {
  const eventId = payload ? String(payload.eventId || '').trim() : '';
  if (!eventId) throw new Error('กรุณาระบุรหัสโครงการ (eventId)');
  const targetEidUpper = eventId.toUpperCase();
  const batchId = payload ? String(payload.batchId || '').trim() : '';
  const includeCheckedIn = !!(payload && payload.includeCheckedIn);

  const ss = getSpreadsheet();
  ensureRequiredSheets(ss);
  const sheet = ss.getSheetByName('Onsite_Registrations');
  const fileSheet = ss.getSheetByName('Event_Roster_Files');

  const existingValues = sheet.getDataRange().getValues();
  const keptRows = [];
  let removedCount = 0;
  let remainingThisEvent = 0;

  for (let i = 1; i < existingValues.length; i++) {
    const r = existingValues[i].slice(0, 13);
    while (r.length < 13) r.push('');
    const rowEid = String(r[1] || '').trim().toUpperCase();

    if (rowEid !== targetEidUpper) {
      keptRows.push(r);
      continue;
    }

    const rStatus = String(r[8] || '').trim().toUpperCase();
    const rType = String(r[10] || '').trim().toUpperCase();
    const rBatch = String(r[12] || '').trim();
    const isWalkin = rType.includes('WALK') || String(r[0] || '').toUpperCase().includes('WALKIN');

    let shouldRemove = false;
    if (batchId) {
      shouldRemove = (rBatch === batchId) && (includeCheckedIn || rStatus !== 'CHECKED_IN');
    } else {
      shouldRemove = !isWalkin && (includeCheckedIn || rStatus !== 'CHECKED_IN');
    }

    if (shouldRemove) {
      removedCount++;
    } else {
      keptRows.push(r);
      remainingThisEvent++;
    }
  }

  const lastRow = sheet.getLastRow();
  if (lastRow > 1) {
    sheet.getRange(2, 1, lastRow - 1, Math.max(13, sheet.getLastColumn())).clearContent();
  }
  if (keptRows.length > 0) {
    sheet.getRange(2, 1, keptRows.length, 13).setValues(keptRows);
  }

  if (fileSheet && fileSheet.getLastRow() > 1) {
    const fRows = fileSheet.getDataRange().getValues();
    for (let f = 1; f < fRows.length; f++) {
      const fEid = String(fRows[f][1] || '').trim().toUpperCase();
      const fBatch = String(fRows[f][0] || '').trim();
      const fStatus = String(fRows[f][8] || '').trim().toUpperCase();
      if (fEid === targetEidUpper && fStatus === 'ACTIVE' && (!batchId || fBatch === batchId)) {
        fileSheet.getRange(f + 1, 9).setValue('CANCELLED');
      }
    }
  }

  return {
    success: true,
    eventId: eventId,
    batchId: batchId || 'ALL_PRE',
    removedCount: removedCount,
    remainingCount: remainingThisEvent,
    uploadedFiles: getEventRosterFiles_(ss, eventId)
  };
}

function handleUpdateTeamBAttendees(payload) {
  const { eventId, actualTrainees, operatorName } = payload;
  const ss = getSpreadsheet();
  const sheet = ss.getSheetByName('Event_Requests');
  const data = sheet.getDataRange().getValues();
  const operator = operatorName || 'ทีม B (วิชาการ)';

  for (let i = 1; i < data.length; i++) {
    if (data[i][0] === eventId) {
      const upNum = Number(actualTrainees) || 0;
      sheet.getRange(i + 1, 37).setValue(upNum);
      sheet.getRange(i + 1, 36).setValue(upNum);
      sheet.getRange(i + 1, 23).setValue(operator);
      return { success: true, eventId: eventId, actualTrainees: actualTrainees };
    }
  }
  throw new Error('ไม่พบรหัสคำขอ: ' + eventId);
}

/**
 * ฟังก์ชันสำหรับกด "เรียกใช้" (Run) ในหน้า Google Apps Script 1 ครั้ง
 * เพื่ออนุมัติสิทธิ์ (Authorize Permissions) ให้กับ MailApp.sendEmail
 */
function testMailAuthorization() {
  const quota = MailApp.getRemainingDailyQuota();
  const myEmail = Session.getActiveUser().getEmail() || Session.getEffectiveUser().getEmail();
  if (myEmail) {
    MailApp.sendEmail({
      to: myEmail,
      subject: '[TWP] ทดสอบการอนุมัติสิทธิ์ส่งอีเมลวุฒิบัตร (Authorization Test)',
      body: 'ยินดีด้วยครับ! สิทธิ์ MailApp.sendEmail ได้รับการอนุมัติเรียบร้อยแล้ว\nโควตาส่งอีเมลวันนี้คงเหลือ: ' + quota + ' ฉบับ\nระบบ e-Certificate สามารถส่งอีเมลให้ผู้เข้าอบรมได้ทันทีแล้วครับ'
    });
  }
  Logger.log('MailApp Authorization SUCCESS! Remaining daily quota: ' + quota);
  return 'สิทธิ์การส่งอีเมลได้รับการอนุมัติเรียบร้อยแล้ว โควตาคงเหลือวันนี้: ' + quota + ' ฉบับ';
}

function authorizeMail() {
  return testMailAuthorization();
}


function handleCancelCheckin(payload) {
  const pl = Object.assign({}, payload || {}, {
    checkinStatus: 'PENDING',
    checkinTime: ''
  });
  return handleCheckinParticipant(pl);
}


// ============================================================================
// ANNUAL MASTER PLANS ENGINE (คุณอินทิรา บุนนาค อนุมัติหลักการ)
// ============================================================================

function handleGetAnnualPlans() {
  const ss = getSpreadsheet();
  ensureRequiredSheets(ss);
  const sheet = ss.getSheetByName('Annual_Plans');
  if (!sheet) return { plans: [] };

  const rows = sheet.getDataRange().getValues();
  const plans = [];

  for (let i = 1; i < rows.length; i++) {
    const r = rows[i];
    if (r[0]) {
      plans.push({
        planId: r[0],
        seqNo: Number(r[1]) || (i),
        title: r[2] || '',
        targetAudience: r[3] || '',
        principleBudget: Number(r[4]) || 0,
        targetSales: Number(r[5]) || 0,
        quarterOrDate: r[6] || '',
        approverName: r[7] || 'คุณอินทิรา บุนนาค',
        approverRole: r[8] || 'กรรมการผู้จัดการ',
        status: r[9] || 'APPROVED_PRINCIPLE',
        notes: r[10] || '',
        createdAt: r[11] || ''
      });
    }
  }

  // Sort by seqNo
  plans.sort((a, b) => a.seqNo - b.seqNo);
  return { plans: plans, total: plans.length };
}

function handleSaveAnnualPlans(payload) {
  const plans = payload ? (payload.plans || (payload.plan ? [payload.plan] : [])) : [];
  if (!Array.isArray(plans) || plans.length === 0) {
    throw new Error('ไม่พบข้อมูลโครงการอนุมัติหลักการสำหรับบันทึก');
  }

  const ss = getSpreadsheet();
  ensureRequiredSheets(ss);
  let sheet = ss.getSheetByName('Annual_Plans');
  if (!sheet) {
    sheet = ss.insertSheet('Annual_Plans');
    sheet.appendRow(['Plan_ID', 'Seq_No', 'Title', 'Target_Audience', 'Principle_Budget', 'Target_Sales', 'Quarter_Or_Date', 'Approver_Name', 'Approver_Role', 'Status', 'Notes', 'Created_At']);
  }

  // Re-write rows safely
  const existingHeaders = sheet.getRange(1, 1, 1, 12).getValues()[0];
  sheet.clearContents();
  sheet.appendRow(existingHeaders);

  const now = new Date().toISOString();
  const rows = plans.map(p => [
    p.planId || ('PLAN-2569-' + String(p.seqNo).padStart(2, '0')),
    p.seqNo || 1,
    p.title || '',
    p.targetAudience || '',
    Number(p.principleBudget) || 0,
    Number(p.targetSales) || 0,
    p.quarterOrDate || '',
    p.approverName || 'คุณอินทิรา บุนนาค',
    p.approverRole || 'กรรมการผู้จัดการ',
    p.status || 'APPROVED_PRINCIPLE',
    p.notes || '',
    p.createdAt || now
  ]);

  if (rows.length > 0) {
    sheet.getRange(2, 1, rows.length, 12).setValues(rows);
  }

  return { success: true, savedCount: rows.length };
}


function handleToggleSkipECert(payload) {
  const { eventId, skipECert, operatorName } = payload || {};
  if (!eventId) throw new Error('Missing eventId');
  const ss = getSpreadsheet();
  ensureRequiredSheets(ss);
  const sheet = ss.getSheetByName('Event_Requests');
  const data = sheet.getDataRange().getValues();
  const operator = operatorName || 'ทีม B (วิชาการ)';

  for (let i = 1; i < data.length; i++) {
    if (String(data[i][0]).trim() === String(eventId).trim()) {
      sheet.getRange(i + 1, 44).setValue(skipECert ? 'YES' : 'NO');
      sheet.getRange(i + 1, 23).setValue(operator);
      logSystemAction(eventId, 'TOGGLE_SKIP_ECERT', operator, { skipECert: !!skipECert });
      return { success: true, eventId: eventId, skipECert: !!skipECert };
    }
  }
  throw new Error('ไม่พบรหัสคำขอ: ' + eventId);
}

function handleDeleteEventRequest(payload, session) {
  const eventId = payload ? payload.eventId : '';
  if (!eventId) throw new Error('กรุณาระบุ eventId ที่ต้องการยกเลิก');

  const ss = getSpreadsheet();
  const sheet = ss.getSheetByName('Event_Requests');
  if (!sheet) return { success: true };

  const actor = (session && session.fullName) || (payload && payload.operatorName) || 'Staff';
  const role = String((session && session.teamRole) || '').toUpperCase();
  const rows = sheet.getDataRange().getValues();
  for (let i = 1; i < rows.length; i++) {
    if (String(rows[i][0]).trim() === String(eventId).trim()) {
      const curStatus = String(rows[i][2] || '').trim().toUpperCase();
      if (role !== 'ADMIN' && role !== 'EXEC' && curStatus !== 'WAITING_B' && curStatus !== 'REJECTED' && curStatus !== 'UNLOCKED_FOR_EDIT') {
        throw new Error('ERR_FORBIDDEN: ไม่สามารถยกเลิกโครงการที่เข้าสู่ขั้นตอนอนุมัติแล้ว (' + curStatus + ') กรุณาติดต่อ Admin');
      }
      // DATA-SOFT-DELETE: never physically deleteRow() business records — preserve full audit trail
      const rowIdx = i + 1;
      sheet.getRange(rowIdx, 3).setValue('CANCELLED_DELETED');
      sheet.getRange(rowIdx, 23).setValue(sanitizeSheetCell_(actor + ' [SOFT_DELETED]'));
      try {
        handleLogAuditTrail({
          eventId: eventId,
          operatorName: actor,
          actionType: 'SOFT_DELETE_EVENT_REQUEST',
          details: 'ยกเลิกคำขอแบบ Soft-Delete (เก็บประวัติในชีตครบถ้วน, สถานะเดิม: ' + curStatus + ')'
        });
      } catch (logErr) { Logger.log('[SoftDeleteLogSkip] ' + logErr); }
      return { success: true, softDeleted: true, deletedEventId: eventId };
    }
  }

  return { success: false, message: 'ไม่พบรหัสคำขอ: ' + eventId };
}

function handleDeleteAnnualPlan(payload) {
  const planId = payload ? payload.planId : '';
  if (!planId) throw new Error('กรุณาระบุ planId ที่ต้องการลบ');

  const ss = getSpreadsheet();
  ensureRequiredSheets(ss);
  const sheet = ss.getSheetByName('Annual_Plans');
  if (!sheet) return { success: true };

  const rows = sheet.getDataRange().getValues();
  for (let i = 1; i < rows.length; i++) {
    if (String(rows[i][0]).trim() === String(planId).trim()) {
      sheet.deleteRow(i + 1);
      return { success: true, deletedPlanId: planId };
    }
  }

  return { success: false, message: 'ไม่พบรหัสโครงการ: ' + planId };
}


/**
 * Update Course Topic in Event_Requests (Team B rename) without breaking status or approvals
 */
function handleUpdateCourseTopic(payload) {
  if (!payload || !payload.eventId) {
    throw new Error('ไม่พบข้อมูล eventId สำหรับการอัปเดตหัวข้ออบรม');
  }
  const eventId = String(payload.eventId).trim().toUpperCase();
  const newTopic = String(payload.courseTopic || '').trim();
  if (!newTopic) throw new Error('หัวข้อการอบรมต้องไม่เป็นค่าว่าง');

  const ss = getSpreadsheet();
  ensureRequiredSheets(ss);
  const sheet = ss.getSheetByName('Event_Requests');
  if (!sheet) throw new Error('ไม่พบชีต Event_Requests');

  const data = sheet.getDataRange().getValues();
  let foundRow = -1;
  for (let i = 1; i < data.length; i++) {
    if (String(data[i][0] || '').trim().toUpperCase() === eventId) {
      foundRow = i + 1; // 1-based row index
      break;
    }
  }
  if (foundRow === -1) throw new Error('ไม่พบรายการคำขอรหัส ' + eventId + ' ในชีต');

  // Column 5 is Course_Topic (Column E), Column 6 is Custom_Topic (Column F)
  sheet.getRange(foundRow, 5).setValue(newTopic);
  sheet.getRange(foundRow, 6).setValue(newTopic);
  sheet.getRange(foundRow, 23).setValue('ฝ่ายวิชาการ (ทีม B)'); // Last_Modified_By
  sheet.getRange(foundRow, 25).setValue(new Date().toISOString()); // Reviewed_By_B_At

  handleLogAuditTrail({
    eventId: eventId,
    operatorName: 'ฝ่ายวิชาการ (ทีม B)',
    actionType: 'UPDATE_COURSE_TOPIC',
    details: 'ปรับปรุงชื่อหัวข้ออบรมทางการสำหรับ E-Cer & ลงทะเบียน: ' + newTopic
  });

  return { eventId: eventId, courseTopic: newTopic, updated: true };
}


/**
 * Upload signature data:image/* to Google Drive ('TWP_Signatures_Vault') and return Direct View URL
 * Prevents Base64 cell bloat / 50,000-char Google Sheets cell errors (Guardrail Hard Lesson #2)
 */
function uploadSignatureToDrive_(sigData, prefix, labelName) {
  const raw = String(sigData || '').trim();
  if (!raw) return '';
  if (raw.indexOf('data:image/svg+xml') === 0) return '';
  if (raw.indexOf('data:image') !== 0) return raw;

  const m = raw.match(/^data:(image\/(?:png|jpeg|jpg|webp));base64,(.+)$/i);
  if (!m) return raw;

  const mimeType = m[1].toLowerCase() === 'image/jpg' ? 'image/jpeg' : m[1].toLowerCase();
  const base64Body = m[2];
  validateUploadPayload_(mimeType, (labelName || prefix || 'signature') + '.png', Math.ceil(base64Body.length * 0.75));
  const ext = mimeType === 'image/png' ? 'png' : (mimeType === 'image/webp' ? 'webp' : 'jpg');

  const folderName = 'TWP_Signatures_Vault';
  let folder;
  const folders = DriveApp.getFoldersByName(folderName);
  if (folders.hasNext()) {
    folder = folders.next();
  } else {
    folder = DriveApp.createFolder(folderName);
    try { folder.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); } catch (e) {}
  }

  const decoded = Utilities.base64Decode(base64Body);
  const safeName = String(labelName || 'sig').replace(/[^a-zA-Z0-9_\u0E00-\u0E7F]/g, '_').slice(0, 60);
  const fileName = 'SIG_' + String(prefix || 'SPEAKER').toUpperCase() + '_' + safeName + '_' + Date.now() + '.' + ext;
  const blob = Utilities.newBlob(decoded, mimeType, fileName);
  const file = folder.createFile(blob);
  try { file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); } catch (e) {}
  return 'https://lh3.googleusercontent.com/d/' + file.getId();
}

/**
 * Save Speaker and Executive Digital Signatures permanently in Event_Requests (v1.22.91)
 * Supports BOTH full Signature Studio payload ({ speakerSignature, speakerName, speakerRole,
 * approverSignature, approvedBy, approverRole, speakers }) AND single-signatory payload
 * ({ signatoryType, signatureData, signatoryName, signatoryRole, speakerIndex }).
 */
function handleSaveEventSignatures(payload) {
  if (!payload || !payload.eventId) {
    throw new Error('ไม่พบข้อมูล eventId สำหรับการบันทึกลายเซ็น');
  }
  const eventId = String(payload.eventId).trim().toUpperCase();
  const ss = getSpreadsheet();
  ensureRequiredSheets(ss);
  const sheet = ss.getSheetByName('Event_Requests');
  if (!sheet) throw new Error('ไม่พบชีต Event_Requests');

  const data = sheet.getDataRange().getValues();
  let foundRow = -1;
  for (let i = 1; i < data.length; i++) {
    if (String(data[i][0] || '').trim().toUpperCase() === eventId) {
      foundRow = i + 1;
      break;
    }
  }
  if (foundRow === -1) throw new Error('ไม่พบรายการคำขอรหัส ' + eventId + ' ในชีต');

  const now = new Date().toISOString();
  const existingRow = data[foundRow - 1];
  let speakers = [];
  try {
    if (existingRow[41]) speakers = JSON.parse(existingRow[41]);
  } catch (e) {
    speakers = [];
  }
  if (!Array.isArray(speakers)) speakers = [];

  const isStudioBatchPayload = (
    payload.speakerSignature !== undefined ||
    payload.speakerName !== undefined ||
    payload.approverSignature !== undefined ||
    payload.approvedBy !== undefined ||
    Array.isArray(payload.speakers)
  );

  let persistedSpeakerSig = String(existingRow[40] || '').trim();
  let persistedApproverSig = String(existingRow[44] || '').trim();
  let finalSpeakerName = String(existingRow[16] || '').trim();
  let finalSpeakerRole = String(existingRow[11] || '').trim();
  let finalApprovedBy = String(existingRow[21] || '').trim();

  if (isStudioBatchPayload) {
    const spkIdx = Number(payload.speakerIndex) || 0;
    if (payload.speakerName !== undefined) {
      finalSpeakerName = String(payload.speakerName || '').trim();
    }
    if (payload.speakerRole !== undefined) {
      finalSpeakerRole = String(payload.speakerRole || '').trim();
    }

    if (Array.isArray(payload.speakers) && payload.speakers.length > 0) {
      speakers = payload.speakers.map(function (sp, idx) {
        const rawSig = String((sp && sp.signature) || '').trim();
        const uploaded = rawSig ? uploadSignatureToDrive_(rawSig, 'SPEAKER', eventId + '_' + idx + '_' + ((sp && sp.name) || 'spk')) : '';
        return {
          name: String((sp && sp.name) || '').trim(),
          role: String((sp && sp.role) || 'วิทยากรประจำหลักสูตร').trim(),
          dept: String((sp && sp.dept) || 'ฝ่ายพัฒนาวิชาการและนวัตกรรมการเรียนรู้').trim(),
          signature: uploaded
        };
      });
      persistedSpeakerSig = (speakers[0] && speakers[0].signature) ? speakers[0].signature : (payload.clearSpeakerSignature ? '' : persistedSpeakerSig);
      const joinedNames = speakers.map(function (s) { return s.name; }).filter(Boolean).join(', ');
      if (joinedNames) finalSpeakerName = joinedNames;
    } else if (payload.speakerSignature !== undefined || payload.speakerName !== undefined || payload.speakerRole !== undefined) {
      const rawSpkSig = String(payload.speakerSignature || '').trim();
      if (payload.clearSpeakerSignature === true) {
        persistedSpeakerSig = '';
      } else if (rawSpkSig) {
        persistedSpeakerSig = uploadSignatureToDrive_(rawSpkSig, 'SPEAKER', eventId + '_' + (finalSpeakerName || 'speaker'));
      }
      if (speakers.length === 0) {
        speakers = [{
          name: finalSpeakerName,
          role: finalSpeakerRole || 'วิทยากรประจำหลักสูตร',
          dept: 'ฝ่ายพัฒนาวิชาการและนวัตกรรมการเรียนรู้',
          signature: persistedSpeakerSig
        }];
      } else {
        if (!speakers[spkIdx]) {
          speakers[spkIdx] = {
            name: finalSpeakerName,
            role: finalSpeakerRole || 'วิทยากรประจำหลักสูตร',
            dept: 'ฝ่ายพัฒนาวิชาการและนวัตกรรมการเรียนรู้',
            signature: ''
          };
        }
        if (finalSpeakerName && spkIdx === 0) speakers[spkIdx].name = finalSpeakerName;
        if (finalSpeakerRole) speakers[spkIdx].role = finalSpeakerRole;
        if (payload.clearSpeakerSignature === true) {
          speakers[spkIdx].signature = '';
        } else if (rawSpkSig) {
          speakers[spkIdx].signature = persistedSpeakerSig;
        }
      }
    }

    if (finalSpeakerName) {
      sheet.getRange(foundRow, 17).setValue(finalSpeakerName);
    }
    sheet.getRange(foundRow, 41).setValue(persistedSpeakerSig);
    sheet.getRange(foundRow, 42).setValue(JSON.stringify(speakers));

    if (payload.approvedBy !== undefined && String(payload.approvedBy || '').trim()) {
      finalApprovedBy = String(payload.approvedBy).trim();
      sheet.getRange(foundRow, 22).setValue(finalApprovedBy);
    }
    if (payload.clearApproverSignature === true) {
      persistedApproverSig = '';
      sheet.getRange(foundRow, 45).setValue('');
    } else if (payload.approverSignature !== undefined) {
      const rawExecSig = String(payload.approverSignature || '').trim();
      if (rawExecSig) {
        persistedApproverSig = uploadSignatureToDrive_(rawExecSig, 'EXECUTIVE', eventId + '_' + (finalApprovedBy || 'exec'));
        sheet.getRange(foundRow, 45).setValue(persistedApproverSig);
      }
    }

    sheet.getRange(foundRow, 23).setValue(payload.operatorName || 'ฝ่ายวิชาการ (ทีม B)');
    sheet.getRange(foundRow, 47).setValue(now);

    handleLogAuditTrail({
      eventId: eventId,
      operatorName: payload.operatorName || 'ฝ่ายวิชาการ (ทีม B)',
      actionType: 'SAVE_EVENT_SIGNATURES',
      details: 'บันทึกลายมือชื่อดิจิทัลประจำโครงการ (วิทยากร: ' + (finalSpeakerName || '-') + ', ผู้บริหาร: ' + (finalApprovedBy || '-') + ')'
    });
  } else {
    const signatoryType = payload.signatoryType || 'SPEAKER';
    const rawSig = String(payload.signatureData || '').trim();
    const sigName = String(payload.signatoryName || '').trim();
    const sigRole = String(payload.signatoryRole || '').trim();
    const speakerIndex = Number(payload.speakerIndex) || 0;
    const uploadedSig = rawSig ? uploadSignatureToDrive_(rawSig, signatoryType, eventId + '_' + (sigName || signatoryType)) : '';

    if (signatoryType === 'EXECUTIVE') {
      if (uploadedSig || payload.clearApproverSignature === true) {
        persistedApproverSig = payload.clearApproverSignature === true ? '' : uploadedSig;
        sheet.getRange(foundRow, 45).setValue(persistedApproverSig);
      }
      if (sigName) {
        finalApprovedBy = sigName;
        sheet.getRange(foundRow, 22).setValue(sigName);
      }
      sheet.getRange(foundRow, 26).setValue(now);
      sheet.getRange(foundRow, 23).setValue('ผู้บริหาร / กรรมการผู้จัดการ');
      sheet.getRange(foundRow, 47).setValue(now);

      handleLogAuditTrail({
        eventId: eventId,
        operatorName: sigName || 'กรรมการผู้จัดการ',
        actionType: 'SAVE_EXEC_SIGNATURE',
        details: 'บันทึกลายมือชื่อดิจิทัลของผู้บริหาร (' + (sigName || '-') + ') สำหรับ E-Cer'
      });
    } else {
      if (speakerIndex === 0 && (uploadedSig || payload.clearSpeakerSignature === true)) {
        persistedSpeakerSig = payload.clearSpeakerSignature === true ? '' : uploadedSig;
        sheet.getRange(foundRow, 41).setValue(persistedSpeakerSig);
      }
      if (speakers.length === 0) {
        speakers = [{
          name: sigName || finalSpeakerName,
          role: sigRole || 'วิทยากรประจำหลักสูตร',
          dept: 'ฝ่ายพัฒนาวิชาการและนวัตกรรมการเรียนรู้',
          signature: uploadedSig
        }];
      } else if (speakers[speakerIndex]) {
        if (uploadedSig || payload.clearSpeakerSignature === true) {
          speakers[speakerIndex].signature = payload.clearSpeakerSignature === true ? '' : uploadedSig;
        }
        if (sigName) speakers[speakerIndex].name = sigName;
        if (sigRole) speakers[speakerIndex].role = sigRole;
      } else {
        speakers.push({
          name: sigName,
          role: sigRole || 'วิทยากรร่วม',
          dept: 'ฝ่ายพัฒนาวิชาการและนวัตกรรมการเรียนรู้',
          signature: uploadedSig
        });
      }
      if (sigName && speakerIndex === 0) {
        finalSpeakerName = sigName;
        sheet.getRange(foundRow, 17).setValue(sigName);
      }
      sheet.getRange(foundRow, 42).setValue(JSON.stringify(speakers));
      sheet.getRange(foundRow, 23).setValue('ฝ่ายวิชาการ (ทีม B)');
      sheet.getRange(foundRow, 47).setValue(now);

      handleLogAuditTrail({
        eventId: eventId,
        operatorName: 'ฝ่ายวิชาการ (ทีม B)',
        actionType: 'SAVE_SPEAKER_SIGNATURE',
        details: 'บันทึกลายมือชื่อดิจิทัลของ ' + (sigRole || 'วิทยากร') + ' (' + (sigName || '') + ') สำหรับ E-Cer'
      });
    }
  }

  return {
    success: true,
    eventId: eventId,
    speakerName: finalSpeakerName,
    speakerRole: finalSpeakerRole,
    speakerSignature: persistedSpeakerSig,
    approvedBy: finalApprovedBy,
    approverSignature: persistedApproverSig,
    speakers: speakers,
    updatedAt: now,
    updated: true
  };
}


/**
 * Retrieve Master Signatures from Signatures_Vault (supports filtered lookup & full list)
 */
function handleGetSignaturesVault(payload) {
  const ss = getSpreadsheet();
  ensureRequiredSheets(ss);
  const sheet = ss.getSheetByName('Signatures_Vault');
  if (!sheet) return (payload && (payload.personName || payload.name)) ? { found: false, signatureData: '', items: [] } : [];

  const rows = sheet.getDataRange().getValues();
  const vault = [];
  for (let i = 1; i < rows.length; i++) {
    const r = rows[i];
    if (!r[1]) continue;
    const driveId = String(r[5] || '').trim();
    const rawSig = String(r[4] || '').trim();
    const resolvedSig = (driveId && (!rawSig || rawSig.indexOf('data:image') === 0))
      ? ('https://lh3.googleusercontent.com/d/' + driveId)
      : (rawSig || (driveId ? ('https://lh3.googleusercontent.com/d/' + driveId) : ''));
    vault.push({
      id: r[0],
      name: String(r[1] || '').trim(),
      role: String(r[2] || '').trim(),
      type: String(r[3] || '').trim(),
      signatureData: resolvedSig,
      driveFileId: driveId,
      driveFileUrl: r[6] || '',
      updatedAt: r[7] || '',
      updatedBy: r[8] || ''
    });
  }

  const queryName = String((payload && (payload.personName || payload.name)) || '').trim();
  const queryType = String((payload && (payload.type || payload.signatoryType)) || '').trim().toUpperCase();
  if (queryName) {
    const match = vault.find(function (item) {
      const sameName = item.name === queryName;
      const sameType = !queryType || item.type.toUpperCase() === queryType;
      return sameName && sameType;
    }) || vault.find(function (item) { return item.name === queryName; });
    return {
      found: Boolean(match && match.signatureData),
      signatureData: match ? match.signatureData : '',
      item: match || null,
      items: vault
    };
  }
  return vault;
}

/**
 * Save Master Signature to Signatures_Vault and upload transparent PNG to Google Drive
 * Accepts both { name, role, signatoryType } and { personName, personRole, type }
 */
function handleSaveSignatureToVault(payload) {
  const rawName = String((payload && (payload.name || payload.personName)) || '').trim();
  if (!payload || !rawName) {
    throw new Error('ไม่พบข้อมูลชื่อผู้ลงนามสำหรับบันทึกเข้าคลัง');
  }

  const name = rawName;
  const role = String(payload.role || payload.personRole || '').trim();
  const signatoryType = String(payload.signatoryType || payload.type || (role.includes('ผู้จัดการ') ? 'EXECUTIVE' : 'SPEAKER')).trim().toUpperCase();
  const signatureData = String(payload.signatureData || '').trim();
  const operatorName = payload.operatorName || 'ทีมวิชาการ B';

  let driveFileId = '';
  let driveFileUrl = '';
  let storedSignatureUrl = signatureData;

  if (signatureData.indexOf('data:image') === 0) {
    const directUrl = uploadSignatureToDrive_(signatureData, signatoryType, name);
    if (directUrl && directUrl.indexOf('https://lh3.googleusercontent.com/d/') === 0) {
      driveFileId = directUrl.replace('https://lh3.googleusercontent.com/d/', '');
      driveFileUrl = 'https://drive.google.com/file/d/' + driveFileId + '/view';
      storedSignatureUrl = directUrl;
    }
  }

  const ss = getSpreadsheet();
  ensureRequiredSheets(ss);
  const sheet = ss.getSheetByName('Signatures_Vault');
  const data = sheet.getDataRange().getValues();
  let foundRow = -1;

  for (let i = 1; i < data.length; i++) {
    if (String(data[i][1]).trim() === name && String(data[i][3]).trim().toUpperCase() === signatoryType) {
      foundRow = i + 1;
      break;
    }
  }

  const now = new Date().toISOString();
  const sigId = 'SIG-VAULT-' + Date.now().toString().slice(-6);

  if (foundRow > -1) {
    sheet.getRange(foundRow, 3).setValue(role);
    if (storedSignatureUrl) sheet.getRange(foundRow, 5).setValue(storedSignatureUrl);
    if (driveFileId) sheet.getRange(foundRow, 6).setValue(driveFileId);
    if (driveFileUrl) sheet.getRange(foundRow, 7).setValue(driveFileUrl);
    sheet.getRange(foundRow, 8).setValue(now);
    sheet.getRange(foundRow, 9).setValue(operatorName);
  } else {
    sheet.appendRow([
      sigId,
      name,
      role,
      signatoryType,
      storedSignatureUrl,
      driveFileId,
      driveFileUrl,
      now,
      operatorName
    ]);
  }

  handleLogAuditTrail({
    eventId: payload.eventId || 'GLOBAL',
    operatorName: operatorName,
    actionType: 'SAVE_SIGNATURE_VAULT',
    details: 'บันทึกลายมือชื่อลงคลังกลางและ Google Drive: ' + name + ' (' + role + ')'
  });

  return {
    success: true,
    name: name,
    role: role,
    signatoryType: signatoryType,
    signatureData: storedSignatureUrl,
    driveFileId: driveFileId,
    driveFileUrl: driveFileUrl,
    updatedAt: now
  };
}


function cleanThaiNameConsolidate(name) {
  if (!name) return '';
  return String(name)
    .replace(/^(นาย|นางสาว|นาง|ดร\.|อาจารย์|อ\.|ผศ\.|รศ\.|ศ\.|ว่าที่\s*ร\.ต\.|ครู)\s*/i, '')
    .replace(/\s+/g, '')
    .trim()
    .toLowerCase();
}

function cleanPhoneConsolidate(ph) {
  if (!ph) return '';
  let d = String(ph).replace(/\D/g, '');
  if (d.length === 9 && !d.startsWith('0')) d = '0' + d;
  return d;
}

function consolidateOnsite5111(ss) {
  if (!ss) ss = getSpreadsheet();
  ensureRequiredSheets(ss);
  const sheet = ss.getSheetByName('Onsite_Registrations');
  if (!sheet) return { success: false, message: 'Sheet not found' };

  const data = sheet.getDataRange().getValues();
  if (data.length <= 1) return { success: true, count: 0 };

  const header = data[0];
  const otherRows = [];
  const checkedMap = new Map();
  const walkinRows = [];

  for (let i = 1; i < data.length; i++) {
    const row = data[i];
    const eid = String(row[1] || '').trim().toUpperCase();
    const is5111 = (eid === 'EVT-20261116-5111' || eid.includes('5111') || eid === 'GENERAL' || !eid);

    if (!is5111) {
      otherRows.push(row);
      continue;
    }

    const regId = String(row[0] || '').trim();
    const nameTh = String(row[3] || '').trim();
    const phone = String(row[7] || '').trim();
    const email = String(row[6] || '').trim();
    const status = String(row[8] || '').trim().toUpperCase();
    const time = String(row[9] || '').trim();
    const regType = String(row[10] || '').trim().toUpperCase();
    const isW = regType.includes('WALK') || regId.includes('WALKIN');

    if (status === 'CHECKED_IN' || status === 'CHECKEDIN' || status === 'CHECKIN') {
      const t = time || (new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' }) + ' น.');
      if (regId) checkedMap.set(regId, t);
      if (nameTh) checkedMap.set(cleanThaiNameConsolidate(nameTh), t);
      if (phone) checkedMap.set(cleanPhoneConsolidate(phone), t);
      if (email) checkedMap.set(email.toLowerCase().trim(), t);
    }

    if (isW) {
      const cName = cleanThaiNameConsolidate(nameTh);
      const cPhone = cleanPhoneConsolidate(phone);
      const exists = walkinRows.some(w => 
        (regId && w[0] === regId) ||
        (cName && cleanThaiNameConsolidate(w[3]) === cName) ||
        (cPhone && cleanPhoneConsolidate(w[7]) === cPhone)
      );
      if (!exists && (nameTh || phone || regId)) {
        walkinRows.push([
          regId || ('REG-WALKIN-' + (cPhone || Date.now().toString().slice(-6))),
          'EVT-20261116-5111',
          row[2] || new Date().toISOString(),
          nameTh || '',
          row[4] || '',
          row[5] || '',
          email || '',
          phone || '',
          'CHECKED_IN',
          time || (new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' }) + ' น.'),
          'WALK_IN'
        ]);
      }
    }
  }

  // Canonical 51 roster
  const clean51 = TWP_OFFICIAL_ROSTER_5111.map(off => {
    const kName = cleanThaiNameConsolidate(off.nameTh);
    const kPhone = cleanPhoneConsolidate(off.phone);
    const kEmail = String(off.email || '').toLowerCase().trim();
    const kRegId = String(off.regId || '').trim();

    let isChecked = false;
    let timeStr = '';

    if (kRegId && checkedMap.has(kRegId)) { isChecked = true; timeStr = checkedMap.get(kRegId); }
    else if (kName && checkedMap.has(kName)) { isChecked = true; timeStr = checkedMap.get(kName); }
    else if (kPhone && checkedMap.has(kPhone)) { isChecked = true; timeStr = checkedMap.get(kPhone); }
    else if (kEmail && checkedMap.has(kEmail)) { isChecked = true; timeStr = checkedMap.get(kEmail); }

    return [
      off.regId,
      'EVT-20261116-5111',
      off.createdAt || new Date().toISOString(),
      off.nameTh || '',
      off.nameEn || '',
      off.school || off.schoolName || '',
      off.email || '',
      off.phone || '',
      isChecked ? 'CHECKED_IN' : 'PENDING',
      isChecked ? (timeStr || '') : '',
      'PRE_REGISTERED'
    ];
  });

  const finalRows = [header, ...otherRows, ...clean51, ...walkinRows];

  sheet.clearContents();
  sheet.getRange(1, 1, finalRows.length, finalRows[0].length).setValues(finalRows);
  sheet.getRange(1, 1, 1, header.length).setBackground('#1e3a8a').setFontColor('#ffffff').setFontWeight('bold');

  const totalChecked = clean51.filter(r => r[8] === 'CHECKED_IN').length + walkinRows.filter(r => r[8] === 'CHECKED_IN').length;
  try {
    const reqSheet = ss.getSheetByName('Event_Requests');
    if (reqSheet) {
      const rData = reqSheet.getDataRange().getValues();
      for (let j = 1; j < rData.length; j++) {
        if (String(rData[j][0] || '').includes('5111')) {
          reqSheet.getRange(j + 1, 37).setValue(totalChecked);
          break;
        }
      }
    }
  } catch(e) {}

  return {
    success: true,
    totalRows: finalRows.length - 1,
    event5111Count: clean51.length + walkinRows.length,
    checkedInCount: totalChecked,
    walkinsCount: walkinRows.length,
    pendingCount: (clean51.length + walkinRows.length) - totalChecked
  };
}



// =============================================================================
// V1.22.57: TEAM DIRECTORY CLOUD SYNCHRONIZATION ENGINE
// =============================================================================

function handleGetTeamMembers() {
  const ss = getSpreadsheet();
  ensureRequiredSheets(ss);
  const sheet = ss.getSheetByName('Team_Directory');
  if (!sheet || sheet.getLastRow() <= 1) return { teamMembers: [] };

  const values = sheet.getDataRange().getValues();
  const list = [];
  for (let r = 1; r < values.length; r++) {
    const row = values[r];
    const id = String(row[0] || '').trim();
    const name = String(row[1] || '').trim();
    const team = String(row[2] || '').trim();
    const pos = String(row[3] || '').trim();
    const comp = String(row[4] || '').trim();
    const active = String(row[7] || '').trim().toUpperCase();

    if (id && name && active !== 'FALSE' && active !== 'NO') {
      list.push({ id: id, name: name, team: team, position: pos, company: comp });
    }
  }
  return { teamMembers: list };
}

function handleSaveTeamMembers(payload) {
  const members = (payload && payload.members) || [];
  const operatorName = (payload && payload.operatorName) || 'Admin';
  if (!Array.isArray(members)) throw new Error('ข้อมูลรายชื่อทีมไม่ถูกต้อง');

  const ss = getSpreadsheet();
  ensureRequiredSheets(ss);
  const sheet = ss.getSheetByName('Team_Directory');
  if (!sheet) throw new Error('ไม่พบชีต Team_Directory');

  // Clear existing data rows (keep header)
  const lastRow = sheet.getLastRow();
  if (lastRow > 1) {
    sheet.getRange(2, 1, lastRow - 1, sheet.getLastColumn()).clearContent();
  }

  const now = new Date().toISOString();
  const rows = members.map(function(m) {
    return [
      m.id || ('MEM-' + Date.now().toString(36).toUpperCase()),
      m.name || '',
      m.team || 'ทีม A (ฝ่ายขาย)',
      m.position || '',
      m.company || 'บริษัท ไทยวัฒนาพานิช จำกัด',
      now,
      operatorName,
      'TRUE'
    ];
  });

  if (rows.length > 0) {
    sheet.getRange(2, 1, rows.length, 8).setValues(rows);
  }

  return {
    success: true,
    message: 'บันทึกรายชื่อทีมงานสู่ Google Sheets สำเร็จ (' + rows.length + ' ท่าน)',
    count: rows.length
  };
}

function handleAddOrUpdateTeamMember(payload) {
  const member = payload && payload.member;
  const operatorName = (payload && payload.operatorName) || 'Admin';
  if (!member || !member.name) throw new Error('กรุณาระบุชื่อ-นามสกุลของสมาชิกทีม');

  const ss = getSpreadsheet();
  ensureRequiredSheets(ss);
  const sheet = ss.getSheetByName('Team_Directory');
  if (!sheet) throw new Error('ไม่พบชีต Team_Directory');

  const values = sheet.getDataRange().getValues();
  const id = member.id || ('MEM-' + Date.now().toString(36).toUpperCase());
  const now = new Date().toISOString();
  let foundRow = -1;

  for (let r = 1; r < values.length; r++) {
    if (String(values[r][0] || '').trim() === id) {
      foundRow = r + 1;
      break;
    }
  }

  const rowData = [
    id,
    member.name,
    member.team || 'ทีม A (ฝ่ายขาย)',
    member.position || '',
    member.company || 'บริษัท ไทยวัฒนาพานิช จำกัด',
    now,
    operatorName,
    'TRUE'
  ];

  if (foundRow > 0) {
    sheet.getRange(foundRow, 1, 1, 8).setValues([rowData]);
  } else {
    sheet.appendRow(rowData);
  }

  return {
    success: true,
    message: 'บันทึกสมาชิกทีมลง Google Sheets เรียบร้อยแล้ว',
    member: { id: id, name: member.name, team: member.team, position: member.position, company: member.company }
  };
}

function handleDeleteTeamMember(payload) {
  const memberId = payload && payload.memberId;
  if (!memberId) throw new Error('กรุณาระบุ Member ID ที่ต้องการลบ');

  const ss = getSpreadsheet();
  ensureRequiredSheets(ss);
  const sheet = ss.getSheetByName('Team_Directory');
  if (!sheet) throw new Error('ไม่พบชีต Team_Directory');

  const values = sheet.getDataRange().getValues();
  let deleted = false;
  for (let r = values.length - 1; r >= 1; r--) {
    if (String(values[r][0] || '').trim() === String(memberId).trim()) {
      sheet.deleteRow(r + 1);
      deleted = true;
      break;
    }
  }

  return {
    success: true,
    message: deleted ? 'ลบรายชื่อออกจาก Google Sheets เรียบร้อยแล้ว' : 'ไม่พบรายชื่อใน Google Sheets',
    deleted: deleted
  };
}

function handlePurgeDemoTeamMembers(payload) {
  const ss = getSpreadsheet();
  ensureRequiredSheets(ss);
  const sheet = ss.getSheetByName('Team_Directory');
  if (!sheet) throw new Error('ไม่พบชีต Team_Directory');

  const values = sheet.getDataRange().getValues();
  let purgedCount = 0;
  for (let r = values.length - 1; r >= 1; r--) {
    const id = String(values[r][0] || '').trim();
    if (id.startsWith('MEM-00') || id.startsWith('MEM-01')) {
      sheet.deleteRow(r + 1);
      purgedCount++;
    }
  }

  return {
    success: true,
    message: 'ลบรายชื่อตัวอย่างออกจาก Google Sheets สำเร็จ (' + purgedCount + ' รายการ)',
    purgedCount: purgedCount
  };
}


// ============================================================================
// FY2569 TU TARGET PROJECTS, LEDGER SYNC & SAFE MIGRATION ENGINE (v1.22.75)
// ============================================================================

function normalizeSchoolKeyGas_(rawName) {
  if (!rawName) return '';
  return String(rawName)
    .replace(/^(โรงเรียน|รร\.?|วิทยาลัย|สถาบัน|มหาวิทยาลัย|สพม\.?|สพป\.?)\s*/gi, '')
    .replace(/[()""''\-–—.,]/g, '')
    .replace(/\s+/g, '')
    .trim()
    .toLowerCase();
}

function formatDateCellGas_(val) {
  if (!val) return '';
  if (Object.prototype.toString.call(val) === '[object Date]' && !isNaN(val.getTime())) {
    return Utilities.formatDate(val, 'GMT+7', 'yyyy-MM-dd');
  }
  return String(val).trim();
}

function handleGetFy2569TuData() {
  const ss = getSpreadsheet();
  ensureRequiredSheets(ss);

  const projects = [];
  const pSheet = ss.getSheetByName('FY2569_TU_Projects');
  if (pSheet && pSheet.getLastRow() > 1) {
    const rows = pSheet.getDataRange().getValues();
    for (let r = 1; r < rows.length; r++) {
      const row = rows[r];
      const id = String(row[0] || '').trim();
      const schoolName = String(row[2] || '').trim();
      if (!id || !schoolName) continue;
      projects.push({
        id: id,
        schoolCode: String(row[1] || 'SCH-CUSTOM').trim(),
        schoolName: schoolName,
        province: String(row[3] || '').trim(),
        salesRep: String(row[4] || '').trim(),
        topic: String(row[5] || '').trim(),
        eventDate: formatDateCellGas_(row[6]),
        budget: Number(row[7]) || 0,
        targetSales: Number(row[8]) || 0,
        remarks: String(row[9] || '').trim(),
        sourceEventId: String(row[10] || '').trim(),
        createdAt: row[11] ? String(row[11]) : new Date().toISOString(),
        updatedAt: row[12] ? String(row[12]) : new Date().toISOString()
      });
    }
  }

  const ledger = [];
  const lSheet = ss.getSheetByName('FY2569_TU_Ledger');
  if (lSheet && lSheet.getLastRow() > 1) {
    const lRows = lSheet.getDataRange().getValues();
    for (let r = 1; r < lRows.length; r++) {
      const row = lRows[r];
      const projectId = String(row[0] || '').trim();
      if (!projectId) continue;
      ledger.push({
        projectId: projectId,
        tuInvoiceNo: String(row[1] || '').trim(),
        tuInvoiceDate: formatDateCellGas_(row[2]),
        tuActualSales: Number(row[3]) || 0,
        tuStatus: String(row[4] || 'PENDING').trim(),
        tuItems: String(row[5] || '').trim(),
        updatedAt: row[6] ? String(row[6]) : new Date().toISOString()
      });
    }
  }

  return {
    projects: projects,
    ledger: ledger,
    counts: { projects: projects.length, ledger: ledger.length }
  };
}

function handleSaveFy2569TuData(payload) {
  const ss = getSpreadsheet();
  ensureRequiredSheets(ss);
  const now = new Date().toISOString();

  const projects = (payload && Array.isArray(payload.projects)) ? payload.projects : null;
  const ledger = (payload && Array.isArray(payload.ledger)) ? payload.ledger : null;

  let savedProjects = 0;
  if (projects !== null) {
    const pSheet = ss.getSheetByName('FY2569_TU_Projects');
    const lastRow = pSheet.getLastRow();
    if (lastRow > 1) {
      pSheet.getRange(2, 1, lastRow - 1, pSheet.getLastColumn()).clearContent();
    }
    const rowsToWrite = [];
    for (let i = 0; i < projects.length; i++) {
      const p = projects[i];
      if (!p || !p.id || !p.schoolName) continue;
      rowsToWrite.push([
        String(p.id).trim(),
        String(p.schoolCode || 'SCH-CUSTOM').trim(),
        String(p.schoolName).trim(),
        String(p.province || '').trim(),
        String(p.salesRep || '').trim(),
        String(p.topic || '').trim(),
        String(p.eventDate || '').trim(),
        Number(p.budget) || 0,
        Number(p.targetSales) || 0,
        String(p.remarks || '').trim(),
        String(p.sourceEventId || '').trim(),
        String(p.createdAt || now),
        now
      ]);
    }
    if (rowsToWrite.length > 0) {
      pSheet.getRange(2, 1, rowsToWrite.length, 13).setValues(rowsToWrite);
    }
    savedProjects = rowsToWrite.length;
  }

  let savedLedger = 0;
  if (ledger !== null) {
    const lSheet = ss.getSheetByName('FY2569_TU_Ledger');
    const lastRow = lSheet.getLastRow();
    if (lastRow > 1) {
      lSheet.getRange(2, 1, lastRow - 1, lSheet.getLastColumn()).clearContent();
    }
    const lRowsToWrite = [];
    for (let i = 0; i < ledger.length; i++) {
      const l = ledger[i];
      if (!l || !l.projectId) continue;
      lRowsToWrite.push([
        String(l.projectId).trim(),
        String(l.tuInvoiceNo || '').trim(),
        String(l.tuInvoiceDate || '').trim(),
        Number(l.tuActualSales) || 0,
        String(l.tuStatus || 'PENDING').trim(),
        String(l.tuItems || '').trim(),
        now
      ]);
    }
    if (lRowsToWrite.length > 0) {
      lSheet.getRange(2, 1, lRowsToWrite.length, 7).setValues(lRowsToWrite);
    }
    savedLedger = lRowsToWrite.length;
  }

  return {
    success: true,
    savedProjects: savedProjects,
    savedLedger: savedLedger,
    updatedAt: now
  };
}

/**
 * ย้ายคำขอจัดอบรมทั้งหมด ยกเว้น EVT-20261116-5111 ไปยังเป้าหมาย TU ปี 2569
 * - สำรองทุกแถวลงชีต Event_Requests_Backup (Zero Data Loss)
 * - คัดกรองเฉพาะโรงเรียนจริงที่ไม่ซ้ำซ้อนเข้า FY2569_TU_Projects
 * - ปรับสถานะ EVT-20261116-5111 เป็น APPROVED พร้อมจัดงานสำหรับทีม B
 */
function handleMigrateEventsToFy2569Tu(payload) {
  // SAFETY LOCK (v1.22.75): Prevent accidental deletion of Event_Requests rows!
  if (!payload || payload.confirmDestructiveMigration !== 'CONFIRM_MIGRATE_2569') {
    throw new Error('ระบบล็อกความปลอดภัย (v1.22.75): ไม่อนุญาตให้ลบข้อมูล Event_Requests โดยไม่ได้รับรหัสยืนยัน เพื่อป้องกันโครงการหายโดยไม่ตั้งใจ');
  }
  const ss = getSpreadsheet();
  ensureRequiredSheets(ss);
  const now = new Date().toISOString();

  const keepEventId = (payload && payload.keepEventId) ? String(payload.keepEventId).trim() : 'EVT-20261116-5111';
  const approveKept = (!payload || payload.approveKept !== false);

  const reqSheet = ss.getSheetByName('Event_Requests');
  const backupSheet = ss.getSheetByName('Event_Requests_Backup');
  const tuSheet = ss.getSheetByName('FY2569_TU_Projects');
  const tuLedgerSheet = ss.getSheetByName('FY2569_TU_Ledger');

  if (!reqSheet) throw new Error('ไม่พบชีต Event_Requests');

  const reqValues = reqSheet.getDataRange().getValues();
  if (reqValues.length <= 1) {
    return {
      success: true,
      message: 'ไม่มีรายการเพิ่มเติมให้ย้าย',
      keptEventId: keepEventId,
      migratedCount: 0,
      backedUpCount: 0
    };
  }

  // โหลดรายการที่มีอยู่แล้วใน FY2569_TU_Projects เพื่อป้องกันการซ้ำเมื่อรันซ้ำ (Idempotent)
  const existingTuData = handleGetFy2569TuData();
  const existingSchoolKeys = {};
  const existingSourceIds = {};
  for (let i = 0; i < existingTuData.projects.length; i++) {
    const ep = existingTuData.projects[i];
    if (ep.sourceEventId) existingSourceIds[ep.sourceEventId] = true;
    const sk = normalizeSchoolKeyGas_(ep.schoolName);
    if (sk) existingSchoolKeys[sk] = true;
  }

  // รายชื่อ ID ขยะ / ทดสอบ / ซ้ำกับ 5111 ที่ต้องสำรองไว้แต่ไม่ย้ายไปเป็นเป้าขายจริง
  const junkEventIds = {
    'EVT-20261116-4850': 'ข้อมูลว่างเปล่า (ไม่มีโรงเรียน/หัวข้อ)',
    'EVT-TEST-SYNC-01': 'ข้อมูลทดสอบระบบซิงค์ทีม A',
    'EVT-2026-0001': 'ข้อมูลตัวอย่างเริ่มต้น (ไม่มีวันที่)',
    'EVT-20261123-4522': 'รายการซ้ำกับงานหลัก EVT-20261116-5111'
  };

  let keptRowIndex = -1;
  let keptStatusFinal = '';
  const rowsToDelete = [];
  const backupRows = [];
  const candidateBySchool = {};
  const skippedInvalid = [];
  const skippedDuplicates = [];

  for (let r = 1; r < reqValues.length; r++) {
    const row = reqValues[r];
    const eventId = String(row[0] || '').trim();
    const status = String(row[2] || '').trim();
    const activityType = String(row[3] || '').trim();
    const courseTopic = String(row[4] || '').trim();
    const eventDate = formatDateCellGas_(row[6]);
    const province = String(row[7] || '').trim();
    const saleName = String(row[8] || '').trim();
    const schoolId = String(row[9] || '').trim();
    const schoolName = String(row[10] || '').trim();
    const objective = String(row[13] || '').trim();
    const targetSales = Number(row[14]) || 0;
    const estBudget = Number(row[15]) || 0;

    // เก็บงานหลัก EVT-20261116-5111 ไว้ใน Event_Requests เท่านั้น
    if (eventId === keepEventId) {
      keptRowIndex = r + 1;
      if (approveKept && status !== 'APPROVED') {
        reqSheet.getRange(keptRowIndex, 3).setValue('APPROVED');
        if (!row[21]) reqSheet.getRange(keptRowIndex, 22).setValue('คุณนิพนธ์ ศรแก้ว');
        if (!row[25]) reqSheet.getRange(keptRowIndex, 26).setValue(now);
        keptStatusFinal = 'APPROVED';
      } else {
        keptStatusFinal = status;
      }
      continue;
    }

    // แถวที่เหลือทั้งหมด -> เตรียมสำรองและลบออกจาก Event_Requests
    rowsToDelete.push(r + 1);
    backupRows.push([
      now,
      eventId,
      row[1] ? String(row[1]) : '',
      status,
      activityType,
      courseTopic,
      eventDate,
      province,
      saleName,
      schoolId,
      schoolName,
      targetSales,
      estBudget,
      JSON.stringify({
        eventId: eventId, status: status, activityType: activityType,
        courseTopic: courseTopic, eventDate: eventDate, province: province,
        saleName: saleName, schoolId: schoolId, schoolName: schoolName,
        objective: objective, targetSales: targetSales, estBudget: estBudget
      })
    ]);

    // 1. ข้ามรายการขยะ/ทดสอบ/ว่างเปล่า
    if (junkEventIds[eventId]) {
      skippedInvalid.push({ eventId: eventId, schoolName: schoolName, reason: junkEventIds[eventId] });
      continue;
    }
    if (!schoolName || schoolName.indexOf('ทดสอบ') !== -1 || courseTopic.indexOf('ทดสอบระบบซิงค์') !== -1) {
      skippedInvalid.push({ eventId: eventId, schoolName: schoolName, reason: 'ข้อมูลไม่สมบูรณ์หรือเป็นรายการทดสอบ' });
      continue;
    }

    // 2. คัดกรองรายการซ้ำตามชื่อโรงเรียน (เก็บตัวที่มียอดเป้าหมายสูงกว่า / ข้อมูลครบกว่า)
    const schoolKey = normalizeSchoolKeyGas_(schoolName);
    if (!schoolKey) {
      skippedInvalid.push({ eventId: eventId, schoolName: schoolName, reason: 'ไม่พบชื่อโรงเรียน' });
      continue;
    }
    if (existingSourceIds[eventId] || existingSchoolKeys[schoolKey]) {
      skippedDuplicates.push({ eventId: eventId, schoolName: schoolName, reason: 'มีอยู่ใน FY2569_TU_Projects แล้ว' });
      continue;
    }

    const candidate = {
      sourceEventId: eventId,
      schoolCode: schoolId || 'SCH-CUSTOM',
      schoolName: schoolName,
      province: province,
      salesRep: saleName || 'ไม่ระบุผู้แทนขาย',
      topic: courseTopic || 'โครงการอบรมเชิงกลยุทธ์ปี 2569',
      eventDate: eventDate || '2569-01-01',
      budget: estBudget,
      targetSales: targetSales,
      remarks: 'ย้ายจากคำขอเดิม ' + eventId + (objective ? ' | ' + objective : '')
    };

    if (!candidateBySchool[schoolKey]) {
      candidateBySchool[schoolKey] = candidate;
    } else {
      const prev = candidateBySchool[schoolKey];
      // เลือกตัวที่เป้าหมายยอดขายสูงกว่า หรือหากเท่ากันเลือกตัวที่งบประมาณมากกว่า/ครบกว่า
      if (candidate.targetSales > prev.targetSales || (candidate.targetSales === prev.targetSales && candidate.budget > prev.budget)) {
        skippedDuplicates.push({ eventId: prev.sourceEventId, schoolName: prev.schoolName, reason: 'ซ้ำกับ ' + candidate.sourceEventId + ' (เลือกตัวที่ข้อมูลครบ/เป้าสูงกว่า)' });
        candidateBySchool[schoolKey] = candidate;
      } else {
        skippedDuplicates.push({ eventId: candidate.sourceEventId, schoolName: candidate.schoolName, reason: 'ซ้ำกับ ' + prev.sourceEventId });
      }
    }
  }

  // 1. บันทึก Backup ก่อนเสมอ (Zero Data Loss Guarantee)
  if (backupRows.length > 0 && backupSheet) {
    backupSheet.getRange(backupSheet.getLastRow() + 1, 1, backupRows.length, 14).setValues(backupRows);
  }

  // 2. เขียนรายการโรงเรียนจริงที่คัดกรองแล้วลง FY2569_TU_Projects และสร้างแถวรอรับยอดขายใน FY2569_TU_Ledger
  const keys = Object.keys(candidateBySchool);
  const newTuRows = [];
  const newLedgerRows = [];
  const migratedProjects = [];
  let seq = existingTuData.projects.length;

  for (let i = 0; i < keys.length; i++) {
    const c = candidateBySchool[keys[i]];
    seq++;
    const projId = 'EVT-2569-' + String(seq).padStart(4, '0');
    newTuRows.push([
      projId,
      c.schoolCode,
      c.schoolName,
      c.province,
      c.salesRep,
      c.topic,
      c.eventDate,
      c.budget,
      c.targetSales,
      c.remarks,
      c.sourceEventId,
      now,
      now
    ]);
    newLedgerRows.push([
      projId,
      '',
      '',
      0,
      'PENDING',
      '',
      now
    ]);
    migratedProjects.push({
      id: projId,
      sourceEventId: c.sourceEventId,
      schoolName: c.schoolName,
      salesRep: c.salesRep,
      budget: c.budget,
      targetSales: c.targetSales
    });
  }

  if (newTuRows.length > 0) {
    tuSheet.getRange(tuSheet.getLastRow() + 1, 1, newTuRows.length, 13).setValues(newTuRows);
    tuLedgerSheet.getRange(tuLedgerSheet.getLastRow() + 1, 1, newLedgerRows.length, 7).setValues(newLedgerRows);
  }

  // 3. ลบแถวที่ไม่ใช่ EVT-20261116-5111 ออกจาก Event_Requests (ลบจากล่างขึ้นบนเพื่อไม่ให้เลขแถวเคลื่อน)
  for (let i = rowsToDelete.length - 1; i >= 0; i--) {
    reqSheet.deleteRow(rowsToDelete[i]);
  }

  // 4. บันทึก Audit Log ลง System_Logs
  try {
    const logSheet = ss.getSheetByName('System_Logs');
    if (logSheet) {
      logSheet.appendRow([
        'LOG-' + Date.now(),
        keepEventId,
        'MIGRATE_EVENTS_TO_FY2569_TU',
        (payload && payload.operatorName) ? payload.operatorName : 'Executive / Admin',
        now,
        'ย้าย ' + migratedProjects.length + ' โรงเรียนจริงไป FY2569_TU_Projects | สำรอง ' + backupRows.length + ' แถว | คงเหลือ ' + keepEventId + ' (' + keptStatusFinal + ')'
      ]);
    }
  } catch (e) {}

  return {
    success: true,
    keptEventId: keepEventId,
    keptFound: keptRowIndex > 0,
    keptStatus: keptStatusFinal,
    backedUpCount: backupRows.length,
    migratedCount: migratedProjects.length,
    skippedDuplicatesCount: skippedDuplicates.length,
    skippedInvalidCount: skippedInvalid.length,
    migratedProjects: migratedProjects,
    skippedDuplicates: skippedDuplicates,
    skippedInvalid: skippedInvalid
  };
}

/**
 * ฟังก์ชันทางลัดสำหรับกด Run โดยตรงใน Google Apps Script Editor (ไม่จำเป็นต้องส่ง parameter)
 */
function migrateEventsToFy2569TuNow() {
  // DISARMED (v1.22.75): Safe no-op so pressing "Run" in Apps Script Editor NEVER deletes any event cards!
  const msg = 'SAFETY_LOCKED (v1.22.75): ฟังก์ชันนี้ถูกปิดการใช้งานอัตโนมัติเพื่อป้องกันข้อมูล Event_Requests สูญหาย';
  Logger.log(msg);
  return { success: false, locked: true, message: msg };
}

// ============================================================================
// SAFE EVENT BACKUP INSPECTION, RESTORATION & CARD ORDER SYNC (v1.22.75)
// ============================================================================

function getCardOrderConfig_(ss) {
  const def = { pinnedIds: [], customOrder: [], sortMode: 'custom', updatedBy: '', updatedAt: '' };
  if (!ss) return def;
  const setSheet = ss.getSheetByName('System_Settings');
  if (!setSheet) return def;
  const rows = setSheet.getDataRange().getValues();
  for (let i = 1; i < rows.length; i++) {
    if (String(rows[i][0] || '').trim() === 'EVENT_CARD_ORDER_JSON') {
      try {
        const parsed = JSON.parse(String(rows[i][1] || '{}'));
        return {
          pinnedIds: Array.isArray(parsed.pinnedIds) ? parsed.pinnedIds.map(x => String(x).trim()).filter(Boolean) : [],
          customOrder: Array.isArray(parsed.customOrder) ? parsed.customOrder.map(x => String(x).trim()).filter(Boolean) : [],
          sortMode: String(parsed.sortMode || 'custom'),
          updatedBy: String(parsed.updatedBy || ''),
          updatedAt: String(rows[i][3] || parsed.updatedAt || '')
        };
      } catch (e) {
        return def;
      }
    }
  }
  return def;
}

function handleGetCardOrder() {
  const ss = getSpreadsheet();
  return { success: true, cardOrderConfig: getCardOrderConfig_(ss) };
}

function handleSaveCardOrder(payload) {
  const p = payload || {};
  const ss = getSpreadsheet();
  ensureRequiredSheets(ss);
  const setSheet = ss.getSheetByName('System_Settings');
  const nowIso = new Date().toISOString();
  const cfg = {
    pinnedIds: Array.isArray(p.pinnedIds) ? p.pinnedIds.map(x => String(x).trim()).filter(Boolean).slice(0, 200) : [],
    customOrder: Array.isArray(p.customOrder) ? p.customOrder.map(x => String(x).trim()).filter(Boolean).slice(0, 500) : [],
    sortMode: String(p.sortMode || 'custom').slice(0, 40),
    updatedBy: String(p.operatorName || 'Team Operator').trim().slice(0, 120),
    updatedAt: nowIso
  };
  upsertSystemSetting_(setSheet, 'EVENT_CARD_ORDER_JSON', JSON.stringify(cfg), 'Shared Event Card Pin & Reorder State', nowIso);
  return { success: true, cardOrderConfig: cfg };
}

function buildBackupCatalog_(ss) {
  const reqSheet = ss.getSheetByName('Event_Requests');
  const existingSet = new Set();
  const existingIds = [];
  if (reqSheet) {
    const rRows = reqSheet.getDataRange().getValues();
    for (let i = 1; i < rRows.length; i++) {
      const id = String(rRows[i][0] || '').trim();
      if (id) {
        existingSet.add(id.toUpperCase());
        existingIds.push(id);
      }
    }
  }

  // Index QR_Tokens by Event_ID for speaker/date/topic enrichment
  const tokenByEvt = {};
  const tokenSheet = ss.getSheetByName('QR_Tokens');
  if (tokenSheet) {
    const tRows = tokenSheet.getDataRange().getValues();
    for (let i = 1; i < tRows.length; i++) {
      const eId = String(tRows[i][1] || '').trim();
      if (!eId) continue;
      tokenByEvt[eId.toUpperCase()] = {
        token: String(tRows[i][0] || '').trim(),
        eventId: eId,
        courseTopic: String(tRows[i][2] || '').trim(),
        speakerName: String(tRows[i][3] || '').trim(),
        eventDate: tRows[i][4] ? formatDateCellGas_(tRows[i][4]) : ''
      };
    }
  }

  // Index Onsite_Registrations counts + sample school/province hints
  const regCountByEvt = {};
  const regSheet = ss.getSheetByName('Onsite_Registrations');
  if (regSheet) {
    const oRows = regSheet.getDataRange().getValues();
    for (let i = 1; i < oRows.length; i++) {
      const eId = String(oRows[i][1] || '').trim().toUpperCase();
      if (!eId) continue;
      regCountByEvt[eId] = (regCountByEvt[eId] || 0) + 1;
    }
  }

  // Index Event_Roster_Files by Event_ID
  const rosterFilesByEvt = {};
  const rfSheet = ss.getSheetByName('Event_Roster_Files');
  if (rfSheet) {
    const rfRows = rfSheet.getDataRange().getValues();
    for (let i = 1; i < rfRows.length; i++) {
      const eId = String(rfRows[i][1] || '').trim();
      const status = String(rfRows[i][8] || '').trim().toUpperCase();
      if (!eId || status === 'CLEARED' || status === 'DELETED') continue;
      const up = eId.toUpperCase();
      if (!rosterFilesByEvt[up]) rosterFilesByEvt[up] = [];
      rosterFilesByEvt[up].push(String(rfRows[i][2] || '').trim());
    }
  }

  const testStubIds = { 'EVT-20261116-4850': true, 'EVT-TEST-SYNC-01': true, 'EVT-2026-0001': true, 'EVT-DEMO-2026': true };
  const backupMap = {};

  // 1. Read Event_Requests_Backup (latest snapshot per Event_ID wins)
  const bSheet = ss.getSheetByName('Event_Requests_Backup');
  if (bSheet) {
    const bRows = bSheet.getDataRange().getValues();
    for (let i = 1; i < bRows.length; i++) {
      const b = bRows[i];
      const eId = String(b[1] || '').trim();
      if (!eId) continue;
      const up = eId.toUpperCase();
      let rawObj = {};
      if (b[13]) {
        try { rawObj = JSON.parse(String(b[13])); } catch (e) { rawObj = {}; }
      }
      const tok = tokenByEvt[up] || {};
      backupMap[up] = {
        source: 'Event_Requests_Backup',
        backupTimestamp: String(b[0] || ''),
        eventId: eId,
        createdAt: String(b[2] || rawObj.createdAt || ''),
        status: String(b[3] || rawObj.status || 'APPROVED').trim() || 'APPROVED',
        activityType: String(b[4] || rawObj.activityType || 'โครงการอบรมเชิงปฏิบัติการ (Workshop)').trim(),
        courseTopic: String(b[5] || rawObj.courseTopic || tok.courseTopic || '').trim(),
        eventDate: formatDateCellGas_(b[6]) || String(rawObj.eventDate || tok.eventDate || ''),
        province: String(b[7] || rawObj.province || '').trim(),
        saleName: String(b[8] || rawObj.saleName || '').trim(),
        schoolId: String(b[9] || rawObj.schoolId || '').trim(),
        schoolName: String(b[10] || rawObj.schoolName || '').trim(),
        objective: String(rawObj.objective || '').trim(),
        targetSales: Number(b[11] || rawObj.targetSales) || 0,
        estBudget: Number(b[12] || rawObj.estBudget) || 0,
        teamBSpeaker: String(tok.speakerName || '').trim(),
        token: String(tok.token || ''),
        registrationsCount: regCountByEvt[up] || 0,
        rosterFiles: rosterFilesByEvt[up] || [],
        alreadyInRequests: existingSet.has(up),
        isTestStub: Boolean(testStubIds[up])
      };
    }
  }

  // 2. Also detect orphan events present in QR_Tokens or Event_Roster_Files that are missing from BOTH Event_Requests & Backup!
  const orphanKeys = new Set(Object.keys(tokenByEvt).concat(Object.keys(rosterFilesByEvt)));
  const orphanCandidates = [];
  orphanKeys.forEach(up => {
    if (existingSet.has(up) || backupMap[up]) return;
    const tok = tokenByEvt[up] || {};
    const files = rosterFilesByEvt[up] || [];
    const eId = tok.eventId || up;
    const isChiangRai = up === 'EVT-20261123-5425' || files.some(f => f.includes('เชียงราย'));
    orphanCandidates.push({
      source: tok.token ? 'QR_Tokens' : 'Event_Roster_Files',
      backupTimestamp: '',
      eventId: eId,
      createdAt: new Date().toISOString(),
      status: 'APPROVED',
      activityType: 'โครงการอบรมเชิงปฏิบัติการ (Workshop)',
      courseTopic: tok.courseTopic || (isChiangRai ? 'Beyond the Textbook! Transform Reading & Writing into Active Learning' : ('โครงการอบรม ' + eId)),
      eventDate: tok.eventDate || '',
      province: isChiangRai ? 'เชียงราย' : '',
      saleName: '',
      schoolId: '',
      schoolName: isChiangRai ? 'สพม.เชียงราย' : '',
      objective: 'กู้คืนข้อมูลโครงการจากฐานข้อมูล QR_Tokens / Roster Files',
      targetSales: 0,
      estBudget: 0,
      teamBSpeaker: tok.speakerName || '',
      token: tok.token || '',
      registrationsCount: regCountByEvt[up] || 0,
      rosterFiles: files,
      alreadyInRequests: false,
      isTestStub: Boolean(testStubIds[up])
    });
  });

  return {
    existingEventIds: existingIds,
    backupCandidates: Object.keys(backupMap).map(k => backupMap[k]),
    orphanCandidates: orphanCandidates
  };
}

function handleListEventBackup() {
  const ss = getSpreadsheet();
  const cat = buildBackupCatalog_(ss);
  return {
    success: true,
    existingCount: cat.existingEventIds.length,
    existingEventIds: cat.existingEventIds,
    backupCount: cat.backupCandidates.length,
    backupCandidates: cat.backupCandidates,
    orphanCount: cat.orphanCandidates.length,
    orphanCandidates: cat.orphanCandidates
  };
}

function handleRestoreEventsFromBackup(payload) {
  const p = payload || {};
  const ss = getSpreadsheet();
  ensureRequiredSheets(ss);
  const reqSheet = ss.getSheetByName('Event_Requests');
  if (!reqSheet) throw new Error('ไม่พบชีต Event_Requests');

  const cat = buildBackupCatalog_(ss);
  const existingSet = new Set(cat.existingEventIds.map(x => String(x).trim().toUpperCase()));
  const includeTestStubs = Boolean(p.includeTestStubs);
  const includeOrphans = (p.includeOrphans !== false);
  const filterIds = Array.isArray(p.eventIds) && p.eventIds.length > 0
    ? new Set(p.eventIds.map(x => String(x).trim().toUpperCase()))
    : null;

  const pool = cat.backupCandidates.concat(includeOrphans ? cat.orphanCandidates : []);
  const restored = [];
  const skipped = [];
  const nowIso = new Date().toISOString();

  for (let i = 0; i < pool.length; i++) {
    const item = pool[i];
    const up = String(item.eventId || '').trim().toUpperCase();
    if (!up) continue;
    if (existingSet.has(up)) {
      skipped.push({ eventId: item.eventId, reason: 'มีอยู่ใน Event_Requests แล้ว' });
      continue;
    }
    if (filterIds && !filterIds.has(up)) {
      continue;
    }
    if (!filterIds && !includeTestStubs && item.isTestStub) {
      skipped.push({ eventId: item.eventId, reason: 'รายการทดสอบ/ขยะ (ข้ามไว้)' });
      continue;
    }
    if (!item.courseTopic && !item.schoolName && item.registrationsCount === 0) {
      skipped.push({ eventId: item.eventId, reason: 'แถวว่างไม่มีข้อมูล' });
      continue;
    }

    const row = new Array(48).fill('');
    row[0] = item.eventId;
    row[1] = item.createdAt || nowIso;
    row[2] = item.status || 'APPROVED';
    row[3] = item.activityType || 'โครงการอบรมเชิงปฏิบัติการ (Workshop)';
    row[4] = item.courseTopic || '';
    row[5] = '';
    row[6] = item.eventDate || '';
    row[7] = item.province || '';
    row[8] = item.saleName || '';
    row[9] = item.schoolId || '';
    row[10] = item.schoolName || '';
    row[11] = item.teamBSpeaker ? 'วิทยากรประจำหลักสูตร' : '';
    row[12] = 'ออนไซต์ (On-site)';
    row[13] = item.objective || '';
    row[14] = Number(item.targetSales) || 0;
    row[15] = Number(item.estBudget) || 0;
    row[16] = item.teamBSpeaker || '';
    row[17] = 'กู้คืนอัตโนมัติจาก ' + item.source;
    row[18] = Number(item.estBudget) || 0;
    row[19] = item.saleName || 'System Restore';
    row[21] = (row[2] === 'APPROVED' || row[2] === 'COMPLETED') ? 'คุณอินทิรา บุนนาค' : '';
    row[22] = String(p.operatorName || 'Admin Restore');
    row[35] = item.registrationsCount > 0 ? item.registrationsCount : 50;
    row[36] = item.registrationsCount > 0 ? item.registrationsCount : 50;
    row[46] = nowIso;
    row[47] = '';

    reqSheet.appendRow(row);
    existingSet.add(up);
    restored.push({
      eventId: item.eventId,
      source: item.source,
      status: row[2],
      schoolName: item.schoolName,
      province: item.province,
      courseTopic: item.courseTopic,
      registrationsCount: item.registrationsCount
    });
  }

  if (restored.length > 0) {
    handleLogAuditTrail({
      eventId: 'ALL',
      operatorName: String(p.operatorName || 'Admin Restore'),
      actionType: 'RESTORE_EVENTS_FROM_BACKUP',
      details: 'กู้คืนโครงการกลับเข้า Event_Requests จำนวน ' + restored.length + ' โครงการ (' + restored.map(x => x.eventId).join(', ') + ')'
    });
  }

  return {
    success: true,
    restoredCount: restored.length,
    restored: restored,
    skippedCount: skipped.length,
    skipped: skipped
  };
}

function restoreEventsFromBackupNow() {
  const res = handleRestoreEventsFromBackup({ operatorName: 'Apps Script Safe Restore', includeOrphans: true });
  Logger.log(JSON.stringify(res, null, 2));
  return res;
}

// ============================================================================
// REAL-TIME MULTI-DEVICE SYNC PULSE, REVISION GUARD & ROSTER FILES (v1.22.75)
// ============================================================================

function getSyncState_() {
  const props = PropertiesService.getScriptProperties();
  const rev = Number(props.getProperty('TWP_SYNC_REV') || '1') || 1;
  let lastChange = null;
  let recentChanges = [];
  try {
    const lcRaw = props.getProperty('TWP_LAST_CHANGE');
    if (lcRaw) lastChange = JSON.parse(lcRaw);
  } catch (e) {
    Logger.log('getSyncState_ lastChange parse warning: ' + e.message);
  }
  try {
    const rcRaw = props.getProperty('TWP_RECENT_CHANGES');
    if (rcRaw) recentChanges = JSON.parse(rcRaw);
  } catch (e) {
    Logger.log('getSyncState_ recentChanges parse warning: ' + e.message);
  }
  return {
    syncRev: rev,
    lastChange: lastChange,
    recentChanges: Array.isArray(recentChanges) ? recentChanges : []
  };
}

function summarizeActionLabelTh_(action, payload, result) {
  const eid = (payload && (payload.eventId || (payload.request && payload.request.eventId))) || (result && result.eventId) || '';
  const suffix = eid ? (' (' + eid + ')') : '';
  switch (action) {
    case 'CREATE_REQUEST_A': return 'สร้าง/แก้ไขคำขอจัดอบรม' + suffix;
    case 'TEAM_B_PICK_JOB': return 'ทีม B รับงานเข้าระบบ' + suffix;
    case 'UPDATE_REVIEW_B': return 'ทีม B อัปเดตข้อมูลวิชาการ/วิทยากร' + suffix;
    case 'SAVE_EXPENSES': return 'ทีม B บันทึกค่าใช้จ่ายจริง' + suffix;
    case 'EXEC_DECISION': return 'ผู้บริหารอนุมัติ/สั่งการ' + suffix;
    case 'UPDATE_OPERATION_CHECKLIST':
      return (payload && payload.incidentLog && payload.incidentLog.details)
        ? ('แจ้งอุปสรรคหน้างาน [' + (payload.incidentLog.severity || 'NORMAL') + ']' + suffix)
        : ('อัปเดต Checklist 6 เสาหลัก' + suffix);
    case 'IMPORT_REGISTRATIONS':
      return 'นำเข้าไฟล์รายชื่อ "' + ((payload && payload.fileName) || 'Excel') + '"' + suffix;
    case 'CLEAR_EVENT_ROSTER_BATCH': return 'ยกเลิกไฟล์/ล้างรายชื่อ' + suffix;
    case 'CHECKIN_PARTICIPANT':
    case 'CONFIRM_RSVP': return 'เช็กชื่อผู้เข้าอบรม' + suffix;
    case 'REGISTER_WALKIN': return 'ลงทะเบียน Walk-in หน้างาน' + suffix;
    case 'UPDATE_COURSE_TOPIC': return 'แก้ไขหัวข้ออบรม' + suffix;
    case 'UPDATE_TEAM_B_ATTENDEES': return 'อัปเดตยอดผู้เข้าอบรม' + suffix;
    case 'SAVE_FY2569_TU_DATA': return 'อัปเดตข้อมูลเป้าหมาย/ยอดขาย TU ปี 2569';
    case 'RESEND_EVENT_ECERTIFICATES': return 'จัดส่ง e-Certificate ฉบับสมบูรณ์ซ้ำเป็นชุด' + suffix;
    case 'EXPORT_PPC_REPORT_PDF': return 'ส่งออกเอกสารรายงาน PDF A4 ลง Google Drive' + suffix;
    case 'EXPORT_PPC_REPORT_DOCX': return 'ส่งออกเอกสารรายงาน Word ลง Google Drive' + suffix;
    default: return action + suffix;
  }
}

function bumpSyncRevision_(action, payload, result) {
  const props = PropertiesService.getScriptProperties();
  const nextRev = (Number(props.getProperty('TWP_SYNC_REV') || '1') || 1) + 1;
  const actor = String(
    (payload && (payload.operatorName || payload.updatedBy || payload.reviewedBy || payload.approvedBy || payload.createdBy || payload.saleName)) ||
    'ผู้ใช้งานระบบ'
  ).trim();
  const eventId = String(
    (payload && (payload.eventId || (payload.request && payload.request.eventId))) ||
    (result && result.eventId) || ''
  ).trim();
  const severity = (payload && payload.incidentLog && payload.incidentLog.severity) ? String(payload.incidentLog.severity) : '';

  const changeEntry = {
    rev: nextRev,
    action: action,
    eventId: eventId,
    actor: actor,
    summary: summarizeActionLabelTh_(action, payload, result),
    severity: severity,
    timestamp: new Date().toISOString()
  };

  let recent = [];
  try {
    const raw = props.getProperty('TWP_RECENT_CHANGES');
    if (raw) recent = JSON.parse(raw);
  } catch (e) {
    recent = [];
  }
  if (!Array.isArray(recent)) recent = [];
  recent.unshift(changeEntry);
  if (recent.length > 15) recent = recent.slice(0, 15);

  props.setProperties({
    TWP_SYNC_REV: String(nextRev),
    TWP_LAST_CHANGE: JSON.stringify(changeEntry),
    TWP_RECENT_CHANGES: JSON.stringify(recent)
  });

  return {
    syncRev: nextRev,
    lastChange: changeEntry,
    recentChanges: recent
  };
}

function getActiveDevicesFromCache_() {
  const cache = CacheService.getScriptCache();
  const nowMs = Date.now();
  let map = {};
  try {
    const raw = cache.get('TWP_PRESENCE_MAP_V1');
    if (raw) map = JSON.parse(raw);
  } catch (e) {
    map = {};
  }
  const active = [];
  const keys = Object.keys(map || {});
  for (let i = 0; i < keys.length; i++) {
    const dev = map[keys[i]];
    if (dev && dev.lastSeenMs && (nowMs - dev.lastSeenMs) <= 95000) {
      active.push(dev);
    }
  }
  active.sort(function(a, b) { return (b.lastSeenMs || 0) - (a.lastSeenMs || 0); });
  return active;
}

function handleSyncPulse(payload) {
  const p = payload || {};
  const cache = CacheService.getScriptCache();
  const nowMs = Date.now();
  const nowIso = new Date(nowMs).toISOString();

  let map = {};
  try {
    const raw = cache.get('TWP_PRESENCE_MAP_V1');
    if (raw) map = JSON.parse(raw);
  } catch (e) {
    map = {};
  }

  // Prune stale devices (> 95 seconds inactive)
  const cleanMap = {};
  const keys = Object.keys(map || {});
  for (let i = 0; i < keys.length; i++) {
    const k = keys[i];
    if (map[k] && map[k].lastSeenMs && (nowMs - map[k].lastSeenMs) <= 95000) {
      cleanMap[k] = map[k];
    }
  }

  const clientId = String(p.clientId || '').trim();
  if (clientId) {
    cleanMap[clientId] = {
      clientId: clientId,
      operatorName: String(p.operatorName || 'ไม่ระบุชื่อ').trim(),
      team: String(p.team || 'USER').trim(),
      clientVersion: String(p.clientVersion || 'unknown').trim(),
      activeTab: String(p.activeTab || '').trim(),
      activeEventId: String(p.activeEventId || '').trim(),
      lastSyncRev: Number(p.lastSyncRev) || 0,
      pendingOutbox: Number(p.pendingOutbox) || 0,
      lastError: String(p.lastError || '').slice(0, 160),
      lastSeenIso: nowIso,
      lastSeenMs: nowMs
    };
  }

  try {
    cache.put('TWP_PRESENCE_MAP_V1', JSON.stringify(cleanMap), 180);
  } catch (e) {
    Logger.log('Presence cache put warning: ' + e.message);
  }

  const activeDevices = Object.keys(cleanMap).map(function(k) { return cleanMap[k]; })
    .sort(function(a, b) { return (b.lastSeenMs || 0) - (a.lastSeenMs || 0); });
  const syncState = getSyncState_();

  return {
    serverVersion: SYSTEM_VERSION,
    serverTime: nowIso,
    syncRev: syncState.syncRev,
    lastChange: syncState.lastChange,
    recentChanges: syncState.recentChanges,
    activeDevices: activeDevices,
    activeDeviceCount: activeDevices.length
  };
}

function getEventRosterFiles_(ss, eventId) {
  const sheet = ss.getSheetByName('Event_Roster_Files');
  if (!sheet || sheet.getLastRow() <= 1) return [];
  const targetEid = String(eventId || '').trim().toUpperCase();
  const rows = sheet.getDataRange().getValues();
  const files = [];
  for (let i = 1; i < rows.length; i++) {
    const r = rows[i];
    const rowEid = String(r[1] || '').trim().toUpperCase();
    const status = String(r[8] || '').trim().toUpperCase();
    if (rowEid === targetEid && status === 'ACTIVE') {
      files.push({
        batchId: String(r[0] || ''),
        eventId: String(r[1] || ''),
        fileName: String(r[2] || ''),
        fileSize: String(r[3] || ''),
        rowCount: Number(r[4]) || 0,
        importMode: String(r[5] || 'REPLACE'),
        uploadedBy: String(r[6] || ''),
        uploadedAt: r[7] ? String(r[7]) : '',
        status: status
      });
    }
  }
  return files.reverse();
}

function getActiveRosterFilesMap_(ss) {
  const sheet = ss.getSheetByName('Event_Roster_Files');
  if (!sheet || sheet.getLastRow() <= 1) return {};
  const rows = sheet.getDataRange().getValues();
  const map = {};
  for (let i = 1; i < rows.length; i++) {
    const r = rows[i];
    const eid = String(r[1] || '').trim();
    const status = String(r[8] || '').trim().toUpperCase();
    if (!eid || status !== 'ACTIVE') continue;
    if (!map[eid]) map[eid] = [];
    map[eid].unshift({
      batchId: String(r[0] || ''),
      eventId: eid,
      fileName: String(r[2] || ''),
      fileSize: String(r[3] || ''),
      rowCount: Number(r[4]) || 0,
      importMode: String(r[5] || 'REPLACE'),
      uploadedBy: String(r[6] || ''),
      uploadedAt: r[7] ? String(r[7]) : '',
      status: status
    });
  }
  return map;
}

// ============================================================================
// PPC A4 REPORT PDF & WORD DUAL-DESTINATION EXPORT ENGINE (v1.22.91)
// Zero-Destruction: Only creates folders/files under TWP_Exported_Documents > YYYY > MM
// ============================================================================

function getOrCreateExportMonthFolder_() {
  const now = new Date();
  const yearStr = Utilities.formatDate(now, 'GMT+7', 'yyyy');
  const monthStr = Utilities.formatDate(now, 'GMT+7', 'MM');
  const rootName = 'TWP_Exported_Documents';

  let rootFolder = null;
  const rootIter = DriveApp.getFoldersByName(rootName);
  rootFolder = rootIter.hasNext() ? rootIter.next() : DriveApp.createFolder(rootName);

  let yearFolder = null;
  const yIter = rootFolder.getFoldersByName(yearStr);
  yearFolder = yIter.hasNext() ? yIter.next() : rootFolder.createFolder(yearStr);

  let monthFolder = null;
  const mIter = yearFolder.getFoldersByName(monthStr);
  monthFolder = mIter.hasNext() ? mIter.next() : yearFolder.createFolder(monthStr);

  return {
    folder: monthFolder,
    folderPath: rootName + '/' + yearStr + '/' + monthStr
  };
}

function buildFallbackExportHtml_(ss, eventId, docType) {
  const cleanId = String(eventId || 'TWP-REPORT').trim();
  const meta = resolveEventECertMeta_(ss, cleanId, '');
  const title = (docType === 'MEMO' ? 'บันทึกขออนุมัติปฏิบัติงาน A4' : 'รายงานสรุปโครงการอบรม A4') + ' - ' + cleanId;
  return '<!DOCTYPE html><html lang="th"><head><meta charset="utf-8"><title>' + escapeEmailHtml_(title) + '</title>' +
    '<style>@page{size:A4 portrait;margin:18mm;}body{font-family:Sarabun,Tahoma,sans-serif;font-size:13pt;color:#0f172a;}table{border-collapse:collapse;width:100%;margin-top:12px;}th,td{border:1px solid #cbd5e1;padding:6px 8px;text-align:left;}th{background:#f1f5f9;}</style>' +
    '</head><body>' +
    '<h2 style="color:#08539E;margin:0 0 6px 0;">สำนักพิมพ์ไทยวัฒนาพานิช จำกัด</h2>' +
    '<h3 style="margin:0 0 12px 0;">' + escapeEmailHtml_(title) + '</h3>' +
    '<table>' +
    '<tr><th style="width:30%;">รหัสโครงการ</th><td>' + escapeEmailHtml_(meta.eventId || cleanId) + '</td></tr>' +
    '<tr><th>หลักสูตร / หัวข้อ</th><td>' + escapeEmailHtml_(meta.courseTopic || '-') + '</td></tr>' +
    '<tr><th>สถานศึกษา / หน่วยงาน</th><td>' + escapeEmailHtml_(meta.schoolName || '-') + '</td></tr>' +
    '<tr><th>วันที่จัดอบรม</th><td>' + escapeEmailHtml_(meta.eventDate || '-') + '</td></tr>' +
    '<tr><th>วิทยากร</th><td>' + escapeEmailHtml_(meta.speakerName || '-') + '</td></tr>' +
    '<tr><th>ผู้มีอำนาจอนุมัติ</th><td>' + escapeEmailHtml_(meta.executiveName || '-') + '</td></tr>' +
    '</table></body></html>';
}

function exportPpcReportPdf(payloadOrEventId) {
  const p = (payloadOrEventId && typeof payloadOrEventId === 'object')
    ? payloadOrEventId
    : { eventId: String(payloadOrEventId || '').trim() };
  const eventId = String(p.eventId || 'TWP-REPORT').trim();
  const docType = String(p.docType || 'SUMMARY').trim().toUpperCase();
  const operatorName = String(p.operatorName || 'Operator').trim();
  const ss = getSpreadsheet();

  const dateStamp = Utilities.formatDate(new Date(), 'GMT+7', 'yyyy-MM-dd');
  const safeBase = String(p.fileName || (eventId + '_' + docType + '_' + dateStamp + '.pdf'))
    .replace(/[\\/:*?"<>|]/g, '_')
    .replace(/\.pdf$/i, '');
  const finalFileName = safeBase + '.pdf';

  const incomingB64 = String(p.pdfBase64 || '').replace(/^data:application\/pdf;base64,/i, '').trim();
  let pdfBlob = null;
  let sourceMode = 'SERVER_HTML_PDF';
  if (incomingB64.length > 100) {
    const decodedBytes = Utilities.base64Decode(incomingB64);
    pdfBlob = Utilities.newBlob(decodedBytes, 'application/pdf', finalFileName);
    sourceMode = 'CLIENT_SARABUN_PDF';
  } else {
    const rawHtml = (p.htmlContent && String(p.htmlContent).trim().length > 40)
      ? String(p.htmlContent)
      : buildFallbackExportHtml_(ss, eventId, docType);
    const htmlBlob = Utilities.newBlob(rawHtml, 'text/html', safeBase + '.html');
    pdfBlob = htmlBlob.getAs('application/pdf').setName(finalFileName);
  }

  const folderInfo = getOrCreateExportMonthFolder_();
  const file = folderInfo.folder.createFile(pdfBlob);

  try {
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  } catch (shareErr) {
    Logger.log('exportPpcReportPdf sharing warning: ' + shareErr.message);
  }

  const fileId = file.getId();
  const pdfBytes = pdfBlob.getBytes();
  const pdfBase64 = (sourceMode === 'SERVER_HTML_PDF' && pdfBytes.length <= 2600000) ? Utilities.base64Encode(pdfBytes) : '';
  const nowIso = new Date().toISOString();

  try {
    handleLogAuditTrail({
      eventId: eventId,
      operatorName: operatorName,
      actionType: 'EXPORT_PPC_REPORT_PDF',
      details: 'ส่งออกไฟล์ PDF (' + finalFileName + ') เก็บที่ ' + folderInfo.folderPath
    });
  } catch (logErr) {
    Logger.log('exportPpcReportPdf audit log warning: ' + logErr.message);
  }

  return {
    fileId: fileId,
    fileName: finalFileName,
    fileUrl: file.getUrl(),
    downloadUrl: 'https://drive.google.com/uc?export=download&id=' + fileId,
    folderPath: folderInfo.folderPath,
    source: sourceMode,
    pdfBase64: pdfBase64,
    byteSize: pdfBytes.length,
    createdAt: nowIso
  };
}

function exportPpcReportDocx(payloadOrEventId) {
  const p = (payloadOrEventId && typeof payloadOrEventId === 'object')
    ? payloadOrEventId
    : { eventId: String(payloadOrEventId || '').trim() };
  const eventId = String(p.eventId || 'TWP-REPORT').trim();
  const docType = String(p.docType || 'SUMMARY').trim().toUpperCase();
  const operatorName = String(p.operatorName || 'Operator').trim();
  const ss = getSpreadsheet();

  const rawHtml = (p.htmlContent && String(p.htmlContent).trim().length > 40)
    ? String(p.htmlContent)
    : buildFallbackExportHtml_(ss, eventId, docType);

  const dateStamp = Utilities.formatDate(new Date(), 'GMT+7', 'yyyy-MM-dd');
  const safeBase = String(p.fileName || (eventId + '_' + docType + '_' + dateStamp + '.doc'))
    .replace(/[\\/:*?"<>|]/g, '_')
    .replace(/\.docx?$/i, '');
  const finalFileName = safeBase + '.doc';

  const wordBlob = Utilities.newBlob('\uFEFF' + rawHtml, 'application/msword', finalFileName);
  const folderInfo = getOrCreateExportMonthFolder_();
  const file = folderInfo.folder.createFile(wordBlob);

  try {
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  } catch (shareErr) {
    Logger.log('exportPpcReportDocx sharing warning: ' + shareErr.message);
  }

  const fileId = file.getId();
  const nowIso = new Date().toISOString();

  try {
    handleLogAuditTrail({
      eventId: eventId,
      operatorName: operatorName,
      actionType: 'EXPORT_PPC_REPORT_DOCX',
      details: 'ส่งออกไฟล์ Word (' + finalFileName + ') เก็บที่ ' + folderInfo.folderPath
    });
  } catch (logErr) {
    Logger.log('exportPpcReportDocx audit log warning: ' + logErr.message);
  }

  return {
    fileId: fileId,
    fileName: finalFileName,
    fileUrl: file.getUrl(),
    downloadUrl: 'https://drive.google.com/uc?export=download&id=' + fileId,
    folderPath: folderInfo.folderPath,
    byteSize: wordBlob.getBytes().length,
    createdAt: nowIso
  };
}
