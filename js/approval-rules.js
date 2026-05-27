import { approvalMappings } from "./dom-map.js?v=20260506-simple-name-sync";
import { byId } from "./utils.js?v=20260506-simple-name-sync";

export function initApprovalRules() {
  const form = byId("childcareReducedHoursForm");

  approvalMappings.forEach((mapping) => {
    byId(mapping.agreeId)?.addEventListener("click", scheduleRefreshApprovalNotes);
    byId(mapping.agreeId)?.addEventListener("change", scheduleRefreshApprovalNotes);
    byId(mapping.disagreeId)?.addEventListener("click", scheduleRefreshApprovalNotes);
    byId(mapping.disagreeId)?.addEventListener("change", scheduleRefreshApprovalNotes);
    byId(mapping.dateId)?.addEventListener("input", scheduleRefreshApprovalNotes);
    byId(mapping.dateId)?.addEventListener("change", scheduleRefreshApprovalNotes);
  });

  form?.addEventListener("click", handleApprovalEvent);
  form?.addEventListener("change", handleApprovalEvent);
  form?.addEventListener("input", handleApprovalEvent);
  document.addEventListener("detailRowsVisibilityChanged", refreshApprovalNotes);

  refreshApprovalNotes();
}

export function refreshApprovalNotes() {
  const listbox = byId("approvalNotesList");

  if (!listbox) {
    return;
  }

  const requestedDays = byId("textbox3-5");

  // 修正需求：若申請天數尚未輸入，清單預設應為「未建立明細」
  if (!requestedDays || !requestedDays.value) {
    listbox.replaceChildren(new Option("未建立明細", "未建立明細"));
    return;
  }

  // 取得目前顯示中的明細列
  const visibleMappings = approvalMappings.filter((mapping) => {
    const row = document.querySelector(`[data-detail-row="${mapping.row}"]`);
    return row && !row.hidden;
  });

  // 1. 計算同月天數並找出超標日期
  const dateCounts = {};
  const overLimitItems = [];
  
  // 先掃描一次所有日期，計算各月份筆數
  visibleMappings.forEach((mapping) => {
    const dateVal = byId(mapping.dateId)?.value;
    if (dateVal) {
      const monthKey = dateVal.substring(0, 7); // YYYY-MM
      dateCounts[monthKey] = (dateCounts[monthKey] || 0) + 1;
    }
  });

  // 收集超標的日期字串
  visibleMappings.forEach((mapping) => {
    const dateVal = byId(mapping.dateId)?.value;
    if (dateVal) {
      const monthKey = dateVal.substring(0, 7);
      if (dateCounts[monthKey] > 5) {
        overLimitItems.push(`${formatDateValue(dateVal)} 同月天數超標`);
      }
    }
  });

  // 2. 找出勾選「不同意」的項目
  const rejectedItems = visibleMappings.filter((mapping) => {
    return byId(mapping.disagreeId)?.checked;
  });

  // 3. 檢查是否有任何一列尚未選擇（既非同意也非不同意）
  const hasUnselected = visibleMappings.some((mapping) => {
    return !byId(mapping.agreeId)?.checked && !byId(mapping.disagreeId)?.checked;
  });

  listbox.replaceChildren();

  // 4. 根據優先順序顯示清單
  if (overLimitItems.length > 0 || rejectedItems.length > 0) {
    // 顯示超標提醒 (去重處理)
    [...new Set(overLimitItems)].forEach((text) => {
      listbox.append(new Option(text, text));
    });

    // 顯示不同意項日期
    rejectedItems.forEach((mapping) => {
      const date = byId(mapping.dateId);
      const text = date?.value ? `${formatDateValue(date.value)} 此日申請=不同意` : `明細 ${mapping.row} 未填日期`;
      listbox.append(new Option(text, text));
    });
  } else if (hasUnselected) {
    // 次要顯示：若無不同意但有未核定項，顯示大紅色提示
    const option = new Option("尚有未核定", "尚有未核定");
    option.style.color = "red";
    option.style.fontWeight = "bold"; // 加粗使其更醒目
    listbox.append(option);
  } else {
    // 預設顯示：全部已核定且均同意
    listbox.append(new Option("均同意", "均同意"));
  }
}

function handleApprovalEvent(event) {
  const target = event.target;

  if (!(target instanceof HTMLInputElement)) {
    return;
  }

  const isApprovalOption = /^optionbutton\d+-[12]$/.test(target.id) && target.type === "radio";
  const isDetailDate = /^textbox\d+-1$/.test(target.id) && target.type === "date";

  if (!isApprovalOption && !isDetailDate) {
    return;
  }

  scheduleRefreshApprovalNotes();
}

function scheduleRefreshApprovalNotes() {
  window.setTimeout(refreshApprovalNotes, 0);
}

function formatDateValue(value) {
  return value.replaceAll("-", "/");
}
