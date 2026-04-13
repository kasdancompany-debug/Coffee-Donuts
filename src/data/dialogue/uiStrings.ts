import raw from './ui.sample.json';

export type UiStrings = {
  hints: Record<string, string>;
  labels: Record<string, string>;
};

/** JSON-backed UI copy — extend `ui.sample.json` or replace with locale files */
export const UI_STRINGS: UiStrings = raw as UiStrings;
