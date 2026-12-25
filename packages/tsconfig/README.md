# My personal TypeScript configurations

> [!WARNING]
> `@mheob/tsconfig` is deprecated and gets no new presets or updates. Existing versions keep working. Move to the preset that fits your project, and compare the compiler options, because they are not identical.
>
> | Preset of this package | Replacement |
> | --- | --- |
> | `base` | [`@tsconfig/strictest`](https://www.npmjs.com/package/@tsconfig/strictest) |
> | `commonjs` (default), `esm` | [`@tsconfig/node24`](https://www.npmjs.com/package/@tsconfig/node24) |
> | `astro` | [`astro/tsconfigs/strict`](https://docs.astro.build/en/guides/typescript/) |
> | `nextjs` | [`@tsconfig/next`](https://www.npmjs.com/package/@tsconfig/next) |
> | `react` | [`@tsconfig/vite-react`](https://www.npmjs.com/package/@tsconfig/vite-react) |

To make my configurations a bit easier I share my `tsconfig.json`s.

## Install

### With NPM

```sh
npm install -D @mheob/tsconfig
```

### With YARN

```sh
yarn add -D @mheob/tsconfig
```

### With PNPM

```sh
pnpm add -D @mheob/tsconfig
```

### With PNPM

```sh
pnpm add -D @mheob/tsconfig
```

## Usage

`tsconfig.json`

### Default (same as `commonjs.json`)

```json
{
	"extends": "@mheob/tsconfig"
}
```

or

```json
{
	"extends": "@mheob/tsconfig/commonjs.json"
}
```

You can of course extend or overwrite all settings.

```json
{
	"extends": "@mheob/tsconfig",
	"compilerOptions": {
		"outDir": "dist"
	}
}
```

### Specified configurations

#### Astro

```json
{
	"extends": "@mheob/tsconfig/astro.json"
}
```

#### ESM

```json
{
	"extends": "@mheob/tsconfig/esm.json"
}
```

#### Next.js

```json
{
	"extends": "@mheob/tsconfig/nextjs.json"
}
```

#### React

```json
{
	"extends": "@mheob/tsconfig/react.json"
}
```
