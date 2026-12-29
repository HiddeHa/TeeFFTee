import {defineConfig} from '@playwright/test';
export default defineConfig({testDir:'e2e',testMatch:'meta-tiers.db.spec.ts',workers:1,expect:{timeout:3000},use:{viewport:{width:1280,height:800}}});
