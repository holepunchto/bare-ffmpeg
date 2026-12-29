const test = require('brittle')
const ffmpeg = require('..')

const { channelLayouts } = ffmpeg.constants

test('ChannelLayout.from accepts a name', (t) => {
  t.is(ffmpeg.ChannelLayout.from('STEREO').mask, channelLayouts.STEREO)
})

test('ChannelLayout.from accepts a mask', (t) => {
  t.is(ffmpeg.ChannelLayout.from(channelLayouts.STEREO).mask, channelLayouts.STEREO)
})

test('ChannelLayout.from accepts another layout', (t) => {
  const stereo = ffmpeg.ChannelLayout.from('STEREO')

  t.is(ffmpeg.ChannelLayout.from(stereo).mask, channelLayouts.STEREO)
})

test('ChannelLayout.from throws for a value that is not a layout', (t) => {
  for (const value of [undefined, null, {}, true]) {
    t.exception.all(() => ffmpeg.ChannelLayout.from(value), TypeError)
  }
})
