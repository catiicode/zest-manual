'use strict'

module.exports = (...args) => {
  // Remove the Handlebars options object (last argument)
  const options = args.pop()
  // Return the first truthy value, or the last value
  for (const arg of args) {
    if (arg) return arg
  }
  return args[args.length - 1] || ''
}
