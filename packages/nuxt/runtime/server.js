import { useRuntimeConfig } from "#imports";
import { Automatio } from "automatio";

/** The Automatio client, for server routes. */
export function useAutomatio(event) {
  const apiKey = useRuntimeConfig(event).automatio?.apiKey || undefined;
  // Without a key in the config the client reads AUTOMATIO_API_KEY.
  return new Automatio({ apiKey });
}
