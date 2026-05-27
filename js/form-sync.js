import { byId } from "./utils.js";

export function initApplicantNameSync() {
  const source = byId("textbox1-2");
  const target = byId("textbox20-1");

  if (!source || !target) {
    return;
  }

  source.addEventListener("blur", () => {
    target.value = source.value;
  });
}
