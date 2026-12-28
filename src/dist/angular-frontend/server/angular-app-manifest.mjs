
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/',
  locale: undefined,
  routes: undefined,
  assets: {
    'index.csr.html': {size: 18794, hash: '433d600166f7a617b2a462b56a730abdee1ab16d4b45ad39d354d3edfa61bb44', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 18339, hash: 'ecc0891996d02e34b3dffd93909bcd27057c534be25af758f3229d0adb6ed39f', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'styles-ANCOH46R.css': {size: 2617, hash: 'lCq0DFz9HyQ', text: () => import('./assets-chunks/styles-ANCOH46R_css.mjs').then(m => m.default)}
  },
};
