// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import cloudflare from '@astrojs/cloudflare';
import javascriptObfuscator from 'vite-plugin-javascript-obfuscator';

export default defineConfig({
  site: 'https://www.manchesterderby.com',
  output: 'static',
  adapter: cloudflare(),
  build: {
    format: 'directory'
  },
  integrations: [react(), sitemap()],
  vite: {
    plugins: [
      process.env.NODE_ENV === 'production' && javascriptObfuscator({
        options: {
          compact: true,
          controlFlowFlattening: true,
          controlFlowFlatteningThreshold: 0.5,
          deadCodeInjection: true,
          deadCodeInjectionThreshold: 0.2,
          stringArray: true,
          stringArrayThreshold: 0.5,
          rotateStringArray: true,
          selfDefending: true,
          disableConsoleOutput: false
        }
      })
    ].filter(Boolean)
  }
});
