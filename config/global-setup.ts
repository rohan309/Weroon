import { mkdir, writeFile } from 'fs/promises';
import os from 'os';
import path from 'path';
import { BASE_URL } from './env';

async function globalSetup() {

    const resultsDir = path.resolve('allure-results');

    // Create Allure results directory
    await mkdir(resultsDir, { recursive: true });

    // Get current machine OS details
    const operatingSystem =
        `${os.type()} ${os.release()} (${os.arch()})`;

    // Allure environment details
    const environmentDetails = [
        'QA=Rohan More',
        `OS=${operatingSystem}`,
        `URL=${BASE_URL}`
    ].join('\n');

    await writeFile(
        path.join(resultsDir, 'environment.properties'),
        environmentDetails,
        'utf-8'
    );
}

export default globalSetup;