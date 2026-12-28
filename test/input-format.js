const test = require('brittle')
const os = require('bare-os')
const process = require('bare-process')
const ffmpeg = require('..')

test('input format should instantiate', (t) => {
  t.ok(new ffmpeg.InputFormat())
})

test('InputFormat should expose an extensions getter', (t) => {
  const inputFormat = new ffmpeg.InputFormat('webm')
  t.is(inputFormat.extensions, 'mkv,mk3d,mka,mks,webm')
})

test('InputFormat should expose an mimeType getter', (t) => {
  const inputFormat = new ffmpeg.InputFormat('webm')
  t.is(inputFormat.mimeType, 'audio/webm,audio/x-matroska,video/webm,video/x-matroska')
})

test('InputFormat should expose an name getter', (t) => {
  const inputFormat = new ffmpeg.InputFormat('webm')
  t.is(inputFormat.name, 'matroska,webm')
})

test('InputFormat should expose a static method to create from handle', (t) => {
  const handle = new ArrayBuffer(8)

  const inputFormat = ffmpeg.InputFormat.from(handle)

  t.ok(inputFormat)
})

test('InputFormat.listDevices throws when the format cannot list devices', (t) => {
  t.exception(() => ffmpeg.InputFormat.listDevices('webm'))
})

test('InputFormat.listDevices throws without a valid format name', (t) => {
  t.exception.all(() => ffmpeg.InputFormat.listDevices(null), TypeError)
  t.exception.all(() => ffmpeg.InputFormat.listDevices(123), TypeError)
  t.exception(() => ffmpeg.InputFormat.listDevices('nope'))
})

test('InputFormat throws when the name is not a string', (t) => {
  t.exception.all(() => new ffmpeg.InputFormat(null), TypeError)
  t.exception.all(() => new ffmpeg.InputFormat(123), TypeError)
})

test(
  'InputFormat.listDevices throws for avfoundation',
  { skip: os.platform() !== 'darwin' },
  (t) => {
    t.exception(() => ffmpeg.InputFormat.listDevices('avfoundation'))
  }
)

test('InputFormat has the device formats of this platform', (t) => {
  const deviceFormats = {
    darwin: ['avfoundation'],
    ios: ['avfoundation'],
    linux: ['v4l2', 'alsa'],
    win32: ['dshow'],
    android: ['android_camera']
  }[os.platform()]

  for (const name of deviceFormats) {
    t.execution(() => new ffmpeg.InputFormat(name), name)
  }
})

// Depends on the devices of the machine, dshow fails when there's no microphone
const deviceFormat = { linux: 'v4l2', win32: 'dshow' }[os.platform()]
const deviceFilter = { skip: !deviceFormat || process.env.CI }

test('InputFormat.listDevices returns an array of devices', deviceFilter, (t) => {
  const devices = ffmpeg.InputFormat.listDevices(deviceFormat)
  t.ok(Array.isArray(devices))

  for (const device of devices) {
    t.is(typeof device.name, 'string')
    t.is(typeof device.description, 'string')
    t.is(typeof device.default, 'boolean')
    t.ok(Array.isArray(device.mediaTypes))
  }
})

test(
  'InputFormat pulse constructs or says libpulse is missing',
  { skip: os.platform() !== 'linux' },
  (t) => {
    try {
      new ffmpeg.InputFormat('pulse')
      t.pass('libpulse loaded')
    } catch (err) {
      t.ok(err.message.includes("Input format 'pulse' is not available"), err.message)
    }
  }
)

// libpulse is loaded on demand, so pulse works only where the library is
// installed and a server is running. Either way the process survives.
test(
  'InputFormat pulse opens or throws, never kills the process',
  { skip: os.platform() !== 'linux' },
  (t) => {
    try {
      t.ok(Array.isArray(ffmpeg.InputFormat.listDevices('pulse')))
    } catch (err) {
      t.ok(err instanceof Error, err.message)
    }
  }
)

test('InputFormat name with a NUL', (t) => {
  t.exception.all(() => new ffmpeg.InputFormat('webm\0x'), TypeError)
})
