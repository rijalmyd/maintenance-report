import { formatDateID } from "./formatDate";
import { getSignatureByUsername } from './imageSignature';

export function generateVehicleHTML(data: any) {
  // Format Tanggal Indonesia (misal: RABU, 29 OKTOBER 2025)
  const dateObj = new Date(data.createdAt);
  const dateString = dateObj.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).toUpperCase();

  const shortDate = dateObj
    .toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "long",
      year: "2-digit",
    })
    .toUpperCase()
    .replace(/ /g, "-"); // Format: 29-OKTOBER-25

  const kirDueDateObj = new Date(data.asset?.vehicle?.kir_due_date);
  const kirShortDate = kirDueDateObj
    .toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "long",
      year: "2-digit",
    })
    .toUpperCase()
    .replace(/ /g, "-");

  const stnkDueDateObj = new Date(data.asset?.vehicle?.stnk_due_date);
  const stnkShortDate = stnkDueDateObj
    .toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "long",
      year: "2-digit",
    })
    .toUpperCase()
    .replace(/ /g, "-");

  const sparepartsHTML = data.spareparts.length
    ? data.spareparts
      .map((item: any) => {
        return `
          <div>
            ${item.sparepart.code} - ${item.sparepart.name}
            (${item.total} ${item.sparepart.unit})
          </div>
        `;
      })
      .join("")
    : "<div>Tidak ada sparepart</div>";

  const galleryImages = data.images.slice(0, 3);
  const footerImage = data.asset_image_url;

  return `
  <!DOCTYPE html>
  <html>
    <head>
      <meta charset="UTF-8" />
      <style>
        @page { margin: 0; }
        body {
          font-family: Arial, sans-serif;
          font-size: 11px;
          line-height: 1.3;
          padding: 20px;
          color: #000;
          max-width: 800px;
          margin: 0 auto;
        }

        /* ======================= */
        /*  TABLE-CLEAN (NO BORDER) */
        /* ======================= */
        .table-clean {
          width: 100%;
          border-collapse: collapse;
        }

        .table-clean td {
          border: none !important;
          padding: 2px 0;
          font-size: 10px;
        }

        .table-clean td.label {
          width: 180px;
          text-align: left;
          padding-right: 10px;
          white-space: nowrap;
        }

        .table-clean td.separator {
          width: 10px;
          text-align: center;
        }

        .table-clean td.value {
          width: auto;
          text-align: left;
        }

        /* Utility Classes */
        .bold { font-weight: bold; }
        .center { text-align: center; }
        .uppercase { text-transform: uppercase; }
        .w-100 { width: 100%; }
        
        /* Table Styles */
        table {
          width: 100%;
          border-collapse: collapse;
          margin-bottom: 5px;
        }
        td, th {
          border: 1px solid black;
          padding: 4px 2px;
          vertical-align: top;
          font-size: 10px;
        }

        /* Header Specifics */
        .header-table td { padding: 0; border: 1px solid black; }
        .logo-cell { width: 100px; text-align: center; vertical-align: middle; padding: 5px; }
        .title-cell { text-align: center; vertical-align: middle; }
        .meta-table { width: 100%; border: none; margin: 0; }
        .meta-table td { border: none; border-bottom: 1px solid black; border-left: 1px solid black; padding: 2px 2px; font-size: 10px; }
        .meta-table tr:last-child td { border-bottom: none; }

        /* Main Title */
        h1.main-title {
          text-align: center;
          text-decoration: underline;
          font-size: 14px;
          font-weight: bold;
          margin: 12px 0;
          text-transform: uppercase;
        }

        /* Sections */
        .section-box {
          border: 1px solid black;
          margin-bottom: -1px;
          padding: 5px;
        }
        
        .section-header {
          font-weight: bold;
          text-decoration: underline;
          margin-bottom: 5px;
          display: inline-block;
        }

        /* Lists */
        ol, ul { margin: 5px 0 5px 20px; padding: 0; }
        li { margin-bottom: 2px; }

        /* Image Gallery */
        .date-badge {
          background: linear-gradient(to bottom, #e0e0e0, #bdbdbd);
          border: 1px solid black;
          padding: 5px 16px;
          font-weight: bold;
          font-size: 12px;
          text-align: center;
          width: fit-content;
          margin: 8px auto;
          box-shadow: 2px 2px 5px rgba(0,0,0,0.3);
          border-radius: 4px;
        }

       .gallery-container {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 12px;
            padding: 10px 0;
        }

        .photo-frame {
            background-color: white;
            padding: 0;
            border: 4px solid #FFD700;
            box-shadow: 3px 3px 5px rgba(0,0,0,0.4);
            width: 100%;
            height: 140px;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .photo-frame img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }

        /* Footer / Signatures */
        .footer-container {
          display: flex;
          justify-content: space-between;
          margin-top: 10px;
          gap: 15px;
        }

        .signature-table {
          width: 100%;
          border: 1px solid black;
        }
        
        .signature-header {
          background-color: #FFFF00;
          font-weight: bold;
          text-align: center;
          padding: 5px;
          border-bottom: 1px solid black;
        }

        .signature-box {
          height: 80px;
          text-align: center;
          vertical-align: bottom;
        }
        
        .signature-box img {
           display: block;
           margin: 0 auto 5px auto;
           max-height: 60px; /* Batasi tinggi TTD agar tidak merusak layout */
           width: auto;
         }
        
        .footer-image-frame {
           border: 4px solid #FFD700;
           box-shadow: 3px 3px 5px rgba(0,0,0,0.4);
           width: 160px;
           height: 200px;
           overflow: hidden;
        }
        
        .footer-image-frame img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }
      </style>
    </head>

    <body>

      <table class="header-table">
        <tr>
          <td class="logo-cell" rowspan="2">
             <img src="data:image/jpeg;base64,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rrwEvhexe4SGW4126S3aNTtLSeRkysFDZ4XkqQORigR8uUqRyTSLDFGzu7BVVRksTwAB3Nfqf8L/APgjr4V026hv/i98UrvWVjmcvp+jWv2WOSPYQgMzlnzuwxwo4GP9qvsL4T/sq/s//BS3hX4f/DPSLW8iihjbUbiH7TeSGJt6uZpMsG3/ADErtGQvACqACufjN8Kv2Gf2nPjBHHd+Gvhne2GnzRyul/rP+g27eW4RlBk+YtuJGAOdrf3a+8/gz/wSL+GPhW7t9Y+MHi668YTxbi2nWsbWlmWWdWjYsGMjAxqVZTgfvGwflU19/wBFAXOb8C/DfwH8MdHTw/4B8KadodhGu0RWkIXK73cKW+8wDSPgE4XcQMDiukoooEFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFV9Q0/T9Ws5dO1Sxt7y0uF2SwXESyRyL6MrAgj61YooA8d8afsefsw/EC6e+8UfBLwxNcyR+W81ra/Y3Ybi2S1uUJbLH5vvc9a8F8Wf8Ej/wBmXWreb/hG9W8Y+HLluYWh1GO5iTrwyTRszLz/AHwflHPXP25RQB+ZHiz/AIIyuF87wL8dgzbgPs+raJgY7nzYpT37eX368c+aeIf+CQH7RmnQy3Gg+NPAerrHuKw/bLq3mkGcKFDQFMkcnc4A6ZNfsFRQO7PxD1L/AIJf/tkWGfsvgHS9Rwm4fZtfsxk8/KPNkTnj2HPWua1b/gnn+2ZosAuLz4G6i6tn5bTVNPu2GMfwwXDHv6V+8NFAczPwF/4Yf/a2/wCiC+Kf/Adf/iqP+GH/ANrT/ogvir/wHX/4qv36ooC5+DGj/wDBP39sbXmdbD4GatGUGT9svbOz/IzzID17V0+nf8Ewf2yb5kW6+HWnafu6m51+xYJ8uefKlY9eOM8+3NfuBRQFz8cvDv8AwSJ/aa1aLz9a8ReBNEXLL5M+o3E03GMNiKBkwf8Afzx0r03wr/wRl1SS4Mnjj46WsMCuMQ6TorSPIvf95LKoQ9h8j/pg/qBRQFz4W8J/8Ehf2d9IhLeKvFnjPxBcFs/8fUNpCFwRgIkZbOTknf2HA5z7p4M/Yc/ZQ8ByWlxonwT0Ce5sgfLn1JHv3YlNpZvtDOCcc9MAkkYNe60UCKWk6Lo3h+z/ALP0HSLLTbXcZPItLdIY9x6ttUAZPrV2iigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAP/2Q=="
                  width="80" height="80" alt="Logo PT AAU" />
          </td>
          
          <td class="title-cell">
            <div style="font-size: 14px; font-weight: bold;">PT.ADITYA ANDHIKA UTAMA</div>
            <div style="font-size: 14px; font-weight: bold; margin-top: 5px;">LAPORAN KEGIATAN</div>
          </td>

          <td style="width: 250px; padding:0;">
            <table class="meta-table">
              <tr>
                <td width="100">No. Dokumen</td>
                <td>: ${data.record_number}</td>
              </tr>
              <tr>
                <td>Tanggal Kegiatan</td>
                <td>: ${shortDate}</td>
              </tr>
              <tr>
                <td>Revisi</td>
                <td>: </td>
              </tr>
            </table>
          </td>
        </tr>

        <tr>
          <td style="padding: 5px; font-weight: bold; vertical-align: middle; border-right: 1px solid black;">
            &nbsp; Departemen &nbsp; : HSE
          </td>
          <td style="padding:0;">
             <table class="meta-table">
              <tr>
                <td width="100">Tanggal Revisi</td>
                <td>: -</td>
              </tr>
              <tr>
                <td>Halaman</td>
                <td>: 1</td>
              </tr>
            </table>
          </td>
        </tr>
      </table>

      <h1 class="main-title">LAPORAN KEGIATAN SERVICE KENDARAAN</h1>

      <div style="border: 1px solid black;">

        <!-- =========================== -->
        <!-- A. TUJUAN -->
        <!-- =========================== -->
       <div class="section-box" style="border: none; border-bottom: 1px solid black;">
          <span class="section-header">A. Tujuan Kegiatan :</span>
          <div style="font-size: 10px; margin-bottom: 5px;">
            Untuk menjaga performa, keamanan, dan keandalan kendaraan agar tetap optimal. Berikut adalah beberapa tujuan spesifik dari kegiatan service kendaraan:
          </div>
          
          <ol style="column-count: 2; column-gap: 20px; margin: 0 0 5px 20px; font-size: 10px;">
            <li><span class="bold">Memastikan Keamanan Berkendara</span></li>
            <li><span class="bold">Memperpanjang Umur Pakai Kendaraan</span></li>
            <li><span class="bold">Mengoptimalkan Performa Kendaraan</span></li>
            <li><span class="bold">Mencegah Kerusakan yang Lebih Parah</span></li>
            <li><span class="bold">Memenuhi Standar Emisi</span></li>
            <li><span class="bold">Menjaga Nilai Jual Kendaraan</span></li>
            <li><span class="bold">Menghemat Biaya Operasional</span></li>
            <li><span class="bold">Memastikan Kenyamanan Berkendara</span></li>
            <li><span class="bold">Memenuhi Kewajiban Garansi</span></li>
            <li><span class="bold">Mencegah Gangguan di Jalan</span></li>
          </ol>

          <div style="font-size: 10px;">
            Dengan melakukan service kendaraan secara berkala, pengguna dapat menikmati kendaraan yang aman, nyaman, dan andal dalam jangka panjang.
          </div>
        </div>

        <!-- =========================== -->
        <!-- B. PENANGGUNG JAWAB -->
        <!-- =========================== -->
        <div class="section-box" style="border: none; border-bottom: 1px solid black;">
          <span class="section-header">B. Penanggung Jawab Kegiatan :</span>
          <ul style="font-size: 10px; margin: 0 0 5px 20px; padding: 0;">
            <li>Petugas Safety</li>
            <li>TEAM Mekanik</li>
            <li>Direktur & Koordinator Safety</li>
          </ul>
        </div>

        <!-- =========================== -->
        <!-- C. PPE -->
        <!-- =========================== -->
        <div class="section-box" style="border: none; border-bottom: 1px solid black;">
          <span class="section-header">C. Peralatan Pelindung Diri (PPE) :</span>
          <div>APD</div>
        </div>

        <!-- =========================== -->
        <!-- D. DATA KENDARAAN (REVISED) -->
        <!-- =========================== -->
        <div class="section-box" style="border: none; border-bottom: 1px solid black;">
           <div style="display: flex; gap: 24px; align-items: flex-start;">
              <div style="flex: 1;">
                <span class="section-header">D. Data Kendaraan :</span>
                <table class="table-clean">
                    <tr>
                        <td class="label">Nomor Plat</td>
                        <td class="separator">:</td>
                        <td class="value">${data.asset?.vehicle?.license_plate}</td>
                    </tr>
                    <tr>
                        <td class="label">Kilometer</td>
                        <td class="separator">:</td>
                        <td class="value">${data.km_asset} KM</td>
                    </tr>
                    <tr>
                        <td class="label">Nomor Rangka</td>
                        <td class="separator">:</td>
                        <td class="value">${data.asset?.vehicle?.frame_number}</td>
                    </tr>
                    <tr>
                        <td class="label">Nomor Mesin</td>
                        <td class="separator">:</td>
                        <td class="value">${data.asset?.vehicle?.engine_number}</td>
                    </tr>
                </table>
              </div>
              <div style="flex: 1;">
              <span class="section-header"></span>
              <table class="table-clean">
                  <tr>
                      <td class="label">Tanggal Akhir STNK</td>
                      <td class="separator">:</td>
                      <td class="value">${stnkShortDate}</td>
                  </tr>
                  <tr>
                      <td class="label">Tanggal Akhir KIR</td>
                      <td class="separator">:</td>
                      <td class="value">${kirShortDate}</td>
                  </tr>
                  <tr>
                      <td class="label">Catatan</td>
                      <td class="separator">:</td>
                      <td class="value">${data.asset?.vehicle?.notes}</td>
                  </tr>
              </table>
              </div>
           </div>
        </div>

        <!-- =========================== -->
        <!-- E. DATA DRIVER (REVISED) -->
        <!-- =========================== -->
        <div class="section-box" style="border: none; border-bottom: 1px solid black;">
          <div style="display: flex; gap: 24px; align-items: flex-start;">

            <!-- KIRI -->
            <div style="flex: 1;">
              <span class="section-header">E. Data Driver :</span>
              <table class="table-clean">
                <tr>
                  <td class="label">Nomor Driver</td>
                  <td class="separator">:</td>
                  <td class="value">${data.driver?.driver_number}</td>
                </tr>
                <tr>
                  <td class="label">Nama Driver</td>
                  <td class="separator">:</td>
                  <td class="value">${data.driver?.name}</td>
                </tr>
                <tr>
                  <td class="label">Nomor HP</td>
                  <td class="separator">:</td>
                  <td class="value">${data.driver?.phone}</td>
                </tr>
                  <tr>
                  <td class="label">Tanggal Kadaluarsa SIM</td>
                  <td class="separator">:</td>
                  <td class="value">
                    ${formatDateID(data.driver?.sim_due_date) ?? "-"}
                  </td>
                </tr>
              </table>
            </div>

            <!-- KANAN -->
            <div style="flex: 1;">
              <span class="section-header">F. Kegiatan :</span>
              <table class="table-clean">
                <tr>
                  <td class="label">Keluhan</td>
                  <td class="separator">:</td>
                  <td class="value">${data.complaint}</td>
                </tr>
                <tr>
                  <td class="label">Catatan Perbaikan</td>
                  <td class="separator">:</td>
                  <td class="value">${data.repair_notes}</td>
                </tr>
                <tr>
                  <td class="label">Spareparts</td>
                  <td class="separator">:</td>
                  <td class="value">${sparepartsHTML}</td>
                </tr>
              </table>
            </div>

          </div>
        </div>


        <!-- =========================== -->
        <!-- F. KEGIATAN -->
        <!-- =========================== -->

        <!-- =========================== -->
        <!-- G. DOKUMENTASI -->
        <!-- =========================== -->
        <div class="section-box" style="border: none; border-bottom: 1px solid black; min-height: 200px;">
          <span class="section-header">G. Dokumentasi Kegiatan:</span>
          
          <div class="date-badge">${dateString}</div>

          <div class="gallery-container">
            ${galleryImages
      .map(
        (img: any) => `
              <div class="photo-frame">
                <img src="${img.url}" />
              </div>
            `
      )
      .join("")}

            ${galleryImages.length === 0
      ? '<div style="padding:20px; text-align:center;">Tidak ada dokumentasi foto</div>'
      : ""
    }
          </div>
        </div>

        <!-- =========================== -->
        <!-- H. LOKASI -->
        <!-- =========================== -->
        <div class="section-box" style="border: none;">
          <span class="section-header">H. Lokasi Kegiatan :</span>
          <div>${data.location ?? "Warehouse"}</div>
        </div>

      </div>

      <!-- =========================== -->
      <!-- FOOTER (TTD + FOTO) -->
      <!-- =========================== -->
      <div class="footer-container">
        
        <div style="flex: 1;">
          <table class="signature-table">
            <thead>
              <tr>
                <th class="signature-header" style="width: 33%;">Dilakukan oleh :</th>
                <th class="signature-header" style="width: 33%;">Dilaporkan oleh :</th>
                <th class="signature-header" style="width: 33%;">Disetujui oleh :</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="signature-box">
                  <img src="${getSignatureByUsername(data.done_by)}"/>
                  <span class="bold" style="text-decoration: underline;">${data.done_by
    }</span><br>
                  (Mekanik)
                </td>
                <td class="signature-box">
                  <img src="${getSignatureByUsername(data.user?.fullname)}"/>
                  <span class="bold" style="text-decoration: underline;">${data.user?.fullname}</span><br>
                  (${data.user?.role})
                </td>
                <td class="signature-box">
                  <img src="${getSignatureByUsername('aditya')}"/>
                  <span class="bold" style="text-decoration: underline;">Aditya Putra</span><br>
                  (Direktur & Koordinator safety)
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        ${footerImage
      ? `
        <div class="footer-image-frame">
          <img src="${footerImage}" />
        </div>
        `
      : ""
    }

      </div>

    </body>
  </html>
  `;
}

