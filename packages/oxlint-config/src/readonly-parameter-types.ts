/**
 * Options of `typescript/prefer-readonly-parameter-types` in `baseConfig`.
 *
 * A rule entry in a project replaces the options instead of merging them, so spread these and extend
 * `allow` to add project types.
 */
export const readonlyParameterTypesOptions = {
	// Built-in types that cannot be made readonly.
	allow: [
		{
			from: 'lib' as const,
			name: [
				'AbortSignal',
				'CryptoKey',
				'Date',
				'FormData',
				'Headers',
				'ReadableStream',
				'Request',
				'Response',
				'URL',
				'Uint8Array',
			],
		},
	],
	// Parameters without a type annotation get their type from a library (callbacks, handlers).
	ignoreInferredTypes: true,
	// `ReadonlyMap` and `ReadonlySet` have methods, which are not mutation.
	treatMethodsAsReadonly: true,
};
