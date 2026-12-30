
import { defineConfig } from '@playwright/test';
import { BASE_URL } from './config/env';
import os from 'os';

export default defineConfig({

    testDir: './tests/web',

    timeout: 60_000,

    expect: {
        timeout: 15_000
    },

    fullyParallel: false,

    workers: 1,

    reporter: [
        ['list'],
        ['html', { open: 'never' }],
        [
            'allure-playwright',
            {
                resultsDir: 'allure-results',

            }
        ]
    ],

    use: {
        baseURL: BASE_URL,

        browserName: 'chromium',

        headless: false,

        launchOptions: {
            args: ['--start-maximized']
        },

        viewport: null,

        screenshot: 'only-on-failure',

        video: 'retain-on-failure',

        trace: 'retain-on-failure',

        actionTimeout: 15_000,

        navigationTimeout: 30_000
    }
});
