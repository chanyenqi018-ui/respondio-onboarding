/** Storybook config: plain HTML components, built with Vite. */
export default {
  framework: { name: '@storybook/html-vite', options: {} },
  addons: ['@storybook/addon-docs'],
  stories: ['../stories/**/*.mdx', '../stories/**/*.stories.js'],
  staticDirs: ['../components/assets'],
  docs: { defaultName: 'Docs' },
  storySorts: [{ order: ['Introduction', 'Foundations', ['Colours', 'Typography', 'Spacing & radius', 'Motion'], 'Storytelling design', ['QuestionShell', 'StepProgress', 'OptionTile', 'TextField', 'ActionBar'], 'Immersive design', ['QuestionShell', 'StepProgress', 'OptionTile', 'TextField', 'ActionBar']] }],
  // Built output goes to /storybook so GitHub Pages serves it at <site>/storybook/
};
