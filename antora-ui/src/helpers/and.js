'use strict'

module.exports = (...args) => {
  // Remove the Handlebars options object (last argument)
  args.pop()
  // Return true if all values are truthy
  return args.every(arg => arg)
}
