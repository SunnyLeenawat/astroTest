// @ts-check
import { defineConfig } from 'astro/config';

import preact from "@astrojs/preact";

// https://astro.build/config
export default defineConfig({
  site: "https://6b2becee85ca260471a974f6--astrotest-gln5.netlify.app/",
  integrations: [preact()]
});