'use strict'

const { series, parallel, src, dest } = require('gulp')
const concat = require('gulp-concat')
const uglify = require('gulp-uglify')
const cleanCSS = require('gulp-clean-css')
const zip = require('gulp-zip')
const merge = require('merge-stream')

function buildCSS() {
  return src('src/css/*.css')
    .pipe(concat('site.css'))
    .pipe(cleanCSS())
    .pipe(dest('build/css'))
}

function buildJS() {
  return src('src/js/*.js')
    .pipe(concat('site.js'))
    .pipe(uglify())
    .pipe(dest('build/js'))
}

function copyPartials() {
  return src('src/partials/**/*.hbs')
    .pipe(dest('build/partials'))
}

function copyLayouts() {
  return src('src/layouts/**/*.hbs')
    .pipe(dest('build/layouts'))
}

function copyHelpers() {
  return src('src/helpers/**/*.js')
    .pipe(dest('build/helpers'))
}

function bundle() {
  return src('build/**/*')
    .pipe(zip('ui-bundle.zip'))
    .pipe(dest('.'))
}

exports.build = series(
  parallel(buildCSS, buildJS, copyPartials, copyLayouts, copyHelpers),
  bundle
)
exports.bundle = exports.build
exports.default = exports.build
