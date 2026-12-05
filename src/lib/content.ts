// Page words and photos, edited at /keystatic (see keystatic.config.ts and CMS.md).
// The JSON files under content/ are the source of truth; these typed exports
// let pages import them like any other module, so every page stays static.

import type { Entry } from "@keystatic/core/reader";
import type keystaticConfig from "../../keystatic.config";
import settingsJson from "../../content/settings.json";
import homeJson from "../../content/pages/home.json";
import servicesJson from "../../content/pages/services.json";
import aboutJson from "../../content/pages/about.json";
import contactJson from "../../content/pages/contact.json";

type Singletons = (typeof keystaticConfig)["singletons"];
type Content<K extends keyof Singletons> = Entry<Singletons[K]>;
const load = <K extends keyof Singletons>(json: unknown) => json as Content<K>;

export const settings = load<"settings">(settingsJson);
export const home = load<"home">(homeJson);
export const servicesPage = load<"services">(servicesJson);
export const aboutPage = load<"about">(aboutJson);
export const contactPage = load<"contact">(contactJson);
