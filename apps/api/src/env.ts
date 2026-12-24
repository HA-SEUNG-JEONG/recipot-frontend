import { config } from 'dotenv';

// 로컬에서는 레포 루트의 .env 를 읽는다. 배포 환경에는 파일이 없고 환경 변수가 주어진다.
config({ path: new URL('../../../.env', import.meta.url), quiet: true });
