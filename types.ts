
export enum View {
  PASSWORD,
  INTRO,
  MAIN_MENU,
  LOT_CALCULATOR,
  SIMPLE_CALCULATOR,
  NOTES,
}

export interface LotHistoryItem {
  id: string;
  calculation: string;
  result: string;
}

export interface SimpleHistoryItem {
  id: string;
  expression: string;
  result: string;
}