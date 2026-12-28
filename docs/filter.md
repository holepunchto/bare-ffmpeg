# Filter

> [!IMPORTANT]
> This feature is experimental. The API is subject to change, and everything may break.

The `Filter` API provides access to FFmpeg filters by name.

## Constructor

```js
const filter = new ffmpeg.Filter(name)
```

### Parameters

- `name` (`string`): The filter name (e.g., `'scale'`, `'buffer'`, `'overlay'`). These filters are not built: `adrawgraph`, `aecho`, `amovie`, `dctdnoiz`, `drawgraph`, `flanger`, `headphone`, `histogram`, `mcompand`, `movie`, `removegrain`, `removelogo`, `showfreqs`, `showvolume`, `swapuv`, `thistogram`, `tremolo`, `v360`, `vibrato`, `waveform`

**Returns**: A new `Filter` instance

## Example

```js
const filter = new ffmpeg.Filter('buffer')
```
