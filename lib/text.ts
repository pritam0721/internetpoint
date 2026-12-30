export type Lang = "en" | "bn";

/** Bengali is optional everywhere: English is the fallback. */
export type Text = { en: string; bn?: string };

export const pick = (text: Text, lang: Lang) => (lang === "bn" && text.bn?.trim() ? text.bn : text.en);

/** The language a piece of text will actually be shown in (for the lang attribute). */
export const shownLang = (text: Text, lang: Lang): Lang => (lang === "bn" && text.bn?.trim() ? "bn" : "en");
