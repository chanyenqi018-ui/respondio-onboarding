/** Storybook config: plain HTML components, built with Vite. */
export default {
  framework: { name: '@storybook/html-vite', options: {} },
  addons: ['@storybook/addon-docs'],
  stories: ['../stories/**/*.stories.js'],
  // Built output goes to /storybook so GitHub Pages serves it at <site>/storybook/
};
