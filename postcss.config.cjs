module.exports = {
  plugins: {
    'postcss-import': {},
    'postcss-nesting': {},
    'postcss-custom-properties': {
      preserve: true,
    },
    autoprefixer: {},
    cssnano: process.env.NODE_ENV === 'production' ? {
      options: {
        discardComments: { removeAll: true },
      },
    } : false,
  },
};
