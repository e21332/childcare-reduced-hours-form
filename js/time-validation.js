import { firstPhaseTimePairs } from "./dom-map.js";
import { byId } from "./utils.js";

const timeErrorMessage = "請輸入正確時間區間，需為 4 碼數字格式，且前後時間必須剛好相差 1 小時。";

export function initTimeValidation() {
  firstPhaseTimePairs.forEach(([startId, endId]) => {
    const start = byId(startId);
    const end = byId(endId);

    if (!start || !end) {
      return;
    }

    const group = start.closest("[data-time-pair]");

    [start, end].forEach((input) => {
      input.addEventListener("blur", () => {
        window.setTimeout(() => {
          if (group?.contains(document.activeElement)) {
            return;
          }

          validatePair(start, end);
        }, 0);
      });
    });
  });
}

function validatePair(start, end) {
  if (!start.value || !end.value) {
    return;
  }

  const startMinutes = parseTime(start.value);
  const endMinutes = parseTime(end.value);
  const isValid = startMinutes !== null && endMinutes !== null && endMinutes - startMinutes === 60;

  if (isValid) {
    start.classList.remove("is-invalid");
    end.classList.remove("is-invalid");
    return;
  }

  start.classList.add("is-invalid");
  end.classList.add("is-invalid");
  window.alert(timeErrorMessage);
  start.value = "";
  end.value = "";
}

function parseTime(value) {
  if (!/^\d{4}$/.test(value)) {
    return null;
  }

  const hours = Number(value.slice(0, 2));
  const minutes = Number(value.slice(2));

  if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) {
    return null;
  }

  return hours * 60 + minutes;
}
