import { definePreview } from '@storybook/react-vite'
import '../tokens/global.css'

const preview = definePreview({
  addons: [],
  parameters: {
    layout: 'centered',
    controls: { matchers: { color: /(background|color)$/i, date: /Date$/i } },
  },
})

export default preview
