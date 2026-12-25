import { defineConfig } from 'oxlint';

import { angularConfig } from '../../../dist/index.mjs';

export default defineConfig({
	extends: [angularConfig],
});
