import os from 'node:os';

export default {
  variables: {
    QA: 'Rohan More',
    OS: `${os.type()} ${os.release()}`,
    URL: 'https://verool.com'
  }
};