import type { Locale } from "../lib/content-contracts.ts";
import type messages from "../messages/en.json";

declare module "use-intl" {
  interface AppConfig {
    Locale: Locale;
    Messages: typeof messages;
  }
}
