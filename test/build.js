module.exports = function build({ device }) {
  const options = { identifier: 'to.holepunch.bare.ffmpeg.test' }

  if (device.platform !== 'ios') return options

  let signing = {}

  try {
    signing = require('./signing.json')
  } catch {}

  const { identity: applicationIdentity, ...rest } = signing

  return {
    ...options,
    ios: { sign: 'provisioningProfile' in signing, applicationIdentity, ...rest }
  }
}
