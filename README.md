# subtlex-ch-wf

Typed JSON distribution of the Chinese word frequency dataset `SUBTLEX-CH-WF`.

This package publishes a parsed JSON version of `data/SUBTLEX-CH-WF` (tab-separated source)
and exposes it as a default ESM export with TypeScript definitions.

## What this package contains

- `SUBTLEX-CH-WF.json`: Parsed dataset payload
- `index.js`: ESM entrypoint that default-exports the JSON
- `index.d.ts`: Handwritten type definitions for the exported structure

The exported object shape is:

- `metadata.totalCharacterCount`: total character tokens in the corpus
- `metadata.contextNumber`: number of subtitle contexts
- `headers`: original source headers (preserved exactly)
- `data`: array of rows with fields:
  - `Word`
  - `WCount`
  - `W/million`
  - `logW`
  - `W-CD`
  - `W-CD%`
  - `logW-CD`

## Install

```bash
npm install subtlex-ch-wf
```

## Usage

```js
import subtlexChWf from "subtlex-ch-wf";

console.log(subtlexChWf.metadata.totalCharacterCount);
console.log(subtlexChWf.data[0]);
```

You can also import the raw JSON subpath export:

```js
import dataset from "subtlex-ch-wf/SUBTLEX-CH-WF.json";
```

## Regenerating the JSON

The source TSV-like file lives at `data/SUBTLEX-CH-WF`. To regenerate the published JSON:

```bash
bun run convert:data
```

This runs `scripts/convert-subtlex-ch-wf.ts` and writes `SUBTLEX-CH-WF.json` to the repository root.

## Repository

- Source: [github.com/leonsilicon/subtlex-ch-wf](https://github.com/leonsilicon/subtlex-ch-wf)
