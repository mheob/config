import { defineConfig } from 'oxlint';

import { vitePlusConfig } from '../../../dist/index.mjs';

export default defineConfig({
	extends: [vitePlusConfig],
});
