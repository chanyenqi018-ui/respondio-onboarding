/** Storybook config: plain HTML components, built with Vite. */
export default {
  framework: { name: '@storybook/html-vite', options: {} },
  addons: ['@storybook/addon-docs'],
  stories: ['../stories/**/*.mdx', '../stories/**/*.stories.js'],
  staticDirs: ['../components/assets'],
  docs: { defaultName: 'Docs' },
  // Built output goes to /storybook so GitHub Pages serves it at <site>/storybook/
};
