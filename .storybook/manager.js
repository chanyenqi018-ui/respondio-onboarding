import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming/create';

const fonts = 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif';
const light = create({
  base: 'light',
  brandTitle: 'respond.io · Onboarding components',
  brandUrl: '../',
  brandImage: './respond-io-logo-dark.svg',
  brandTarget: '_self',
  colorPrimary: '#1B70FF',
  colorSecondary: '#1B70FF',
  appBg: '#FFFFFF',
  appContentBg: '#FFFFFF',
  appPreviewBg: '#FFFFFF',
  appBorderColor: '#E6E8EB',
  appBorderRadius: 8,
  fontBase: fonts,
  textColor: '#1F2328',
  textMutedColor: '#6B7280',
  barTextColor: '#57606A',
  barSelectedColor: '#1B70FF',
  barHoverColor: '#1B70FF',
  barBg: '#FFFFFF',
  inputBg: '#FFFFFF',
  inputBorder: '#E6E8EB',
  inputTextColor: '#1F2328',
  inputBorderRadius: 8,
});
const dark = create({
  base: 'dark',
  brandTitle: 'respond.io · Onboarding components',
  brandUrl: '../',
  brandImage: './respond-io-logo.svg',
  brandTarget: '_self',
  colorPrimary: '#1B70FF',
  colorSecondary: '#1B70FF',
  appBg: '#06010E',
  appContentBg: '#06010E',
  appPreviewBg: '#06010E',
  appBorderColor: '#2A2D36',
  appBorderRadius: 8,
  fontBase: fonts,
  textColor: '#F2F3F5',
  textMutedColor: '#A9B1BC',
  barTextColor: '#A9B1BC',
  barSelectedColor: '#1B70FF',
  barHoverColor: '#1B70FF',
  barBg: '#06010E',
  inputBg: '#06010E',
  inputBorder: '#2A2D36',
  inputTextColor: '#F2F3F5',
  inputBorderRadius: 8,
});

const read = () => { try { return localStorage.getItem('rio-theme-sb') === 'light' ? 'light' : 'dark'; } catch (e) { return 'dark'; } };
let current = read();
const apply = (t) => {
  current = t;
  document.documentElement.setAttribute('data-sb-theme', t);
  addons.setConfig({ theme: t === 'dark' ? dark : light });
};
addons.setConfig({
  theme: current === 'dark' ? dark : light,
  showToolbar: false,
  showPanel: false,
  sidebar: { showRoots: true },
});
document.documentElement.setAttribute('data-sb-theme', current);
window.addEventListener('message', (e) => {
  const t = e.data && e.data.rioSbTheme;
  if ((t === 'dark' || t === 'light') && t !== current) apply(t);
});
window.addEventListener('storage', (e) => { if (e.key === 'rio-theme-sb') { const t = read(); if (t !== current) apply(t); } });
