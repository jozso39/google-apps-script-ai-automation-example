export const getSheetByName = (
  spreadsheet: GoogleAppsScript.Spreadsheet.Spreadsheet,
  sheetName: string,
): GoogleAppsScript.Spreadsheet.Sheet => {
  const sheet = spreadsheet.getSheetByName(sheetName);
  if (!sheet) {
    throw new Error(`Sheet named "${sheetName}" not found.`);
  }
  return sheet;
};

/**
 * Displays an alert dialog in the Google Sheets UI with the specified title, message, and button set.
 *
 * @param title - The title of the alert dialog.
 * @param message - The message to display in the alert dialog.
 * @param button - (Optional) The set of buttons to display in the alert. Defaults to `SpreadsheetApp.getUi().ButtonSet.OK`.
 * @returns The user's response to the alert dialog.
 */
export const showAllert = (
  title: string,
  message: string,
  button: GoogleAppsScript.Base.ButtonSet = SpreadsheetApp.getUi().ButtonSet.OK,
) => {
  const ui = SpreadsheetApp.getUi();
  const response = ui.alert(
    title,
    message,
    button,
  );
  return response;
};

export function catchError<T>(fn: () => T): [Error] | [undefined, T] {
  try {
    const result = fn();
    return [undefined, result];
  } catch (error) {
    return [error as Error];
  }
}
