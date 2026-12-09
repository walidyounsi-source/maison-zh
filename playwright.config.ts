import { defineConfig, devices } from '@playwright/test';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
const dataDir=mkdtempSync(join(tmpdir(),'maison-qa-'));
export default defineConfig({
  testDir:'./tests',
  workers:1,
  use:{baseURL:'http://127.0.0.1:3100',launchOptions:{executablePath:process.env.CHROMIUM_PATH||undefined}},
  projects:[
    {name:'desktop',use:{...devices['Desktop Chrome']}},
    {name:'mobile',use:{...devices['Pixel 7']}},
  ],
  webServer:{
    command:'npm run start -- --hostname 127.0.0.1 --port 3100',
    url:'http://127.0.0.1:3100',
    env:{
      MAISON_DB_PATH:join(dataDir,'test.sqlite'),
      MAISON_ADMIN_USER:'qa-local',
      MAISON_ADMIN_PASSWORD:'fixture-only-1234567890',
    },
  },
});
