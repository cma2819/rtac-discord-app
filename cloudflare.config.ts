import { bindings, defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'rtac-discord-app',
    compatibilityDate: '2026-11-01',
    entrypoint: 'src/index.ts',
    observability: {
      enabled: true,
    },
    // 値は設定ファイルに書かず、`cf workers secrets update` で設定する（README 参照）
    env: {
      DISCORD_APPLICATION_ID: bindings.secret(),
      DISCORD_PUBLIC_KEY: bindings.secret(),
      DISCORD_TOKEN: bindings.secret(),
      DISCORD_NOTIFICATION_CHANNEL_ID: bindings.secret(),
      GOOGLE_CALENDAR_ID: bindings.secret(),
      GOOGLE_SERVICE_ACCOUNT_KEY: bindings.secret(),
    },
  },
});
