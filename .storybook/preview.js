import '../tokens/tokens.css';
import '../components/rio-components.css';
import '../components/rio-components.js';
import '../stories/design2.css';
import './preview.css';
import '../components/prefs.css';
import '../components/prefs.js';

export default {
  tags: [],
  parameters: {
    layout: 'fullscreen',
    controls: { disable: true },
    actions: { disable: true },
    options: {
      storySort: {
        order: [
          'Introduction',
          'Design 1 · Dark', ['QuestionShell', 'StepProgress', 'OptionTile', 'TextField', 'ActionBar'],
          'Design 2 · Light', ['QuestionShell', 'StepProgress', 'OptionTile', 'TextField', 'ActionBar'],
        ],
      },
    },
    docs: {
      toc: false,
      canvas: { sourceState: 'hidden' },
      source: { language: 'html' },
    },
  },
};
