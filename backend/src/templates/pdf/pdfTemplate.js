export const pdfTemplate = (data) => {
  const today = new Date().toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  const certId = Math.random().toString(36).substring(2, 7).toUpperCase();

  const modules = data?.description
    ? data.description
      .split("\n")
      .map((line) => `<div>${line}</div>`)
      .join("")
    : "";

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>

    @page {
      size: A4;
      margin: 0;
    }

    body {
      margin: 0;
      font-family: 'HelveticaCustom', Arial, sans-serif;
      color: #000;
      text-align: center;
    }

    /* PAGE WRAPPER = EXACT A4 */
    .page {
      position: relative;
      width: 210mm;
      height: 297mm;
      padding: 40px;
      box-sizing: border-box;
    }

    .header {
      margin-top: 80px;
      font-size: 15px;
    }

    .samll-header {
      font-size: 13px;
    }

    .header p {
      margin: 4px 0;
    }

    .certify-text {
      font-size: 10px;
      margin-top: 35px;
    }

    .student-name {
      font-size: 18px;
      font-weight: bold;
      margin-top: 10px;
    }

    .course-intro {
      margin-top: 10px;
      font-size: 15px;
    }

    .course-name {
      font-size: 18px;
      font-weight: bold;
      font-style: italic;
      margin-top: 20px;
    }

    .module-list {
      font-size: 11px;
      font-weight: bold;
      margin-top: 8px;
      text-align: center;
    }

    .module-list div {
      margin: 5px 0;
    }

    /* ✅ FOOTER AT ABSOLUTE PAGE BOTTOM */
    .footer-section {
      position: absolute;
      bottom: 40px;
      right: 40px;
      text-align: left;
      font-size: 13px;
      line-height: 1.4;
    }

    .signature-block {
      font-weight: bold;
    }

    .id-block {
      margin-top: 15px;
      font-weight: bold;
    }

  </style>
</head>

<body>

  <div class="page">

    <div class="header">
      <p>A Recognized Centre of London Chamber of Commerce & Industry</p>
      <p>No.52, 19th St., Latha Tsp., Yangon. Tel: 382180</p>
      <p class="samll-header">E-mail: atn@softguidecomputer.com</p>
      <p class="samll-header">www.softguidecomputer.com</p>
    </div>

    <div class="certify-text">This is to certify that</div>

    <div class="student-name">${data?.name || ""}</div>

    <div class="course-intro">has satisfactorily completed the course in</div>

    <div class="course-name">${data?.course || ""}</div>

    <div class="module-list">
      ${modules}
    </div>

    <!-- FOOTER -->
    <div class="footer-section">
      <div class="signature-block">
        <div>Aung Kyaw Khaing,</div>
        <div>B.C.Sc & MBA</div>
        <div>Director</div>
      </div>

      <div class="id-block">
        <div>Date of Issue ${today}</div>
        <div>SG-${certId}:${data?.code || ""}</div>
      </div>
    </div>

  </div>

</body>
</html>
`;
};
