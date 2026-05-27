import { byId, createMonthOptions, isValidMonthValue, nextMonth } from "./utils.js";

export function initMonthRules({ onMonthCountChange } = {}) {
  const yearInput = byId("textbox3-1");
  const month1 = byId("textbox3-2");
  const month2 = byId("textbox3-3");
  const month3 = byId("textbox3-4");

  if (!yearInput || !month1 || !month2 || !month3) {
    return;
  }

  // 根據當前系統月份計算次月作為起始月份
  const now = new Date();
  const currentSystemMonth = now.getMonth() + 1; // getMonth() 返回 0-11，所以 +1
  const nextSystemMonth = ((currentSystemMonth % 12) + 1); // 計算次月，處理 12 月到 1 月的循環
  createMonthOptions(month1, { includeBlank: true, startMonth: nextSystemMonth });
  createMonthOptions(month2, { includeNone: true });
  createMonthOptions(month3, { includeNone: true });

  setDefaultRocYear(yearInput);
  month2.value = "無";
  month3.value = "無";

  month1.addEventListener("change", () => {
    if (isValidMonthValue(month1.value)) {
      month2.value = nextMonth(month1.value, 1);
      month3.value = nextMonth(month1.value, 2);
    } else {
      month2.value = "無";
      month3.value = "無";
    }
    applyMonthConstraintsToDatePickers();
    notifyMonthCountChange(onMonthCountChange, month1, month2, month3);
  });

  [month2, month3].forEach((select) => {
    select.addEventListener("change", () => {
      applyMonthConstraintsToDatePickers();
      notifyMonthCountChange(onMonthCountChange, month1, month2, month3);
    });
  });

  yearInput.addEventListener("input", applyMonthConstraintsToDatePickers);

  // 當申請天數變動導致明細列重新顯示時，也應重新套用月份限制
  document.addEventListener("detailRowsVisibilityChanged", applyMonthConstraintsToDatePickers);

  // 增加「申請天數」檢核：當僅申請 1 個月份時，天數不得超過 5 天
  const daysInput = byId("textbox3-5");
  if (daysInput) {
    daysInput.addEventListener("blur", () => {
      const m1 = month1.value;
      const m2 = month2.value;
      const m3 = month3.value;
      const days = parseInt(daysInput.value, 10);

      // 檢查條件：第 1 月有效，且第 2、3 月皆為「無」
      if (isValidMonthValue(m1) && m2 === "無" && m3 === "無") {
        if (days > 5) {
          daysInput.value = 5;
          // 手動觸發 change 事件以連動更新「申請明細」區塊的顯示數量
          daysInput.dispatchEvent(new Event("change"));
          window.alert("依據申請原則（每月上限 5 天），當僅申請 1 個月份時，申請天數上限為 5 天。系統已自動將天數調整為 5 天。");
        }
      }
    });
  }

  // 初始化執行一次
  applyMonthConstraintsToDatePickers();
  notifyMonthCountChange(onMonthCountChange, month1, month2, month3);
}

/**
 * 依據申請月份，設定明細日期欄位的 min/max 屬性
 * 明細 1~5  -> 第 1 月
 * 明細 6~10 -> 第 2 月
 * 明細 11~15 -> 第 3 月
 */
function applyMonthConstraintsToDatePickers() {
  const rocYear = byId("textbox3-1")?.value;
  if (!rocYear) return;
  const westernYear = parseInt(rocYear, 10) + 1911;

  const months = [byId("textbox3-2"), byId("textbox3-3"), byId("textbox3-4")];

  months.forEach((monthSelect, groupIndex) => {
    const monthVal = monthSelect?.value;
    const startIdx = groupIndex * 5 + 4; // textbox4, 9, 14
    
    for (let i = 0; i < 5; i++) {
      const input = byId(`textbox${startIdx + i}-1`);
      if (!input) continue;

      if (isValidMonthValue(monthVal)) {
        const mm = monthVal.padStart(2, "0");
        const lastDay = new Date(westernYear, parseInt(monthVal, 10), 0).getDate();
        input.min = `${westernYear}-${mm}-01`;
        input.max = `${westernYear}-${mm}-${lastDay}`;
      } else {
        input.removeAttribute("min");
        input.removeAttribute("max");
      }
    }
  });
}

function setDefaultRocYear(input) {
  const now = new Date();
  const westernYear = now.getMonth() === 11 ? now.getFullYear() + 1 : now.getFullYear();
  input.value = String(westernYear - 1911);
}

function notifyMonthCountChange(callback, ...selects) {
  const validMonthCount = selects.filter((select) => isValidMonthValue(select.value)).length;

  if (typeof callback === "function") {
    callback(validMonthCount);
  }
}
