import { lang } from "next/root-params";
import { defaultLocale, isLocale, type Locale } from "./config";
import { localize, translate, type TParams } from "./translate";

// Current request locale (from the [lang] root segment). Server components only.
export async function getLocale(): Promise<Locale> {
  const value = await lang();
  return isLocale(value) ? value : defaultLocale;
}

export type TFunction = (text: string, params?: TParams) => string;

export async function getT(): Promise<TFunction> {
  const locale = await getLocale();
  return (text, params) => translate(locale, text, params);
}

export async function getLocalized() {
  const locale = await getLocale();
  return { locale, t: ((text: string, params?: TParams) => translate(locale, text, params)) as TFunction, localize: <T,>(v: T) => localize(locale, v) };
}
