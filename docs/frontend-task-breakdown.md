# frontend-task-breakdown.md

## 文件目的
本文件將 `design-requirements.md` 拆解為可逐步交付給 VS Code AI 協助開發的前台任務清單。  
目標是讓 AI 能依任務順序，逐一建立 HTML、CSS、JavaScript 與表單互動邏輯。

---

# 1. 開發原則

## 1.1 命名原則
- 第一版前端請保留既有欄位代碼：
  - `textbox*-*`
  - `checkbox*-*`
  - `optionbutton*-*`
- 可額外加上 `data-*` 屬性或語意化註解，但不要破壞原欄位代碼。

## 1.2 UI 原則
- 手機優先（mobile-first）
- 可在桌機瀏覽
- 先以可用性與欄位互動正確為優先
- 第一版不追求完全還原 Word 視覺版面

## 1.3 JavaScript 原則
- 採模組化設計
- 優先使用原生 JavaScript
- 每個互動規則盡量拆成獨立函式
- 所有欄位連動與驗證應可重複初始化

---

# 3. 關鍵功能開發清單

## 任務 A：日期檢核系統
- [x] 實作 `initDuplicateDateValidation`：焦點移離時檢查日期重複，重複則清除該列。
- [x] 實作同月天數限制：同月份超過 5 筆時彈出警告。
- [x] 整合 `approvalNotesList`：將「同月天數超標」訊息帶入清單。

## 任務 B：月份與快選同步
- [x] 實作 `applyMonthConstraintsToDatePickers`：依據「第 1/2/3 月」設定明細列日期 `min`/`max`。
- [x] 確保點擊日期快選工具時，起始月份與申請月份一致。
- [x] 實作單一月份申請天數限制：僅申請 1 個月時，`textbox3-5` 上限為 5。

## 任務 C：後端整合
- [x] 固定存入 `CXGA` 工作表。
- [x] 修正簽名區對應至 `FI`, `FJ`, `FK` 欄位 (`textbox20-*`)。

## 任務 D：部署與版本控制
- [ ] 建立 `.gitignore` 檔案排除環境雜訊。
- [ ] 將專案推送到 GitHub Repository。
- [ ] 開啟 GitHub Pages 服務進行測試。
# 2. 建議專案結構

```text
/project-root
  ├─ index.html
  ├─ /css
  │   └─ style.css
  ├─ /js
  │   ├─ main.js
  │   ├─ dom-map.js
  │   ├─ date-validation.js
  │   ├─ month-rules.js
  │   ├─ row-visibility.js
  │   ├─ approval-rules.js
  │   ├─ time-validation.js
  │   ├─ form-sync.js
  │   └─ utils.js
  └─ /docs
      ├─ design-requirements.md
      └─ frontend-task-breakdown.md