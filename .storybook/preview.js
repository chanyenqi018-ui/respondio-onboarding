import '../tokens/tokens.css';
import '../components/rio-components.css';
import '../components/rio-components.js';
import './preview.css';

/* Every story sits on the respond.io dark backdrop, in docs and canvas. */
const onDark = (storyFn) => {
  const wrap = document.createElement('div');
  wrap.className = 'sb-dark';
  const out = storyFn();
  if (typeof out === 'string') wrap.innerHTML = out; else wrap.append(out);
  return wrap;
};

export default {
  decorators: [onDark],
  parameters: {
    layout: 'fullscreen',
    controls: { expanded: true },
  },
};
