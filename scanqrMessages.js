// src/utils/scanqrMessages.js
//
// Terjemahan untuk halaman ScanQr (id, en, zh, th, vi, ru).
//  - {nama}  = placeholder yang diisi saat tampil
//  - **teks** = bagian tebal (hanya pada pesan yang dirender lewat rich())
// Bahasa Indonesia adalah teks sumber; kunci yang belum diterjemahkan di
// bahasa lain otomatis jatuh ke English, lalu ke Indonesia.
// Mandarin memakai aksara Sederhana. Rusia memakai tanda kutip « » dan
// menghindari kalimat yang bergantung pada bentuk jamak angka.

export const scanqrMessages = {
  // =====================================================================
  id: {
    'lang.label': 'Bahasa',
    'header.desc': 'Lihat isi dan verifikasi **QR Code** sebelum **Proses/Transaksi Penipuan** karena salah scan!',

    'mode.upload': 'Upload File',
    'mode.camera': 'Scan Kamera',

    'camera.flashTitle': 'Nyalakan Lampu',
    'camera.hint': 'Arahkan QR code ke kotak',
    'camera.off': 'Kamera belum aktif',
    'camera.start': 'Aktifkan Kamera',
    'camera.stop': 'Matikan Kamera',
    'camera.noFlash': 'Flash tidak didukung perangkat ini',
    'camera.on': 'Kamera aktif — scan berjalan otomatis & berkelanjutan (multi-scan)',

    'upload.title': 'Upload Gambar / PDF',
    'upload.hint': 'Mendukung banyak gambar JPG/PNG atau PDF multi-halaman sekaligus.',
    'upload.drop': 'Klik atau seret file gambar/PDF ke sini',
    'upload.processing': 'Memproses file…',
    'upload.progress': '{done} / {total} file diproses',
    'upload.more': '{name} +{n} file lainnya',

    'results.title': 'Daftar Hasil Scan',
    'results.copyAll': 'Salin Semua',
    'results.csv': 'Unduh CSV',
    'results.json': 'Unduh JSON',
    'results.clear': 'Kosongkan',

    'search.placeholder': 'Cari kode / teks yang sudah discan…',
    'search.clear': 'Hapus pencarian',
    'search.found': 'Ditemukan **{found}** dari {total} hasil yang cocok dengan "**{q}**"',
    'search.none': 'Tidak ada hasil yang cocok dengan "**{q}**"',

    'table.code': 'Hasil Kode / QR',
    'table.source': 'Sumber',
    'table.time': 'Waktu',
    'table.note': 'Keterangan',
    'table.delete': 'Hapus',
    'empty.title': 'Tidak ada hasil yang cocok',
    'empty.hint': 'Coba kata kunci lain, atau hapus pencarian untuk melihat semua hasil.',

    'source.kamera': 'Kamera',
    'source.upload-gambar': 'Upload Gambar',
    'source.upload-pdf': 'Upload PDF',

    'csv.no': 'No',
    'csv.code': 'Kode / QR',

    'toast.dup': '"{code}" duplikat — sudah ada di daftar ({source}), tidak ditambahkan lagi',
    'toast.scanned': '"{code}" berhasil discan',
    'toast.cleared': 'Daftar hasil scan dikosongkan',
    'confirm.clear': 'Kosongkan semua {n} hasil scan?',
    'toast.cameraDenied': 'Gagal akses kamera. Izinkan akses kamera di browser!',
    'toast.badFormat': 'Format file "{name}" tidak didukung',
    'toast.uploadFail': 'Gagal memproses file upload',
    'toast.qrRead': 'QR terbaca dari "{name}" → ditambahkan ke daftar',
    'toast.imageNoQr': 'QR tidak terdeteksi pada file "{name}"',
    'toast.imageFail': 'Gagal memproses gambar "{name}"',
    'toast.imageLoadFail': 'Gagal memuat gambar "{name}"',
    'toast.fileReadFail': 'Gagal membaca file "{name}"',
    'toast.pdfNoQr': 'QR tidak terdeteksi pada "{name}"',
    'toast.pdfFail': 'Gagal membaca PDF "{name}"',
    'toast.copied': '{n} kode disalin ke clipboard',
    'toast.copyFail': 'Gagal menyalin ke clipboard',
    'pdf.pageMeta': '{name} — hal.{n}',

    'slide.dot': 'Tampilkan gambar {i} dari {n}',
    'slide.esPukpuk.caption': 'Waspada stiker QR palsu yang ditempel menimpa QR asli. Cek dulu isi QR-nya sebelum transfer.',
    'slide.esPukpuk.alt': 'Ilustrasi penipuan QR palsu: stiker QR palsu ditempel menimpa QR toko Es PukPuk, pembeli salah transfer',
    'slide.wifiPalsu.caption': 'Waspada QR "WiFi Gratis" palsu di tempat umum. Lihat dulu isi QR-nya, jangan asal scan.',
    'slide.wifiPalsu.alt': 'Ilustrasi penipuan QR palsu: stiker QR "WiFi Gratis" ditempel di tiang stasiun, korban yang memindainya kehilangan saldo Rp 5.000.000',
    'slide.cekPaket.caption': 'Waspada QR "Cek Resi Paket" palsu yang mengarah ke file .APK berbahaya. Jangan pasang aplikasi dari hasil scan.',
    'slide.cekPaket.alt': 'Ilustrasi penipuan QR palsu: stiker QR "Cek Resi Paket" mengunduh file .APK berbahaya, HP korban dibobol dan saldo m-banking terkuras Rp 10.000.000',
    'slide.dataBocor.caption': 'Waspada QR "Klaim Bantuan & Verifikasi" palsu yang mencuri data untuk pinjol atas namamu. Jangan isi data pribadi.',
    'slide.dataBocor.alt': 'Ilustrasi penipuan QR palsu: QR "Klaim Bantuan & Verifikasi" mencuri data pribadi, korban ditagih pinjol yang tidak pernah ia ajukan'
  },

  // =====================================================================
  en: {
    'lang.label': 'Language',
    'header.desc': 'View and verify the **QR Code** before any **process or transaction** — a wrong scan can mean **fraud**!',

    'mode.upload': 'Upload File',
    'mode.camera': 'Scan with Camera',

    'camera.flashTitle': 'Toggle flashlight',
    'camera.hint': 'Point the QR code at the frame',
    'camera.off': 'Camera is off',
    'camera.start': 'Turn On Camera',
    'camera.stop': 'Turn Off Camera',
    'camera.noFlash': 'Flash is not supported on this device',
    'camera.on': 'Camera is on — scanning runs automatically and continuously (multi-scan)',

    'upload.title': 'Upload Image / PDF',
    'upload.hint': 'Supports multiple JPG/PNG images or multi-page PDFs at once.',
    'upload.drop': 'Click or drag an image/PDF file here',
    'upload.processing': 'Processing files…',
    'upload.progress': '{done} / {total} files processed',
    'upload.more': '{name} +{n} more files',

    'results.title': 'Scan Results',
    'results.copyAll': 'Copy All',
    'results.csv': 'Download CSV',
    'results.json': 'Download JSON',
    'results.clear': 'Clear',

    'search.placeholder': 'Search scanned codes / text…',
    'search.clear': 'Clear search',
    'search.found': 'Found **{found}** of {total} results matching "**{q}**"',
    'search.none': 'No results match "**{q}**"',

    'table.code': 'Code / QR Result',
    'table.source': 'Source',
    'table.time': 'Time',
    'table.note': 'Note',
    'table.delete': 'Delete',
    'empty.title': 'No matching results',
    'empty.hint': 'Try another keyword, or clear the search to see all results.',

    'source.kamera': 'Camera',
    'source.upload-gambar': 'Image Upload',
    'source.upload-pdf': 'PDF Upload',

    'csv.no': 'No.',
    'csv.code': 'Code / QR',

    'toast.dup': '"{code}" is a duplicate — already in the list ({source}), not added again',
    'toast.scanned': '"{code}" scanned successfully',
    'toast.cleared': 'Scan results cleared',
    'confirm.clear': 'Clear all {n} scan results?',
    'toast.cameraDenied': 'Could not access the camera. Please allow camera access in your browser!',
    'toast.badFormat': 'File format of "{name}" is not supported',
    'toast.uploadFail': 'Failed to process the uploaded files',
    'toast.qrRead': 'QR read from "{name}" → added to the list',
    'toast.imageNoQr': 'No QR code detected in file "{name}"',
    'toast.imageFail': 'Failed to process image "{name}"',
    'toast.imageLoadFail': 'Failed to load image "{name}"',
    'toast.fileReadFail': 'Failed to read file "{name}"',
    'toast.pdfNoQr': 'No QR code detected in "{name}"',
    'toast.pdfFail': 'Failed to read PDF "{name}"',
    'toast.copied': '{n} codes copied to clipboard',
    'toast.copyFail': 'Failed to copy to clipboard',
    'pdf.pageMeta': '{name} — p.{n}',

    'slide.dot': 'Show image {i} of {n}',
    'slide.esPukpuk.caption': 'Beware of fake QR stickers pasted over the real one. Check what the QR contains before you transfer.',
    'slide.esPukpuk.alt': 'Illustration of a fake QR scam: a fake QR sticker pasted over the Es PukPuk shop QR code, so the customer transfers money to the wrong account',
    'slide.wifiPalsu.caption': 'Beware of fake "Free WiFi" QR codes in public places. Check the QR first; never scan blindly.',
    'slide.wifiPalsu.alt': 'Illustration of a fake QR scam: a "Free WiFi" QR sticker on a station pillar, and the victim who scanned it lost Rp 5,000,000 from their account',
    'slide.cekPaket.caption': 'Beware of fake "Track Your Parcel" QR codes that lead to a malicious .APK file. Never install apps from a scan result.',
    'slide.cekPaket.alt': 'Illustration of a fake QR scam: a "Track Your Parcel" QR sticker downloads a malicious .APK file, the victim phone is hacked and Rp 10,000,000 is drained from mobile banking',
    'slide.dataBocor.caption': 'Beware of fake "Claim Aid & Verification" QR codes that steal your data to take out online loans in your name. Never enter personal data.',
    'slide.dataBocor.alt': 'Illustration of a fake QR scam: a "Claim Aid & Verification" QR steals personal data, and the victim is billed for an online loan they never took'
  },

  // =====================================================================
  zh: {
    'lang.label': '语言',
    'header.desc': '在进行**流程或交易**之前，先查看并核实**二维码**内容，避免因扫错而遭遇**诈骗**！',

    'mode.upload': '上传文件',
    'mode.camera': '相机扫描',

    'camera.flashTitle': '开关闪光灯',
    'camera.hint': '将二维码对准方框',
    'camera.off': '相机未开启',
    'camera.start': '开启相机',
    'camera.stop': '关闭相机',
    'camera.noFlash': '此设备不支持闪光灯',
    'camera.on': '相机已开启——自动连续扫描（多码扫描）',

    'upload.title': '上传图片 / PDF',
    'upload.hint': '支持一次上传多张 JPG/PNG 图片或多页 PDF。',
    'upload.drop': '点击或将图片/PDF 文件拖到此处',
    'upload.processing': '正在处理文件…',
    'upload.progress': '已处理 {done} / {total} 个文件',
    'upload.more': '{name} 等另外 {n} 个文件',

    'results.title': '扫描结果',
    'results.copyAll': '全部复制',
    'results.csv': '下载 CSV',
    'results.json': '下载 JSON',
    'results.clear': '清空',

    'search.placeholder': '搜索已扫描的代码/文本…',
    'search.clear': '清除搜索',
    'search.found': '在 {total} 条结果中找到 **{found}** 条与"**{q}**"匹配的结果',
    'search.none': '没有与"**{q}**"匹配的结果',

    'table.code': '代码 / 二维码内容',
    'table.source': '来源',
    'table.time': '时间',
    'table.note': '备注',
    'table.delete': '删除',
    'empty.title': '没有匹配的结果',
    'empty.hint': '请尝试其他关键词，或清除搜索以查看全部结果。',

    'source.kamera': '相机',
    'source.upload-gambar': '图片上传',
    'source.upload-pdf': 'PDF 上传',

    'csv.no': '序号',
    'csv.code': '代码 / 二维码',

    'toast.dup': '"{code}"重复——已在列表中（{source}），未再次添加',
    'toast.scanned': '已成功扫描"{code}"',
    'toast.cleared': '扫描结果已清空',
    'confirm.clear': '清空全部 {n} 条扫描结果？',
    'toast.cameraDenied': '无法访问相机。请在浏览器中允许相机权限！',
    'toast.badFormat': '不支持文件"{name}"的格式',
    'toast.uploadFail': '处理上传文件失败',
    'toast.qrRead': '已从"{name}"读取二维码 → 已加入列表',
    'toast.imageNoQr': '在文件"{name}"中未检测到二维码',
    'toast.imageFail': '处理图片"{name}"失败',
    'toast.imageLoadFail': '加载图片"{name}"失败',
    'toast.fileReadFail': '读取文件"{name}"失败',
    'toast.pdfNoQr': '在"{name}"中未检测到二维码',
    'toast.pdfFail': '读取 PDF"{name}"失败',
    'toast.copied': '已复制 {n} 条代码到剪贴板',
    'toast.copyFail': '复制到剪贴板失败',
    'pdf.pageMeta': '{name} — 第 {n} 页',

    'slide.dot': '显示第 {i} 张图片，共 {n} 张',
    'slide.esPukpuk.caption': '谨防假二维码贴纸覆盖在真二维码上。转账前先查看二维码的内容。',
    'slide.esPukpuk.alt': '假二维码诈骗插图：假二维码贴纸覆盖在 Es PukPuk 店铺的二维码上，顾客转错了账',
    'slide.wifiPalsu.caption': '谨防公共场所的假"免费 WiFi"二维码。先查看二维码内容，切勿盲目扫描。',
    'slide.wifiPalsu.alt': '假二维码诈骗插图：车站柱子上贴着"免费 WiFi"二维码，扫码的受害者损失了 500 万印尼盾',
    'slide.cekPaket.caption': '谨防假冒"查询快递单号"的二维码，它会指向恶意 .APK 文件。切勿安装扫码得到的应用。',
    'slide.cekPaket.alt': '假二维码诈骗插图："查询快递单号"二维码会下载恶意 .APK 文件，受害者手机被入侵，手机银行被转走 1000 万印尼盾',
    'slide.dataBocor.caption': '谨防假冒"领取补助与验证"的二维码，它会窃取你的个人信息并以你的名义办理网贷。切勿填写个人信息。',
    'slide.dataBocor.alt': '假二维码诈骗插图："领取补助与验证"二维码窃取个人信息，受害者被追讨自己从未申请的网贷'
  },

  // =====================================================================
  th: {
    'lang.label': 'ภาษา',
    'header.desc': 'ดูและตรวจสอบเนื้อหาของ **QR Code** ก่อน**ดำเนินการหรือทำธุรกรรม** เพื่อป้องกัน**การฉ้อโกง**จากการสแกนผิด!',

    'mode.upload': 'อัปโหลดไฟล์',
    'mode.camera': 'สแกนด้วยกล้อง',

    'camera.flashTitle': 'เปิด/ปิดไฟฉาย',
    'camera.hint': 'เล็ง QR Code ให้อยู่ในกรอบ',
    'camera.off': 'กล้องยังไม่เปิด',
    'camera.start': 'เปิดกล้อง',
    'camera.stop': 'ปิดกล้อง',
    'camera.noFlash': 'อุปกรณ์นี้ไม่รองรับแฟลช',
    'camera.on': 'กล้องเปิดอยู่ — สแกนอัตโนมัติและต่อเนื่อง (สแกนหลายรหัส)',

    'upload.title': 'อัปโหลดรูปภาพ / PDF',
    'upload.hint': 'รองรับรูปภาพ JPG/PNG หลายไฟล์ หรือ PDF หลายหน้าพร้อมกัน',
    'upload.drop': 'คลิกหรือลากไฟล์รูปภาพ/PDF มาวางที่นี่',
    'upload.processing': 'กำลังประมวลผลไฟล์…',
    'upload.progress': 'ประมวลผลแล้ว {done} / {total} ไฟล์',
    'upload.more': '{name} +อีก {n} ไฟล์',

    'results.title': 'ผลการสแกน',
    'results.copyAll': 'คัดลอกทั้งหมด',
    'results.csv': 'ดาวน์โหลด CSV',
    'results.json': 'ดาวน์โหลด JSON',
    'results.clear': 'ล้างทั้งหมด',

    'search.placeholder': 'ค้นหารหัส/ข้อความที่สแกนแล้ว…',
    'search.clear': 'ล้างการค้นหา',
    'search.found': 'พบ **{found}** จาก {total} รายการที่ตรงกับ "**{q}**"',
    'search.none': 'ไม่พบผลลัพธ์ที่ตรงกับ "**{q}**"',

    'table.code': 'ผลรหัส / QR',
    'table.source': 'แหล่งที่มา',
    'table.time': 'เวลา',
    'table.note': 'หมายเหตุ',
    'table.delete': 'ลบ',
    'empty.title': 'ไม่พบผลลัพธ์ที่ตรงกัน',
    'empty.hint': 'ลองใช้คำค้นอื่น หรือล้างการค้นหาเพื่อดูผลลัพธ์ทั้งหมด',

    'source.kamera': 'กล้อง',
    'source.upload-gambar': 'อัปโหลดรูปภาพ',
    'source.upload-pdf': 'อัปโหลด PDF',

    'csv.no': 'ลำดับ',
    'csv.code': 'รหัส / QR',

    'toast.dup': '"{code}" ซ้ำ — มีอยู่ในรายการแล้ว ({source}) จึงไม่เพิ่มอีก',
    'toast.scanned': 'สแกน "{code}" สำเร็จ',
    'toast.cleared': 'ล้างรายการผลการสแกนแล้ว',
    'confirm.clear': 'ล้างผลการสแกนทั้ง {n} รายการ?',
    'toast.cameraDenied': 'เข้าถึงกล้องไม่ได้ โปรดอนุญาตการเข้าถึงกล้องในเบราว์เซอร์!',
    'toast.badFormat': 'ไม่รองรับรูปแบบไฟล์ "{name}"',
    'toast.uploadFail': 'ประมวลผลไฟล์ที่อัปโหลดไม่สำเร็จ',
    'toast.qrRead': 'อ่าน QR จาก "{name}" แล้ว → เพิ่มลงในรายการ',
    'toast.imageNoQr': 'ไม่พบ QR ในไฟล์ "{name}"',
    'toast.imageFail': 'ประมวลผลรูปภาพ "{name}" ไม่สำเร็จ',
    'toast.imageLoadFail': 'โหลดรูปภาพ "{name}" ไม่สำเร็จ',
    'toast.fileReadFail': 'อ่านไฟล์ "{name}" ไม่สำเร็จ',
    'toast.pdfNoQr': 'ไม่พบ QR ใน "{name}"',
    'toast.pdfFail': 'อ่าน PDF "{name}" ไม่สำเร็จ',
    'toast.copied': 'คัดลอก {n} รหัสไปยังคลิปบอร์ดแล้ว',
    'toast.copyFail': 'คัดลอกไปยังคลิปบอร์ดไม่สำเร็จ',
    'pdf.pageMeta': '{name} — หน้า {n}',

    'slide.dot': 'แสดงภาพที่ {i} จาก {n}',
    'slide.esPukpuk.caption': 'ระวังสติกเกอร์ QR ปลอมที่แปะทับ QR จริง ตรวจสอบเนื้อหาของ QR ก่อนโอนเงิน',
    'slide.esPukpuk.alt': 'ภาพประกอบการหลอกลวงด้วย QR ปลอม: สติกเกอร์ QR ปลอมแปะทับ QR ของร้าน Es PukPuk ทำให้ลูกค้าโอนเงินผิดบัญชี',
    'slide.wifiPalsu.caption': 'ระวัง QR "WiFi ฟรี" ปลอมในที่สาธารณะ ตรวจสอบเนื้อหา QR ก่อน อย่าสแกนมั่ว',
    'slide.wifiPalsu.alt': 'ภาพประกอบการหลอกลวงด้วย QR ปลอม: สติกเกอร์ QR "WiFi ฟรี" บนเสาสถานี ผู้ที่สแกนสูญเงิน 5,000,000 รูเปียห์',
    'slide.cekPaket.caption': 'ระวัง QR "เช็กพัสดุ" ปลอมที่พาไปไฟล์ .APK อันตราย อย่าติดตั้งแอปจากผลการสแกน',
    'slide.cekPaket.alt': 'ภาพประกอบการหลอกลวงด้วย QR ปลอม: QR "เช็กพัสดุ" ดาวน์โหลดไฟล์ .APK อันตราย โทรศัพท์ของผู้เสียหายถูกแฮก เงินใน m-banking ถูกดูด 10,000,000 รูเปียห์',
    'slide.dataBocor.caption': 'ระวัง QR "รับความช่วยเหลือและยืนยันตัวตน" ปลอมที่ขโมยข้อมูลไปกู้เงินออนไลน์ในชื่อคุณ อย่ากรอกข้อมูลส่วนตัว',
    'slide.dataBocor.alt': 'ภาพประกอบการหลอกลวงด้วย QR ปลอม: QR "รับความช่วยเหลือและยืนยันตัวตน" ขโมยข้อมูลส่วนตัว ผู้เสียหายถูกทวงหนี้เงินกู้ออนไลน์ที่ไม่เคยกู้'
  },

  // =====================================================================
  vi: {
    'lang.label': 'Ngôn ngữ',
    'header.desc': 'Xem và xác minh nội dung **mã QR** trước khi **xử lý hoặc giao dịch** để tránh bị **lừa đảo** do quét nhầm!',

    'mode.upload': 'Tải tệp lên',
    'mode.camera': 'Quét bằng camera',

    'camera.flashTitle': 'Bật/tắt đèn flash',
    'camera.hint': 'Hướng mã QR vào khung',
    'camera.off': 'Camera chưa bật',
    'camera.start': 'Bật camera',
    'camera.stop': 'Tắt camera',
    'camera.noFlash': 'Thiết bị này không hỗ trợ đèn flash',
    'camera.on': 'Camera đang bật — quét tự động và liên tục (quét nhiều mã)',

    'upload.title': 'Tải ảnh / PDF lên',
    'upload.hint': 'Hỗ trợ tải nhiều ảnh JPG/PNG hoặc PDF nhiều trang cùng lúc.',
    'upload.drop': 'Nhấp hoặc kéo thả tệp ảnh/PDF vào đây',
    'upload.processing': 'Đang xử lý tệp…',
    'upload.progress': 'Đã xử lý {done} / {total} tệp',
    'upload.more': '{name} +{n} tệp khác',

    'results.title': 'Kết quả quét',
    'results.copyAll': 'Sao chép tất cả',
    'results.csv': 'Tải CSV',
    'results.json': 'Tải JSON',
    'results.clear': 'Xóa tất cả',

    'search.placeholder': 'Tìm mã / văn bản đã quét…',
    'search.clear': 'Xóa tìm kiếm',
    'search.found': 'Tìm thấy **{found}** trong {total} kết quả khớp với "**{q}**"',
    'search.none': 'Không có kết quả nào khớp với "**{q}**"',

    'table.code': 'Nội dung mã / QR',
    'table.source': 'Nguồn',
    'table.time': 'Thời gian',
    'table.note': 'Ghi chú',
    'table.delete': 'Xóa',
    'empty.title': 'Không có kết quả phù hợp',
    'empty.hint': 'Hãy thử từ khóa khác hoặc xóa tìm kiếm để xem tất cả kết quả.',

    'source.kamera': 'Camera',
    'source.upload-gambar': 'Tải ảnh lên',
    'source.upload-pdf': 'Tải PDF lên',

    'csv.no': 'STT',
    'csv.code': 'Mã / QR',

    'toast.dup': '"{code}" bị trùng — đã có trong danh sách ({source}), không thêm lại',
    'toast.scanned': 'Đã quét thành công "{code}"',
    'toast.cleared': 'Đã xóa danh sách kết quả quét',
    'confirm.clear': 'Xóa tất cả {n} kết quả quét?',
    'toast.cameraDenied': 'Không truy cập được camera. Hãy cho phép truy cập camera trong trình duyệt!',
    'toast.badFormat': 'Định dạng tệp "{name}" không được hỗ trợ',
    'toast.uploadFail': 'Không xử lý được tệp đã tải lên',
    'toast.qrRead': 'Đã đọc mã QR từ "{name}" → đã thêm vào danh sách',
    'toast.imageNoQr': 'Không phát hiện mã QR trong tệp "{name}"',
    'toast.imageFail': 'Không xử lý được ảnh "{name}"',
    'toast.imageLoadFail': 'Không tải được ảnh "{name}"',
    'toast.fileReadFail': 'Không đọc được tệp "{name}"',
    'toast.pdfNoQr': 'Không phát hiện mã QR trong "{name}"',
    'toast.pdfFail': 'Không đọc được PDF "{name}"',
    'toast.copied': 'Đã sao chép {n} mã vào bộ nhớ tạm',
    'toast.copyFail': 'Không sao chép được vào bộ nhớ tạm',
    'pdf.pageMeta': '{name} — tr.{n}',

    'slide.dot': 'Hiển thị ảnh {i}/{n}',
    'slide.esPukpuk.caption': 'Cẩn thận tem mã QR giả dán đè lên mã QR thật. Hãy kiểm tra nội dung mã QR trước khi chuyển tiền.',
    'slide.esPukpuk.alt': 'Hình minh họa lừa đảo mã QR giả: tem mã QR giả dán đè lên mã QR của quán Es PukPuk khiến khách chuyển tiền nhầm',
    'slide.wifiPalsu.caption': 'Cẩn thận mã QR "WiFi miễn phí" giả ở nơi công cộng. Hãy xem nội dung mã QR trước, đừng quét bừa.',
    'slide.wifiPalsu.alt': 'Hình minh họa lừa đảo mã QR giả: tem mã QR "WiFi miễn phí" dán trên cột nhà ga, nạn nhân quét mã bị mất 5.000.000 Rp',
    'slide.cekPaket.caption': 'Cẩn thận mã QR "Tra cứu vận đơn" giả dẫn đến tệp .APK độc hại. Đừng cài ứng dụng từ kết quả quét.',
    'slide.cekPaket.alt': 'Hình minh họa lừa đảo mã QR giả: mã QR "Tra cứu vận đơn" tải tệp .APK độc hại, điện thoại nạn nhân bị xâm nhập và mất 10.000.000 Rp trong ngân hàng di động',
    'slide.dataBocor.caption': 'Cẩn thận mã QR "Nhận hỗ trợ & Xác minh" giả đánh cắp dữ liệu để vay tiền online dưới tên bạn. Đừng nhập thông tin cá nhân.',
    'slide.dataBocor.alt': 'Hình minh họa lừa đảo mã QR giả: mã QR "Nhận hỗ trợ & Xác minh" đánh cắp dữ liệu cá nhân, nạn nhân bị đòi khoản vay online chưa từng vay'
  },
  // =====================================================================
  ru: {
    'lang.label': 'Язык',
    'header.desc': 'Посмотрите содержимое и проверьте **QR-код** перед **любой операцией или платежом** — ошибка при сканировании может обернуться **мошенничеством**!',

    'mode.upload': 'Загрузить файл',
    'mode.camera': 'Сканировать камерой',

    'camera.flashTitle': 'Включить фонарик',
    'camera.hint': 'Наведите QR-код на рамку',
    'camera.off': 'Камера выключена',
    'camera.start': 'Включить камеру',
    'camera.stop': 'Выключить камеру',
    'camera.noFlash': 'Это устройство не поддерживает вспышку',
    'camera.on': 'Камера включена — сканирование идёт автоматически и непрерывно (мультисканирование)',

    'upload.title': 'Загрузить изображение / PDF',
    'upload.hint': 'Можно загрузить сразу несколько изображений JPG/PNG или многостраничных PDF.',
    'upload.drop': 'Нажмите или перетащите сюда файл изображения/PDF',
    'upload.processing': 'Обработка файлов…',
    'upload.progress': 'Обработано файлов: {done} из {total}',
    'upload.more': '{name} + ещё файлов: {n}',

    'results.title': 'Результаты сканирования',
    'results.copyAll': 'Копировать все',
    'results.csv': 'Скачать CSV',
    'results.json': 'Скачать JSON',
    'results.clear': 'Очистить',

    'search.placeholder': 'Поиск по отсканированным кодам / тексту…',
    'search.clear': 'Очистить поиск',
    'search.found': 'Найдено: **{found}** (всего результатов: {total}) по запросу «**{q}**»',
    'search.none': 'Нет результатов по запросу «**{q}**»',

    'table.code': 'Результат (код / QR)',
    'table.source': 'Источник',
    'table.time': 'Время',
    'table.note': 'Примечание',
    'table.delete': 'Удалить',
    'empty.title': 'Подходящих результатов нет',
    'empty.hint': 'Попробуйте другой запрос или очистите поиск, чтобы увидеть все результаты.',

    'source.kamera': 'Камера',
    'source.upload-gambar': 'Загрузка изображения',
    'source.upload-pdf': 'Загрузка PDF',

    'csv.no': '№',
    'csv.code': 'Код / QR',

    'toast.dup': '«{code}» — дубликат: уже есть в списке ({source}), повторно не добавлен',
    'toast.scanned': '«{code}» успешно отсканирован',
    'toast.cleared': 'Список результатов очищен',
    'confirm.clear': 'Очистить все результаты сканирования ({n})?',
    'toast.cameraDenied': 'Нет доступа к камере. Разрешите доступ к камере в браузере!',
    'toast.badFormat': 'Формат файла «{name}» не поддерживается',
    'toast.uploadFail': 'Не удалось обработать загруженные файлы',
    'toast.qrRead': 'QR прочитан из «{name}» → добавлен в список',
    'toast.imageNoQr': 'QR-код не найден в файле «{name}»',
    'toast.imageFail': 'Не удалось обработать изображение «{name}»',
    'toast.imageLoadFail': 'Не удалось загрузить изображение «{name}»',
    'toast.fileReadFail': 'Не удалось прочитать файл «{name}»',
    'toast.pdfNoQr': 'QR-код не найден в «{name}»',
    'toast.pdfFail': 'Не удалось прочитать PDF «{name}»',
    'toast.copied': 'Кодов скопировано в буфер обмена: {n}',
    'toast.copyFail': 'Не удалось скопировать в буфер обмена',
    'pdf.pageMeta': '{name} — стр. {n}',

    'slide.dot': 'Показать изображение {i} из {n}',
    'slide.esPukpuk.caption': 'Остерегайтесь поддельных QR-наклеек, приклеенных поверх настоящего кода. Проверьте содержимое QR, прежде чем переводить деньги.',
    'slide.esPukpuk.alt': 'Иллюстрация мошенничества с поддельным QR: поддельная QR-наклейка поверх QR-кода магазина Es PukPuk, из-за чего покупатель переводит деньги не тому получателю',
    'slide.wifiPalsu.caption': 'Остерегайтесь поддельных QR-кодов «Бесплатный Wi-Fi» в общественных местах. Сначала проверьте содержимое QR и не сканируйте вслепую.',
    'slide.wifiPalsu.alt': 'Иллюстрация мошенничества с поддельным QR: наклейка «Бесплатный Wi-Fi» на столбе станции; жертва, отсканировавшая её, потеряла со счёта Rp 5 000 000',
    'slide.cekPaket.caption': 'Остерегайтесь поддельных QR-кодов «Отследить посылку», которые ведут на вредоносный .APK-файл. Никогда не устанавливайте приложения по результату сканирования.',
    'slide.cekPaket.alt': 'Иллюстрация мошенничества с поддельным QR: наклейка «Отследить посылку» скачивает вредоносный .APK-файл, телефон жертвы взломан, с мобильного банка списано Rp 10 000 000',
    'slide.dataBocor.caption': 'Остерегайтесь поддельных QR-кодов «Получить помощь и пройти верификацию», которые крадут ваши данные, чтобы оформить онлайн-займы на ваше имя. Не вводите личные данные.',
    'slide.dataBocor.alt': 'Иллюстрация мошенничества с поддельным QR: QR «Получить помощь и пройти верификацию» крадёт персональные данные, а жертве выставляют счёт по онлайн-займу, который она не оформляла'
  }
}
