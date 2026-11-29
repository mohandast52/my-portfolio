module.exports = {
  productionBrowserSourceMaps: true,
  publicRuntimeConfig: {},
  // SWC replaces babel-plugin-styled-components (no .babelrc anymore).
  compiler: {
    styledComponents: true,
  },
  // The wedding invitation is a standalone static page (no app shell), kept as
  // plain HTML in public/ so it is easy to edit; serve it at a clean URL.
  async rewrites() {
    return [
      {
        source: '/wedding-invitation',
        destination: '/wedding-invitation/index.html',
      },
    ];
  },
};
