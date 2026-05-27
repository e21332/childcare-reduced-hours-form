import { detailRowCount } from "./dom-map.js?v=20260506-approval-notes";
import { byId, clearControls } from "./utils.js?v=20260506-approval-notes";

let fallbackVisibleCount = 0;

export function buildDetailRows() {
  const container = byId("detailRows");

  if (!container) {
    return;
  }

  const fragment = document.createDocumentFragment();

  for (let row = 1; row <= detailRowCount; row += 1) {
    const textboxNumber = row + 3;
    const requestGroup = row * 2 - 1;
    const approvalGroup = row * 2;
    const article = document.createElement("article");
    article.className = "detail-row";
    article.dataset.detailRow = String(row);
    
    // 設定深度約為 5 的紫色背景與樣式
    article.style.backgroundColor = "#e9d5ff";
    article.style.padding = "20px";
    article.style.borderRadius = "12px";
    article.style.marginBottom = "20px";
    article.style.border = "1px solid #d1b3ff";

    article.innerHTML = `
      <header>
        <h3>明細 ${row}</h3>
        <span>textbox${textboxNumber}-*</span>
      </header>
      <div class="detail-layout">
        <div class="detail-line detail-line-three" data-time-pair>
          <label>日期<input id="textbox${textboxNumber}-1" name="textbox${textboxNumber}-1" type="date"></label>
          <label>開始時間<input id="textbox${textboxNumber}-3-1" name="textbox${textboxNumber}-3-1" type="text" inputmode="numeric" maxlength="4" placeholder="0700"></label>
          <label>結束時間<input id="textbox${textboxNumber}-3-2" name="textbox${textboxNumber}-3-2" type="text" inputmode="numeric" maxlength="4" placeholder="0800"></label>
        </div>
        <div class="detail-line detail-line-two">
          <label>班別<input id="textbox${textboxNumber}-4" name="textbox${textboxNumber}-4" type="text"></label>
          <label>事由<input id="textbox${textboxNumber}-2" name="textbox${textboxNumber}-2" type="text"></label>
        </div>
        <div class="detail-line detail-line-two">
          <label>替代人員編<input id="textbox${textboxNumber}-5" name="textbox${textboxNumber}-5" type="text"></label>
          <label>替代人姓名<input id="textbox${textboxNumber}-6" name="textbox${textboxNumber}-6" type="text"></label>
        </div>
      </div>
      <fieldset class="radio-row">
        <legend>申請減少時段</legend>
        <label><input id="optionbutton${requestGroup}-1" name="optionbutton${requestGroup}" type="radio" value="提前1小時下班"> 提前 1 小時下班</label>
        <label><input id="optionbutton${requestGroup}-2" name="optionbutton${requestGroup}" type="radio" value="延後1小時上班"> 延後 1 小時上班</label>
      </fieldset>
      <fieldset class="radio-row">
        <legend>單位審核結果</legend>
        <label><input id="optionbutton${approvalGroup}-1" name="optionbutton${approvalGroup}" type="radio" value="同意"> 同意</label>
        <label><input id="optionbutton${approvalGroup}-2" name="optionbutton${approvalGroup}" type="radio" value="不同意"> 不同意</label>
      </fieldset>
    `;

    fragment.append(article);
  }

  container.replaceChildren(fragment);
}

export function initRequestedDayRowControl() {
  const requestedDays = byId("textbox3-5");

  if (!requestedDays) {
    return;
  }

  requestedDays.max = String(detailRowCount);
  requestedDays.addEventListener("input", applyRequestedDayRows);
  requestedDays.addEventListener("change", applyRequestedDayRows);
  applyRequestedDayRows();
}

export function updateVisibleRows(validMonthCount) {
  fallbackVisibleCount = Math.max(0, validMonthCount) * 5;
  applyRequestedDayRows();
}

function applyRequestedDayRows() {
  const requestedDays = byId("textbox3-5");
  const dayCount = Number(requestedDays?.value);
  const visibleCount = Number.isInteger(dayCount) && dayCount >= 1
    ? Math.min(dayCount, detailRowCount)
    : Math.min(fallbackVisibleCount, detailRowCount);

  document.querySelectorAll("[data-detail-row]").forEach((row) => {
    const rowNumber = Number(row.dataset.detailRow);
    const shouldShow = rowNumber <= visibleCount;

    if (!shouldShow && !row.hidden) {
      clearControls(row);
    }

    row.hidden = !shouldShow;
  });

  document.dispatchEvent(new CustomEvent("detailRowsVisibilityChanged"));
}
