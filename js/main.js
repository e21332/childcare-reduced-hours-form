import { initApprovalRules } from "./approval-rules.js?v=20260506-simple-name-sync";
import { buildDetailRows, initRequestedDayRowControl, updateVisibleRows } from "./row-visibility.js?v=20260506-simple-name-sync";
import { collectFormData } from "./form-data.js?v=20260506-simple-name-sync";
import { initMonthRules } from "./month-rules.js?v=20260506-simple-name-sync";
import { initTimeValidation } from "./time-validation.js?v=20260506-simple-name-sync";
import { initDuplicateDateValidation } from "./date-validation.js?v=20260506-simple-name-sync";

const GAS_WEB_APP_URL = "https://script.google.com/macros/s/AKfycbzh4WRZ-qea5JDoikBekttzRSP1GG5rco1GvvGwSdjR1RJvK-I1Ywe-Rtysw7QuKwvMJQ/exec";

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("childcareReducedHoursForm");

  buildDetailRows();
  initMonthRules({ onMonthCountChange: updateVisibleRows });
  initRequestedDayRowControl();
  initApprovalRules();
  initTimeValidation();
  initDuplicateDateValidation();

  form?.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const submitButton = form.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    submitButton.textContent = "傳送中...";

    try {
      const payload = collectFormData(form);
      const response = await fetch(GAS_WEB_APP_URL, {
        method: "POST",
        mode: "no-cors", // GAS Web App 限制通常需要使用 no-cors 或處理 Redirect
        body: JSON.stringify(payload),
        headers: { "Content-Type": "application/json" }
      });

      // 注意：使用 no-cors 時無法讀取 response 內容，但若沒報錯即代表發送成功
      window.alert("申請書已成功送出！");
      form.reset();
      location.reload(); // 重新整理以清空所有狀態
    } catch (error) {
      console.error("Submit error:", error);
      window.alert("傳送失敗，請檢查網路連線或稍後再試。");
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = "送出申請";
    }
  });
});
