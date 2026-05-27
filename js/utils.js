export function byId(id) {
  return document.getElementById(id);
}

export function createMonthOptions(select, { includeNone = false, includeBlank = false, startMonth = 1 } = {}) {
  select.replaceChildren();

  if (includeBlank) {
    select.append(new Option("請選擇", ""));
  }

  if (includeNone) {
    select.append(new Option("無", "無"));
  }

  // 從 startMonth 開始，循環 12 次以包含所有月份，並處理月份循環
  for (let i = 0; i < 12; i += 1) {
    const month = ((startMonth - 1 + i) % 12) + 1;
    select.append(new Option(String(month), String(month)));
  }
}

export function isValidMonthValue(value) {
  const month = Number(value);
  return Number.isInteger(month) && month >= 1 && month <= 12;
}

export function nextMonth(value, offset) {
  const month = Number(value);
  return String(((month - 1 + offset) % 12) + 1);
}

export function clearControls(container) {
  container.querySelectorAll("input, select, textarea").forEach((control) => {
    if (control.type === "checkbox" || control.type === "radio") {
      control.checked = false;
      control.dispatchEvent(new Event("change", { bubbles: true }));
      return;
    }

    control.value = "";
    control.dispatchEvent(new Event("input", { bubbles: true }));
    control.dispatchEvent(new Event("change", { bubbles: true }));
  });
}