export function generateChassisHTML(data: any) {
  // Format Tanggal Indonesia (misal: RABU, 29 OKTOBER 2025)
  const dateObj = new Date(data.createdAt);
  const dateString = dateObj.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).toUpperCase();

  const shortDate = dateObj
    .toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "long",
      year: "2-digit",
    })
    .toUpperCase()
    .replace(/ /g, "-"); // Format: 29-OKTOBER-25

  const kirDueDateObj = new Date(data.asset?.chassis?.kir_due_date);
  const kirShortDate = kirDueDateObj
    .toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "long",
      year: "2-digit",
    })
    .toUpperCase()
    .replace(/ /g, "-");

  const sparepartsHTML = data.spareparts.length
    ? data.spareparts
      .map((item: any) => {
        return `
          <div>
            ${item.sparepart.code} - ${item.sparepart.name}
            (${item.total} ${item.sparepart.unit})
          </div>
        `;
      })
      .join("")
    : "<div>Tidak ada sparepart</div>";

  const galleryImages = data.images.slice(0, 3);
  const footerImage = data.asset_image_url;

  return `
  <!DOCTYPE html>
  <html>
    <head>
      <meta charset="UTF-8" />
      <style>
        @page { margin: 0; }
        body {
          font-family: Arial, sans-serif;
          font-size: 11px;
          line-height: 1.3;
          padding: 20px;
          color: #000;
          max-width: 800px;
          margin: 0 auto;
        }

        .table-clean {
          width: 100%;
          border-collapse: collapse;
        }

        .table-clean td {
          border: none !important;
          padding: 2px 0;
          font-size: 10px;
        }

        .table-clean td.label {
          width: 140px;
          text-align: left;
          padding-right: 5px;
          white-space: nowrap;
        }

        .table-clean td.separator {
          width: 10px;
          text-align: center;
        }

        .table-clean td.value {
          width: auto;
          text-align: left;
        }

        .bold { font-weight: bold; }
        .uppercase { text-transform: uppercase; }
        
        table {
          width: 100%;
          border-collapse: collapse;
          margin-bottom: 5px;
        }
        td, th {
          border: 1px solid black;
          padding: 4px 2px;
          vertical-align: top;
          font-size: 10px;
        }

        .header-table td { padding: 0; border: 1px solid black; }
        .logo-cell { width: 100px; text-align: center; vertical-align: middle; padding: 5px; }
        .title-cell { text-align: center; vertical-align: middle; }
        .meta-table { width: 100%; border: none; margin: 0; }
        .meta-table td { border: none; border-bottom: 1px solid black; border-left: 1px solid black; padding: 2px 2px; font-size: 10px; }
        .meta-table tr:last-child td { border-bottom: none; }

        h1.main-title {
          text-align: center;
          text-decoration: underline;
          font-size: 14px;
          font-weight: bold;
          margin: 12px 0;
          text-transform: uppercase;
        }

        .section-box {
          border: 1px solid black;
          margin-bottom: -1px;
          padding: 5px;
        }
        
        .section-header {
          font-weight: bold;
          text-decoration: underline;
          margin-bottom: 5px;
          display: inline-block;
        }

        ol, ul { margin: 5px 0 5px 20px; padding: 0; }
        li { margin-bottom: 2px; }

        .date-badge {
          background: linear-gradient(to bottom, #e0e0e0, #bdbdbd);
          border: 1px solid black;
          padding: 5px 16px;
          font-weight: bold;
          font-size: 12px;
          text-align: center;
          width: fit-content;
          margin: 8px auto;
          box-shadow: 2px 2px 5px rgba(0,0,0,0.3);
          border-radius: 4px;
        }

       .gallery-container {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 12px;
            padding: 10px 0;
        }

        .photo-frame {
            background-color: white;
            padding: 0;
            border: 4px solid #FFD700;
            box-shadow: 3px 3px 5px rgba(0,0,0,0.4);
            width: 100%;
            height: 140px;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .photo-frame img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }

        .footer-container {
          display: flex;
          justify-content: space-between;
          margin-top: 10px;
          gap: 15px;
        }

        .signature-table {
          width: 100%;
          border: 1px solid black;
        }
        
        .signature-header {
          background-color: #FFFF00;
          font-weight: bold;
          text-align: center;
          padding: 5px;
          border-bottom: 1px solid black;
        }

        .signature-box {
          height: 80px;
          text-align: center;
          vertical-align: bottom;
        }
        
        .signature-box img {
           display: block;
           margin: 0 auto 5px auto;
           max-height: 60px; /* Batasi tinggi TTD agar tidak merusak layout */
           width: auto;
         }
        
        .footer-image-frame {
           border: 4px solid #FFD700;
           box-shadow: 3px 3px 5px rgba(0,0,0,0.4);
           width: 160px;
           height: 200px;
           overflow: hidden;
        }
        
        .footer-image-frame img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }
      </style>
    </head>

    <body>

      <table class="header-table">
        <tr>
          <td class="logo-cell" rowspan="2">
             <img src="https://www.pt-aau.com/wp-content/uploads/2025/05/logo-circle.png"
                  width="80" height="80" alt="Logo PT AAU" />
          </td>
          
          <td class="title-cell">
            <div style="font-size: 14px; font-weight: bold;">PT.ADITYA ANDHIKA UTAMA</div>
            <div style="font-size: 14px; font-weight: bold; margin-top: 5px;">LAPORAN KEGIATAN</div>
          </td>

          <td style="width: 250px; padding:0;">
            <table class="meta-table">
              <tr>
                <td width="100">No. Dokumen</td>
                <td>: ${data.record_number}</td>
              </tr>
              <tr>
                <td>Tanggal Kegiatan</td>
                <td>: ${shortDate}</td>
              </tr>
              <tr>
                <td>Revisi</td>
                <td>: </td>
              </tr>
            </table>
          </td>
        </tr>

        <tr>
          <td style="padding: 5px; font-weight: bold; vertical-align: middle; border-right: 1px solid black;">
            &nbsp; Departemen &nbsp; : HSE
          </td>
          <td style="padding:0;">
             <table class="meta-table">
              <tr>
                <td width="100">Tanggal Revisi</td>
                <td>: -</td>
              </tr>
              <tr>
                <td>Halaman</td>
                <td>: 1</td>
              </tr>
            </table>
          </td>
        </tr>
      </table>

      <h1 class="main-title">LAPORAN KEGIATAN SERVICE CHASSIS</h1>

      <div style="border: 1px solid black;">

        <div class="section-box" style="border: none; border-bottom: 1px solid black;">
          <span class="section-header">A. Tujuan Kegiatan :</span>
          <div style="font-size: 10px; margin-bottom: 5px;">
            Untuk menjaga performa, keamanan, dan keandalan chassis agar tetap optimal. Berikut adalah beberapa tujuan spesifik dari kegiatan service chassis:
          </div>
          
          <ol style="column-count: 2; column-gap: 20px; margin: 0 0 5px 20px; font-size: 10px;">
            <li><span class="bold">Memastikan Keamanan Berkendara</span></li>
            <li><span class="bold">Memperpanjang Umur Pakai Chassis</span></li>
            <li><span class="bold">Mengoptimalkan Performa Chassis</span></li>
            <li><span class="bold">Mencegah Kerusakan yang Lebih Parah</span></li>
            <li><span class="bold">Memenuhi Standar Emisi</span></li>
            <li><span class="bold">Menjaga Nilai Jual Chassis</span></li>
            <li><span class="bold">Menghemat Biaya Operasional</span></li>
            <li><span class="bold">Memastikan Kenyamanan Berkendara</span></li>
            <li><span class="bold">Memenuhi Kewajiban Garansi</span></li>
            <li><span class="bold">Mencegah Gangguan di Jalan</span></li>
          </ol>
        </div>

        <div class="section-box" style="border: none; border-bottom: 1px solid black;">
          <span class="section-header">B. Penanggung Jawab Kegiatan :</span>
          <ul style="font-size: 10px; margin: 0 0 5px 20px; padding: 0;">
            <li>Petugas Safety</li>
            <li>TEAM Mekanik</li>
            <li>Direktur & Koordinator Safety</li>
          </ul>
        </div>

        <div class="section-box" style="border: none; border-bottom: 1px solid black;">
          <span class="section-header">C. Peralatan Pelindung Diri (PPE) :</span>
          <div style="font-size: 10px;">APD</div>
        </div>

        <div class="section-box" style="border: none; border-bottom: 1px solid black;">
           <div style="display: flex; gap: 24px; align-items: flex-start;">
              <div style="flex: 1;">
                <span class="section-header">D. Data Chassis :</span>
                <table class="table-clean">
                    <tr>
                        <td class="label">Nama Chassis</td>
                        <td class="separator">:</td>
                        <td class="value">${data.asset?.name}</td>
                    </tr>
                    <tr>
                        <td class="label">Nomor Chassis</td>
                        <td class="separator">:</td>
                        <td class="value">${data.asset?.chassis?.chassis_number}</td>
                    </tr>
                    <tr>
                        <td class="label">Jenis Chassis</td>
                        <td class="separator">:</td>
                        <td class="value">${data.asset?.chassis?.chassis_type}</td>
                    </tr>
                    <tr>
                        <td class="label">Kilometer</td>
                        <td class="separator">:</td>
                        <td class="value">${data.km_asset} KM</td>
                    </tr>
                </table>
              </div>
              <div style="flex: 1;">
              <table class="table-clean" style="margin-top: 18px;">
                  <tr>
                      <td class="label">Jumlah Axle</td>
                      <td class="separator">:</td>
                      <td class="value">${data.asset?.chassis?.axle_count}</td>
                  </tr>
                  <tr>
                      <td class="label">Nomor KIR</td>
                      <td class="separator">:</td>
                      <td class="value">${data.asset?.chassis?.no_kir}</td>
                  </tr>
                  <tr>
                      <td class="label">Tanggal Akhir KIR</td>
                      <td class="separator">:</td>
                      <td class="value">${kirShortDate}</td>
                  </tr>
                  <tr>
                      <td class="label">Catatan</td>
                      <td class="separator">:</td>
                      <td class="value">${data.asset?.chassis?.notes || "-"}</td>
                  </tr>
              </table>
              </div>
           </div>
        </div>

        <div class="section-box" style="border: none; border-bottom: 1px solid black;">
          <div style="display: flex; gap: 24px; align-items: flex-start;">
            <div style="flex: 1;">
              <span class="section-header">E. Data Driver :</span>
              <table class="table-clean">
                <tr>
                  <td class="label">Nomor Driver</td>
                  <td class="separator">:</td>
                  <td class="value">${data.driver?.driver_number}</td>
                </tr>
                <tr>
                  <td class="label">Nama Driver</td>
                  <td class="separator">:</td>
                  <td class="value">${data.driver?.name}</td>
                </tr>
                <tr>
                  <td class="label">Nomor HP</td>
                  <td class="separator">:</td>
                  <td class="value">${data.driver?.phone}</td>
                </tr>
                 <tr>
                  <td class="label">Tanggal Kadaluarsa SIM</td>
                  <td class="separator">:</td>
                  <td class="value">
                    ${formatDateID(data.driver?.sim_due_date) ?? "-"}
                  </td>
                </tr>
              </table>
            </div>

            <div style="flex: 1;">
              <span class="section-header">F. Kegiatan :</span>
              <table class="table-clean">
                <tr>
                  <td class="label">Keluhan</td>
                  <td class="separator">:</td>
                  <td class="value">${data.complaint}</td>
                </tr>
                <tr>
                  <td class="label">Catatan Perbaikan</td>
                  <td class="separator">:</td>
                  <td class="value">${data.repair_notes}</td>
                </tr>
                <tr>
                  <td class="label">Sparepart</td>
                  <td class="separator">:</td>
                  <td class="value">${sparepartsHTML}</td>
                </tr>
              </table>
            </div>
          </div>
        </div>

        <div class="section-box" style="border: none; border-bottom: 1px solid black; min-height: 200px;">
          <span class="section-header">G. Dokumentasi Kegiatan:</span>
          <div class="date-badge">${dateString}</div>
          <div class="gallery-container">
            ${galleryImages.map((img: any) => `
              <div class="photo-frame">
                <img src="${img.url}" />
              </div>
            `).join("")}
            ${galleryImages.length === 0 ? '<div style="padding:20px; text-align:center;">Tidak ada dokumentasi foto</div>' : ""}
          </div>
        </div>

        <div class="section-box" style="border: none;">
          <span class="section-header">H. Lokasi Kegiatan :</span>
          <div style="font-size: 10px;">${data.location ?? "Warehouse"}</div>
        </div>

      </div>

      <div class="footer-container">
        <div style="flex: 1;">
          <table class="signature-table">
            <thead>
              <tr>
                <th class="signature-header" style="width: 33%;">Dilakukan oleh :</th>
                <th class="signature-header" style="width: 33%;">Dilaporkan oleh :</th>
                <th class="signature-header" style="width: 33%;">Disetujui oleh :</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="signature-box">
                  <img src="${getSignatureByUsername(data.done_by)}"/>
                  <span class="bold" style="text-decoration: underline;">${data.done_by
    }</span><br>
                  (Mekanik)
                </td>
                <td class="signature-box">
                  <img src="${getSignatureByUsername(data.user?.fullname)}"/>
                  <span class="bold" style="text-decoration: underline;">${data.user?.fullname}</span><br>
                  (${data.user?.role})
                </td>
                <td class="signature-box">
                  <img src="${getSignatureByUsername('aditya')}"/>
                  <span class="bold" style="text-decoration: underline;">Aditya Putra</span><br>
                  (Direktur & Koordinator safety)
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        ${footerImage ? `
        <div class="footer-image-frame">
          <img src="${footerImage}" />
        </div>
        ` : ""}
      </div>
    </body>
  </html>
  `;
}

