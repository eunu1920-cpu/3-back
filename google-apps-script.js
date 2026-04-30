const SPREADSHEET_ID = "1f2pOve9VjrVj-Ox5mSyCjsEzwOX014VjE3FaB3U3nYM";
const SHEET_GID = 1563963811;

const HEADERS = [
  "이름",
  "업체명",
  "업종",
  "매장 위치(동네)",
  "블로그/SNS 링크",
  "단골 매장 1",
  "단골 매장 2",
  "단골 매장 3",
  "비즈니스 강점",
  "원하는 파트너 성향",
  "참여 의지(진정성)",
  "약속(주 15분 투자)",
  "동의(기질 분석 매칭)",
  "연락처",
  "신청 일시",
  "매칭 상태",
  "비고",
  "생년월일시간",
  "성별",
  "운영 형태",
];

function doPost(e) {
  const sheet = getTargetSheet();

  if (!sheet) {
    return createResponse({ ok: false, message: "Sheet not found" });
  }

  ensureHeaders(sheet);

  const params = e.parameter || {};
  const row = HEADERS.map((header) => {
    if (header === "신청 일시") {
      return params[header] || Utilities.formatDate(new Date(), "Asia/Seoul", "yyyy-MM-dd HH:mm:ss");
    }

    if (header === "매칭 상태") {
      return params[header] || "접수";
    }

    return params[header] || "";
  });

  sheet.appendRow(row);

  return createResponse({ ok: true });
}

function doGet() {
  return createResponse({ ok: true, message: "3-Back form endpoint is running" });
}

function getTargetSheet() {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  return spreadsheet.getSheets().find((sheet) => sheet.getSheetId() === SHEET_GID);
}

function ensureHeaders(sheet) {
  const firstRow = sheet.getRange(1, 1, 1, HEADERS.length).getValues()[0];
  const hasHeaders = HEADERS.every((header, index) => firstRow[index] === header);

  if (!hasHeaders) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
  }
}

function createResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
