// =====================================================
// LANGKAH 1: Ganti ID spreadsheet kamu di bawah ini
// Cara ambil ID: buka spreadsheet kamu, lihat URL-nya
// https://docs.google.com/spreadsheets/d/[ID_ADA_DI_SINI]/edit
// =====================================================
const SPREADSHEET_ID = '1K8HIjF5GssQurJ6qFLK2SJY4mZn3e2ej04jhejiaoqQ';

// =====================================================
// LANGKAH 2: Jalankan fungsi cekKoneksi() dulu
// Pilih "cekKoneksi" di dropdown lalu klik Run
// Kalau muncul "BERHASIL" di log, lanjut ke deploy
// =====================================================
function cekKoneksi() {
  try {
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    Logger.log('✅ BERHASIL terhubung ke: ' + ss.getName());
  } catch(err) {
    Logger.log('❌ GAGAL: ' + err.message);
    Logger.log('Pastikan ID spreadsheet sudah benar!');
  }
}

// =====================================================
// Fungsi utama - menerima data pesanan dari website
// =====================================================
function doPost(e) {
  try {
    // Bisa terima JSON langsung atau dari FormData
    let data;
    if (e.postData.type === 'application/json') {
      data = JSON.parse(e.postData.contents);
    } else {
      // Dari FormData
      data = JSON.parse(e.parameter.data);
    }
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    let sheet = ss.getSheetByName('Pesanan');

    // Buat sheet "Pesanan" otomatis kalau belum ada
    if (!sheet) {
      sheet = ss.insertSheet('Pesanan');

      // Buat baris header sesuai urutan
      sheet.appendRow([
        'Tanggal',
        'Nama',
        'WhatsApp',
        'Produk Dipesan',
        'Pengiriman',
        'Alamat',
        'Catatan'
      ]);

      // Styling header
      const header = sheet.getRange(1, 1, 1, 7);
      header.setBackground('#1a5c2a');
      header.setFontColor('#ffffff');
      header.setFontWeight('bold');
      header.setHorizontalAlignment('center');

      // Lebar kolom
      sheet.setColumnWidth(1, 170); // Tanggal
      sheet.setColumnWidth(2, 150); // Nama
      sheet.setColumnWidth(3, 150); // WhatsApp
      sheet.setColumnWidth(4, 300); // Produk Dipesan
      sheet.setColumnWidth(5, 150); // Pengiriman
      sheet.setColumnWidth(6, 200); // Alamat
      sheet.setColumnWidth(7, 200); // Catatan

      sheet.setFrozenRows(1);
    }

    // Simpan data pesanan sesuai urutan header
    sheet.appendRow([
      data.tanggal,
      data.nama,
      data.whatsapp,
      data.produk,
      data.pengiriman,
      data.alamat,
      data.catatan
    ]);

    // Tambah border di baris baru
    const barisBaru = sheet.getLastRow();
    sheet.getRange(barisBaru, 1, 1, 7).setBorder(true, true, true, true, true, true);

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'success' }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch(err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', pesan: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  // Kalau ada parameter data, simpan ke spreadsheet
  if (e && e.parameter && e.parameter.nama) {
    try {
      const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
      let sheet = ss.getSheetByName('Pesanan');

      if (!sheet) {
        sheet = ss.insertSheet('Pesanan');
        sheet.appendRow(['Tanggal', 'Nama', 'WhatsApp', 'Produk Dipesan', 'Pengiriman', 'Alamat', 'Catatan']);

        const header = sheet.getRange(1, 1, 1, 7);
        header.setBackground('#1a5c2a');
        header.setFontColor('#ffffff');
        header.setFontWeight('bold');
        header.setHorizontalAlignment('center');

        sheet.setColumnWidth(1, 170);
        sheet.setColumnWidth(2, 150);
        sheet.setColumnWidth(3, 150);
        sheet.setColumnWidth(4, 300);
        sheet.setColumnWidth(5, 150);
        sheet.setColumnWidth(6, 200);
        sheet.setColumnWidth(7, 200);
        sheet.setFrozenRows(1);
      }

      sheet.appendRow([
        e.parameter.tanggal,
        e.parameter.nama,
        e.parameter.whatsapp,
        e.parameter.produk,
        e.parameter.pengiriman,
        e.parameter.alamat,
        e.parameter.catatan
      ]);

      const barisBaru = sheet.getLastRow();
      sheet.getRange(barisBaru, 1, 1, 7).setBorder(true, true, true, true, true, true);

      return ContentService
        .createTextOutput('OK')
        .setMimeType(ContentService.MimeType.TEXT);

    } catch(err) {
      return ContentService
        .createTextOutput('ERROR: ' + err.message)
        .setMimeType(ContentService.MimeType.TEXT);
    }
  }

  return ContentService
    .createTextOutput('Apps Script Toko Bu Payakun aktif ✅')
    .setMimeType(ContentService.MimeType.TEXT);
}