export function generateEquipmentHTML(data: any) {
  // Format Tanggal Indonesia (misal: RABU, 29 OKTOBER 2025)
  const dateObj = new Date(data.createdAt);
  const dateString = dateObj.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).toUpperCase();

  const shortDate = dateObj
    .toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "long",
      year: "2-digit",
    })
    .toUpperCase()
    .replace(/ /g, "-"); // Format: 29-OKTOBER-25

  const sparepartsHTML = data.spareparts.length
    ? data.spareparts
      .map((item: any) => {
        return `
          <div>
            ${item.sparepart.code} - ${item.sparepart.name}
            (${item.total} ${item.sparepart.unit})
          </div>
        `;
      })
      .join("")
    : "<div>Tidak ada sparepart</div>";

  const galleryImages = data.images.slice(0, 3);
  const footerImage = data.asset_image_url;

  return `
  <!DOCTYPE html>
  <html>
    <head>
      <meta charset="UTF-8" />
      <style>
        @page { margin: 0; }
        body {
          font-family: Arial, sans-serif;
          font-size: 11px;
          line-height: 1.3;
          padding: 20px;
          color: #000;
          max-width: 800px;
          margin: 0 auto;
        }

        .table-clean {
          width: 100%;
          border-collapse: collapse;
        }

        .table-clean td {
          border: none !important;
          padding: 2px 0;
          font-size: 10px;
        }

        .table-clean td.label {
          width: 140px;
          text-align: left;
          padding-right: 5px;
          white-space: nowrap;
        }

        .table-clean td.separator {
          width: 10px;
          text-align: center;
        }

        .table-clean td.value {
          width: auto;
          text-align: left;
        }

        .bold { font-weight: bold; }
        
        table {
          width: 100%;
          border-collapse: collapse;
          margin-bottom: 5px;
        }
        td, th {
          border: 1px solid black;
          padding: 4px 2px;
          vertical-align: top;
          font-size: 10px;
        }

        .header-table td { padding: 0; border: 1px solid black; }
        .logo-cell { width: 100px; text-align: center; vertical-align: middle; padding: 5px; }
        .title-cell { text-align: center; vertical-align: middle; }
        .meta-table { width: 100%; border: none; margin: 0; }
        .meta-table td { border: none; border-bottom: 1px solid black; border-left: 1px solid black; padding: 2px 2px; font-size: 10px; }
        .meta-table tr:last-child td { border-bottom: none; }

        h1.main-title {
          text-align: center;
          text-decoration: underline;
          font-size: 14px;
          font-weight: bold;
          margin: 12px 0;
          text-transform: uppercase;
        }

        .section-box {
          border: 1px solid black;
          margin-bottom: -1px;
          padding: 5px;
        }
        
        .section-header {
          font-weight: bold;
          text-decoration: underline;
          margin-bottom: 5px;
          display: inline-block;
        }

        ol, ul { margin: 5px 0 5px 20px; padding: 0; }
        li { margin-bottom: 2px; }

        .date-badge {
          background: linear-gradient(to bottom, #e0e0e0, #bdbdbd);
          border: 1px solid black;
          padding: 5px 16px;
          font-weight: bold;
          font-size: 12px;
          text-align: center;
          width: fit-content;
          margin: 8px auto;
          box-shadow: 2px 2px 5px rgba(0,0,0,0.3);
          border-radius: 4px;
        }

       .gallery-container {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 12px;
            padding: 10px 0;
        }

        .photo-frame {
            background-color: white;
            padding: 0;
            border: 4px solid #FFD700;
            box-shadow: 3px 3px 5px rgba(0,0,0,0.4);
            width: 100%;
            height: 140px;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .photo-frame img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }

        .footer-container {
          display: flex;
          justify-content: space-between;
          margin-top: 10px;
          gap: 15px;
        }

        .signature-table {
          width: 100%;
          border: 1px solid black;
        }
        
        .signature-header {
          background-color: #FFFF00;
          font-weight: bold;
          text-align: center;
          padding: 5px;
          border-bottom: 1px solid black;
        }

        .signature-box {
          height: 80px;
          text-align: center;
          vertical-align: bottom;
        }

        .signature-box img {
           display: block;
           margin: 0 auto 5px auto;
           max-height: 60px; /* Batasi tinggi TTD agar tidak merusak layout */
           width: auto;
        }
        
        .footer-image-frame {
           border: 4px solid #FFD700;
           box-shadow: 3px 3px 5px rgba(0,0,0,0.4);
           width: 160px;
           height: 200px;
           overflow: hidden;
        }
        
        .footer-image-frame img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }
      </style>
    </head>

    <body>

      <table class="header-table">
        <tr>
          <td class="logo-cell" rowspan="2">
             <img src="https://www.pt-aau.com/wp-content/uploads/2025/05/logo-circle.png"
                  width="80" height="80" alt="Logo PT AAU" />
          </td>
          
          <td class="title-cell">
            <div style="font-size: 14px; font-weight: bold;">PT.ADITYA ANDHIKA UTAMA</div>
            <div style="font-size: 14px; font-weight: bold; margin-top: 5px;">LAPORAN KEGIATAN</div>
          </td>

          <td style="width: 250px; padding:0;">
            <table class="meta-table">
              <tr>
                <td width="100">No. Dokumen</td>
                <td>: ${data.record_number || "-"}</td>
              </tr>
              <tr>
                <td>Tanggal Kegiatan</td>
                <td>: ${shortDate}</td>
              </tr>
              <tr>
                <td>Revisi</td>
                <td>: </td>
              </tr>
            </table>
          </td>
        </tr>

        <tr>
          <td style="padding: 5px; font-weight: bold; vertical-align: middle; border-right: 1px solid black;">
            &nbsp; Departemen &nbsp; : HSE
          </td>
          <td style="padding:0;">
             <table class="meta-table">
              <tr>
                <td width="100">Tanggal Revisi</td>
                <td>: -</td>
              </tr>
              <tr>
                <td>Halaman</td>
                <td>: 1</td>
              </tr>
            </table>
          </td>
        </tr>
      </table>

      <h1 class="main-title">LAPORAN KEGIATAN SERVICE EQUIPMENT</h1>

      <div style="border: 1px solid black;">

        <div class="section-box" style="border: none; border-bottom: 1px solid black;">
          <span class="section-header">A. Tujuan Kegiatan :</span>
          <div style="font-size: 10px; margin-bottom: 5px;">
            Untuk menjaga performa dan keamanan equipment agar tetap optimal. Berikut adalah beberapa tujuan spesifik dari kegiatan service equipment:
          </div>
          
          <ol style="column-count: 2; column-gap: 20px; margin: 0 0 5px 20px; font-size: 10px;">
            <li><span class="bold">Memperpanjang Umur Pakai Equipment</span></li>
            <li><span class="bold">Mengoptimalkan Performa Equipment</span></li>
            <li><span class="bold">Mencegah Kerusakan yang Lebih Parah</span></li>
            <li><span class="bold">Menjaga Nilai Jual Equipment</span></li>
            <li><span class="bold">Menghemat Biaya Operasional</span></li>
            <li><span class="bold">Memenuhi Kewajiban Garansi</span></li>
          </ol>
        </div>

        <div class="section-box" style="border: none; border-bottom: 1px solid black;">
          <span class="section-header">B. Penanggung Jawab Kegiatan :</span>
          <ul style="font-size: 10px; margin: 0 0 5px 20px; padding: 0;">
            <li>Petugas Safety</li>
            <li>TEAM Mekanik</li>
            <li>Direktur & Koordinator Safety</li>
          </ul>
        </div>

        <div class="section-box" style="border: none; border-bottom: 1px solid black;">
          <span class="section-header">C. Peralatan Pelindung Diri (PPE) :</span>
          <div style="font-size: 10px;">APD</div>
        </div>

        <div class="section-box" style="border: none; border-bottom: 1px solid black;">
           <div style="display: flex; gap: 24px; align-items: flex-start;">
              <div style="flex: 1;">
                <span class="section-header">D. Data Equipment :</span>
                <table class="table-clean">
                    <tr>
                        <td class="label">Nama Equipment</td>
                        <td class="separator">:</td>
                        <td class="value">${data.asset?.name}</td>
                    </tr>
                    <tr>
                        <td class="label">Kode Equipment</td>
                        <td class="separator">:</td>
                        <td class="value">${data.asset?.equipment?.equipment_code}</td>
                    </tr>
                    <tr>
                        <td class="label">Jenis Equipment</td>
                        <td class="separator">:</td>
                        <td class="value">${data.asset?.equipment?.equipment_type}</td>
                    </tr>
                </table>
              </div>
              <div style="flex: 1;">
                <table class="table-clean" style="margin-top: 18px;">
                    <tr>
                        <td class="label">Spesifikasi</td>
                        <td class="separator">:</td>
                        <td class="value">${data.asset?.equipment?.specification || "-"}</td>
                    </tr>
                    <tr>
                        <td class="label">Kondisi</td>
                        <td class="separator">:</td>
                        <td class="value">${data.asset?.equipment?.condition || "-"}</td>
                    </tr>
                    <tr>
                        <td class="label">Catatan Asset</td>
                        <td class="separator">:</td>
                        <td class="value">${data.asset?.notes || "-"}</td>
                    </tr>
                </table>
              </div>
           </div>
        </div>

        <div class="section-box" style="border: none; border-bottom: 1px solid black;">
          <div style="display: flex; gap: 24px; align-items: flex-start;">
            <div style="flex: 1;">
              <span class="section-header">E. Data Driver :</span>
              <table class="table-clean">
                <tr>
                  <td class="label">Nomor Driver</td>
                  <td class="separator">:</td>
                  <td class="value">${data.driver?.driver_number || "-"}</td>
                </tr>
                <tr>
                  <td class="label">Nama Driver</td>
                  <td class="separator">:</td>
                  <td class="value">${data.driver?.name || "-"}</td>
                </tr>
                <tr>
                  <td class="label">Nomor HP</td>
                  <td class="separator">:</td>
                  <td class="value">${data.driver?.phone || "-"}</td>
                </tr>
                <tr>
                  <td class="label">Tanggal Kadaluarsa SIM</td>
                  <td class="separator">:</td>
                  <td class="value">
                    ${formatDateID(data.driver?.sim_due_date) ?? "-"}
                  </td>
                </tr>
              </table>
            </div>

            <div style="flex: 1;">
              <span class="section-header">F. Kegiatan :</span>
              <table class="table-clean">
                <tr>
                  <td class="label">Keluhan</td>
                  <td class="separator">:</td>
                  <td class="value">${data.complaint || "-"}</td>
                </tr>
                <tr>
                  <td class="label">Catatan Perbaikan</td>
                  <td class="separator">:</td>
                  <td class="value">${data.repair_notes || "-"}</td>
                </tr>
                <tr>
                  <td class="label">Sparepart</td>
                  <td class="separator">:</td>
                  <td class="value">${sparepartsHTML}</td>
                </tr>
              </table>
            </div>
          </div>
        </div>

        <div class="section-box" style="border: none; border-bottom: 1px solid black; min-height: 200px;">
          <span class="section-header">G. Dokumentasi Kegiatan:</span>
          <div class="date-badge">${dateString}</div>
          <div class="gallery-container">
            ${galleryImages.map((img: any) => `
              <div class="photo-frame">
                <img src="${img.url}" />
              </div>
            `).join("")}
            ${galleryImages.length === 0 ? '<div style="padding:20px; text-align:center;">Tidak ada dokumentasi foto</div>' : ""}
          </div>
        </div>

        <div class="section-box" style="border: none;">
          <span class="section-header">H. Lokasi Kegiatan :</span>
          <div style="font-size: 10px;">${data.location ?? "Warehouse"}</div>
        </div>
      </div>

      <div class="footer-container">
        <div style="flex: 1;">
          <table class="signature-table">
            <thead>
              <tr>
                <th class="signature-header" style="width: 33%;">Dilakukan oleh :</th>
                <th class="signature-header" style="width: 33%;">Dilaporkan oleh :</th>
                <th class="signature-header" style="width: 33%;">Disetujui oleh :</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="signature-box">
                  <img src="${getSignatureByUsername(data.done_by)}"/>
                  <span class="bold" style="text-decoration: underline;">${data.done_by
    }</span><br>
                  (Mekanik)
                </td>
                <td class="signature-box">
                  <img src="${getSignatureByUsername(data.user?.fullname)}"/>
                  <span class="bold" style="text-decoration: underline;">${data.user?.fullname}</span><br>
                  (${data.user?.role})
                </td>
                <td class="signature-box">
                  <img src="${getSignatureByUsername('aditya')}"/>
                  <span class="bold" style="text-decoration: underline;">Aditya Putra</span><br>
                  (Direktur & Koordinator safety)
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        ${footerImage ? `
        <div class="footer-image-frame">
          <img src="${footerImage}" />
        </div>
        ` : ""}
      </div>

    </body>
  </html>
  `;
}