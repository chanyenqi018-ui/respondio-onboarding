import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming/create';

const theme = create({
  base: 'light',
  brandTitle: 'respond.io · Onboarding components',
  brandUrl: '../',
  brandImage: './respond-io-logo.svg',
  brandTarget: '_self',

  colorPrimary: '#1B70FF',
  colorSecondary: '#1B70FF',

  appBg: '#FFFFFF',
  appContentBg: '#FFFFFF',
  appPreviewBg: '#FFFFFF',
  appBorderColor: '#E6EAF0',
  appBorderRadius: 8,

  fontBase: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif',
  fontCode: 'ui-monospace, SFMono-Regular, Menlo, monospace',

  textColor: '#1F2328',
  textMutedColor: '#6B7280',
  barTextColor: '#57606A',
  barSelectedColor: '#1B70FF',
  barHoverColor: '#1B70FF',
  barBg: '#FFFFFF',
  inputBorderRadius: 8,
});

addons.setConfig({
  theme,
  showToolbar: false,
  showPanel: false,
  sidebar: { showRoots: true },
});
