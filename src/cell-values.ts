import { Question } from "./prompt.ts";

export interface CellMapping {
  cell: string;
  question: string;
  answer?: string;
}

export const loadCellMappings = (
  sheet: GoogleAppsScript.Spreadsheet.Sheet,
): CellMapping[] => {
  const values = sheet.getDataRange().getValues();
  const dataRows = values.slice(1);

  return dataRows.map((row, index) => {
    const question = row[0];
    const cell = `a${index + 2}`;
    return { cell, question };
  });
};

export const updateCellValues = (
  sheet: GoogleAppsScript.Spreadsheet.Sheet,
  extractedData: Question[],
) => {
  for (const d of extractedData) {
    const cell = "b" + d.cell.substring(1);

    sheet.getRange(cell).clearContent();
    sheet.getRange(cell ?? "").setValue(d.answer);
  }
};
