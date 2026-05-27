/**
 * Google Apps Script: 接收表單資料並寫入 Google Sheets
 */

/**
 * 指定表單資料固定存入的工作表名稱
 */
const TARGET_SHEET_NAME = "CXGA";

/**
 * 初始化工作表欄位
 * 編程要求：針對「目前選取中」的工作表來建立初始化的第一列欄名
 */
function initializeSheetHeaders() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getActiveSheet(); // 針對當前選取的工作表
  const headers = getHeaders();

  sheet.clear(); // 清除現有內容確保初始化乾淨
  sheet.appendRow(headers);
  sheet.getRange(1, 1, 1, headers.length).setBackground("#e0f2fe").setFontWeight("bold");
  sheet.setFrozenRows(1);
  SpreadsheetApp.flush();
  Logger.log("工作表初始化完成，共建立 " + headers.length + " 個欄位。");
}

/**
 * 取得完整的欄位定義清單
 */
function getHeaders() {
  const headers = [
    "系統接收時間",
    "textbox1-1", "textbox1-2", "textbox1-3", "textbox1-4", // 申請人基本資料
    "textbox1-5", "textbox1-10", "textbox1-6", "textbox1-11", // 子女 1, 2
    "textbox1-7", "textbox1-12", "textbox1-8", "textbox1-13", // 子女 3, 4
    "textbox1-9", "textbox1-14",                               // 子女 5
    "checkbox1-1", "checkbox1-2", "checkbox1-3",             // 原因
    "textbox2-1", "textbox2-2", "textbox2-3", "textbox2-4",   // 接送說明
    "checkbox2-1", "checkbox2-2",                             // 附件
    "textbox3-1", "textbox3-2", "textbox3-3", "textbox3-4", "textbox3-5" // 月份天數
  ];

  // 動態加入 15 筆明細的欄位
  for (let i = 1; i <= 15; i++) {
    const num = i + 3;
    const reqGroup = i * 2 - 1;
    const appGroup = i * 2;
    headers.push(
      `明細${i}_日期(textbox${num}-1)`,
      `明細${i}_事由(textbox${num}-2)`,
      `明細${i}_開始(textbox${num}-3-1)`,
      `明細${i}_結束(textbox${num}-3-2)`,
      `明細${i}_班別(textbox${num}-4)`,
      `明細${i}_代碼(textbox${num}-5)`,
      `明細${i}_代演(textbox${num}-6)`,
      `明細${i}_時段(optionbutton${reqGroup})`,
      `明細${i}_審核(optionbutton${appGroup})`
    );
  }

  // 加入簽名與備註
  headers.push("textbox20-1", "textbox20-2", "textbox20-3");
  return headers;
}

function doPost(e) {
  try {
    const contents = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    
    // 指定存放在 CXGA 工作表
    const sheet = ss.getSheetByName(TARGET_SHEET_NAME);

    if (!sheet) {
      throw new Error("找不到指定的工作表: " + TARGET_SHEET_NAME);
    }

    const headers = getHeaders();
    
    // 1. 準備寫入的資料列
    const rowData = headers.map(header => {
      if (header === "系統接收時間") return new Date();
      
      // 處理 header 中帶有括號的情況 (例如: 明細1_日期(textbox4-1))
      const keyMatch = header.match(/\(([^)]+)\)/);
      const key = keyMatch ? keyMatch[1] : header;
      
      let value = contents[key];
      
      // 解決首字逗號問題：過濾掉空陣列元素並合併
      if (Array.isArray(value)) {
        value = value.filter(item => item !== null && item !== undefined && item !== "").join(",");
      }

      // 處理複選框 (Boolean 轉文字)
      if (typeof value === 'boolean') return value ? "V" : "";
      
      return value !== undefined ? value : "";
    });

    // 2. 寫入試算表
    sheet.appendRow(rowData);

    return ContentService.createTextOutput(JSON.stringify({ 
      result: "success", 
      row: sheet.getLastRow() 
    })).setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ 
      result: "error", 
      message: error.toString() 
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * 處理跨網域 CORS 預檢請求
 */
function doOptions(e) {
  return ContentService.createTextOutput("")
    .setMimeType(ContentService.MimeType.TEXT);
}