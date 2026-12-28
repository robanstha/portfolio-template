
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/',
  locale: undefined,
  routes: undefined,
  assets: {
    'index.csr.html': {size: 9987, hash: '556a2fcd941c273235c8b4e5cf0a4026871a02d6cc8f6fb7b690b7eaa7d8fa6c', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 10076, hash: '1ae126906151ab2321025433a4db92e9f43252e2d96fae0c4c5e7b7043b4e894', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'styles-UHG6Q55B.css': {size: 3006, hash: '2F6AFZQG1c4', text: () => import('./assets-chunks/styles-UHG6Q55B_css.mjs').then(m => m.default)}
  },
};
