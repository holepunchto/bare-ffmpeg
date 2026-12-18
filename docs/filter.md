# Filter

> [!IMPORTANT]
> This feature is experimental. The API is subject to change, and everything may break.

The `Filter` API provides access to FFmpeg filters by name.

## Constructor

```js
const filter = new ffmpeg.Filter(name)
```

### Parameters

- `name` (`string`): The filter name. Only these filters are built: `abuffer`, `abuffersink`, `afade`, `aformat`, `aresample`, `asetnsamples`, `astats`, `buffer`, `buffersink`, `color`, `format`, `hflip`, `hstack`, `lut`, `negate`, `nullsink`, `scale`, `sine`, `split`, `testsrc`, `transpose`, `vflip`, `volume`

**Returns**: A new `Filter` instance

## Example

```js
const filter = new ffmpeg.Filter('buffer')
```
