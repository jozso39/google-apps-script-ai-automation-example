import { loadCellMappings, updateCellValues } from "./cell-values.ts";
import { askGemini } from "./gemini.ts";
import { catchError, showAllert } from "./utils.ts";
import { createGeminiRequestBody } from "./prompt.ts";

declare let global: {
  doGet: (e?: GoogleAppsScript.Events.DoGet) =>
    | GoogleAppsScript.HTML.HtmlOutput
    | GoogleAppsScript.Content.TextOutput;
  doPost: (e?: GoogleAppsScript.Events.DoPost) =>
    | GoogleAppsScript.HTML.HtmlOutput
    | GoogleAppsScript.Content.TextOutput;
  [key: string]: () => void;
};

/**
 * Adds a custom menu to the Google Sheet UI when the spreadsheet is opened.
 */
global.onOpen = () => {
  SpreadsheetApp.getUi()
    .createMenu("Automation")
    // you can add menu items and map them to global function calls
    .addItem("Start", "functionCall")
    .addToUi();
};

// this will run when the menu option is used
global.functionCall = () => {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = spreadsheet.getActiveSheet();
  const questions = loadCellMappings(sheet);

  spreadsheet.toast("Prompting Gemini AI...");
  const geminiRequestBody = createGeminiRequestBody(questions);
  const [geminiError, extractedData] = catchError(() =>
    askGemini(
      geminiRequestBody,
    )
  );
  if (geminiError) {
    showAllert(
      "Gemini Error",
      `Google Gemini AI threw an error when getting values:\n` + geminiError,
    );
    return;
  }

  updateCellValues(sheet, extractedData);
  return;
};
