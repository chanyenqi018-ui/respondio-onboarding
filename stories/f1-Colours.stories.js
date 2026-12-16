import { colourTable, tokenTable } from './foundations.js';

export default {
  tags: ['!dev'],
  title: 'Foundations/Colours',
  parameters: { docs: { description: { component: 'Colour tokens used in both designs. Click Copy to copy a value.' } } },
};

export const Immersive = { name: 'Immersive design', render: () => colourTable([
  ['Dark backdrop', [['Background','--rio-dark-bg','#06010E'],['Glow purple','--rio-glow-purple','#541773'],['Glow blue','--rio-glow-blue','#003999'],['Glow blue 2','--rio-glow-blue-2','#004AC7'],['CTA blue','--rio-dark-primary','#1B70FF'],['CTA hover','--rio-dark-primary-hover','#005AF1']]],
  ['Primary', [['Primary','--rio-primary','#1A6EFF'],['Primary hover','--rio-primary-hover','#0058F0'],['Primary pressed','--rio-primary-pressed','#0049C7'],['Soft blue','--rio-primary-soft','#F0F5FF'],['Accent','--rio-primary-accent','#BDD6FF'],['Link','--rio-link','#4287FF']]],
  ['Neutrals', [['White','--rio-white','#FFFFFF'],['Subtle bg','--rio-bg-subtle','#F9FAFB'],['Grey','--rio-grey','#F2F2F3'],['Text primary','--rio-text','#282E34'],['Text secondary','--rio-text-2','#626F7F'],['Text tertiary','--rio-text-3','#97A0AA']]],
  ['Status', [['Success','--rio-success','#2CA54A'],['Warning','--rio-warning','#FA8900'],['Danger','--rio-danger','#FF382E'],['AI','--rio-ai','#7370FF']]],
]) };

export const Storytelling = { name: 'Storytelling design', render: () => colourTable([
  ['Surfaces and text', [['White','--d2-white','#FFFFFF'],['Line','--d2-line','#E3E8EF'],['Line strong','--d2-line-strong','#CBD4DF'],['Ink','--d2-ink','#282E34'],['Ink 2','--d2-ink-2','#626F7F'],['Ink 3','--d2-ink-3','#8A96A3']]],
  ['Blue', [['Blue','--d2-blue','#1A6EFF'],['Blue hover','--d2-blue-hover','#0058F0'],['Blue tint','--d2-blue-tint','#F0F5FF'],['Selected text','--d2-blue-text','#0F4FC4'],['Next disabled','--d2-disabled','#C9D6EA'],['Panel dot','--d2-panel-blue','#1B70FF']]],
  ['Pills, errors and progress', [['Pill border','--d2-pill-border','#D5DDE7'],['Pill dot','--d2-pill-dot','#C3CDD9'],['Pill hover','--d2-pill-hover','#F1F4F8'],['Error border','--d2-error','#D14343'],['Error text','--d2-error-text','#C4322B'],['Done dot','--d2-dot-done','#9DBDF7']]],
  ['Dark panel backdrop', [['Backdrop','--d2-dark-bg','#06010E'],['Glow purple','--d2-glow-purple','#541773'],['Glow blue','--d2-glow-blue','#003999'],['Glow blue 2','--d2-glow-blue-2','#004AC7']]],
]) };
