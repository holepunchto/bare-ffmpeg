const binding = require('../binding')
const constants = require('./constants')

module.exports = class FFmpegChannelLayout {
  constructor(handle) {
    this._handle = handle
  }

  get nbChannels() {
    return binding.getChannelLayoutNbChannels(this._handle)
  }

  get mask() {
    return binding.getChannelLayoutMask(this._handle)
  }

  static from(value) {
    if (value instanceof FFmpegChannelLayout) {
      return new this(binding.copyChannelLayout(value._handle))
    }

    return new this(binding.channelLayoutFromMask(constants.toChannelLayout(value)))
  }

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: FFmpegChannelLayout },
      nbChannels: this.nbChannels
    }
  }
}
