module.exports = {
  plugins: {
    'postcss-import': {},
    // Must run before preset-env so Sass-style `&__elem` BEM nesting is expanded
    // before preset-env's spec-compliant nesting transform sees it.
    'postcss-nested': {},
    'postcss-preset-env': {},
    autoprefixer: {},
    cssnano: process.env.NODE_ENV == 'production' ? {} : false
  }
}
