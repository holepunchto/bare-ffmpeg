const test = require('brittle')
const ffmpeg = require('..')

const { channelLayouts } = ffmpeg.constants

test('ChannelLayout.from accepts a name, a mask and another layout', (t) => {
  const stereo = ffmpeg.ChannelLayout.from('STEREO')

  t.is(stereo.mask, channelLayouts.STEREO)
  t.is(ffmpeg.ChannelLayout.from(channelLayouts.STEREO).mask, channelLayouts.STEREO)
  t.is(ffmpeg.ChannelLayout.from(stereo).mask, channelLayouts.STEREO)
})

test('ChannelLayout.from throws for a value that is not a layout', (t) => {
  for (const value of [undefined, null, {}, true]) {
    t.exception.all(() => ffmpeg.ChannelLayout.from(value), /Channel layout must be/)
  }
})

test('a frame throws for an undefined channel layout', (t) => {
  using frame = new ffmpeg.Frame()

  t.exception.all(() => {
    frame.channelLayout = undefined
  }, /Channel layout must be/)
})
