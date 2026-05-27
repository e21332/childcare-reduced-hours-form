import { byId, clearControls } from "./utils.js?v=20260506-simple-name-sync";
import { refreshApprovalNotes } from "./approval-rules.js?v=20260506-simple-name-sync";

/**
 * 初始化日期重複檢核功能
 * 檢核對象：所有顯示中的明細列 (detail-row) 之日期欄位 (textboxN-1)
 */
export function initDuplicateDateValidation() {
  const container = byId("detailRows");
  if (!container) return;

  // 使用 focusout 監聽日期欄位的離開焦點事件 (事件委派)
  container.addEventListener("focusout", (event) => {
    const target = event.target;
    // 匹配 textboxN-1 格式的日期輸入框 (N 為 4-18)
    if (target.tagName === "INPUT" && target.type === "date" && /^textbox\d+-1$/.test(target.id)) {
      checkDuplicateDate(target);
    }
  });
}

function checkDuplicateDate(currentInput) {
  const dateValue = currentInput.value;
  if (!dateValue) return;

  const currentArticle = currentInput.closest(".detail-row");
  const currentRowNumber = currentArticle ? currentArticle.dataset.detailRow : "";
  const currentYearMonth = dateValue.substring(0, 7); // 取得 YYYY-MM 格式

  // 取得目前所有「非隱藏」的明細列，檢查日期是否有重複
  const visibleRows = document.querySelectorAll(".detail-row:not([hidden])");
  
  let duplicateFound = false;
  const sameMonthDates = [];

  for (const row of visibleRows) {
    const otherInput = row.querySelector('input[type="date"]');
    if (!otherInput || !otherInput.value) continue;

    // 1. 檢查日期是否重複
    if (otherInput !== currentInput && otherInput.value === dateValue) {
      duplicateFound = true;
    }

    // 2. 收集同一個月份的所有日期
    if (otherInput.value.startsWith(currentYearMonth)) {
      sameMonthDates.push(otherInput.value);
    }
  }

  if (duplicateFound) {
    window.alert(`日期重複！「明細 ${currentRowNumber}」填寫的日期已存在於其他明細列中，系統將清除該列內容。`);
    clearControls(currentArticle);
    return;
  }

  // 3. 檢查同月份是否超過 5 筆 (僅提醒，不清除，由 approvalNotesList 顯示)
  if (sameMonthDates.length > 5) {
    const dateListStr = sameMonthDates.map(d => `${d} 同月天數超標`).join("\n");
    window.alert(`${dateListStr}\n\n提醒：同一個月份最多只能申請 5 天，請檢查下方審核說明清單。`);
    // 此處不呼叫 clearControls，讓資料保留供使用者修正
  }

  // 強制觸發下方清單更新
  refreshApprovalNotes();
}