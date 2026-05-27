# vscode-ai-prompts.md

## 文件目的
本文件整理可直接貼給 VS Code AI 使用的提示詞（prompts），讓 AI 依照 `design-requirements.md` 與 `frontend-task-breakdown.md` 的需求，逐步完成前台表單系統。

---

# 使用原則

## 1. 每次只做一小批
不要一次要求 AI 生成整個專案。  
建議一次只做 1~3 個相關任務，降低錯誤率與覆蓋風險。

## 2. 每次都提醒 AI 參考需求文件
建議每次提示都加上：

- 請以 `design-requirements.md` 為主
- 請以 `frontend-task-breakdown.md` 的對應 Task 為準
- 保留既有欄位代碼命名
- 不要自行改動尚未要求的功能

## 3. 明確指定輸出格式
例如：
- 請直接輸出完整檔案內容
- 請只修改 `month-rules.js`
- 請不要建立框架
- 請使用原生 JavaScript

## 4. 每完成一批就先測試
再進入下一批。

---

# Prompt 00：專案初始化說明

```text
請先閱讀 docs/design-requirements.md 與 docs/frontend-task-breakdown.md。
這個專案是「育兒期間減少工時申請書」的前台系統，需保留既有欄位代碼命名，例如 textbox1-2、optionbutton2-1、checkbox1-1。
請使用 HTML、CSS、原生 JavaScript，不使用前端框架。
請以手機優先的方式實作。
接下來我會逐步要求你完成各階段任務，請不要一次生成整個系統，也不要自行加入未經要求的功能。