import { defineConfig } from 'oxlint';

export const vitePlusConfig = defineConfig({
	// The plugin ships with `vite-plus`, so only projects that use this preset need Vite+.
	jsPlugins: [{ name: 'vite-plus', specifier: 'vite-plus/oxlint-plugin' }],

	options: {
		typeAware: true,
		typeCheck: true,
	},

	rules: {
		'vite-plus/prefer-vite-plus-imports': 'error',
	},
});
