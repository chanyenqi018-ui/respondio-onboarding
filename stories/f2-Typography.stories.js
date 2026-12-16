import { colourTable, tokenTable } from './foundations.js';

export default {
  tags: ['!dev'],
  title: 'Foundations/Typography',
  parameters: { docs: { description: { component: 'Inter type styles used in both designs.' } } },
};

const sample = (css, text) => (row) => { const s = document.createElement('span'); s.style.cssText = "font-family:Inter,sans-serif;" + css; s.textContent = text; return s; };
export const Immersive = { name: 'Immersive design', render: () => {
  const rows = [
    ['h1','48/50 · 400 · -1.07px','Welcome aboard','font-size:48px;line-height:50px;font-weight:400;letter-spacing:-1.07px'],
    ['h2','34/40 · 400 · -0.74px',"What's your industry?",'font-size:34px;line-height:40px;font-weight:400;letter-spacing:-.74px'],
    ['h3','24/32 · 400 · -0.47px','Connect your first channel','font-size:24px;line-height:32px;font-weight:400;letter-spacing:-.47px'],
    ['h4','20/24 · 600 · -0.33px','How many people work here?','font-size:20px;line-height:24px;font-weight:600;letter-spacing:-.33px'],
    ['h5','16/20 · 600 · -0.18px','What is your role?','font-size:16px;line-height:20px;font-weight:600;letter-spacing:-.18px'],
    ['Body','14/20 · 400 · -0.09px',"Pick all that apply.",'font-size:14px;line-height:20px;font-weight:400;letter-spacing:-.09px'],
    ['Button','14/16 · 500 · -0.09px','Next →','font-size:14px;line-height:16px;font-weight:500;letter-spacing:-.09px'],
    ['Caption','12/16 · 400','Step 3 of 7','font-size:12px;line-height:16px;font-weight:400'],
  ];
  return tokenTable(rows.map(([name,value,text,css]) => ({ name, token: 'Inter', value, css, text })), { preview: (r) => sample(r.css, r.text)(r) });
} };

export const Storytelling = { name: 'Storytelling design', render: () => {
  const rows = [
    ['Step title','22/29 · 600 · -0.022em','Tell us about your business','font-size:22px;line-height:29px;font-weight:600;letter-spacing:-.022em'],
    ['Description','13.5/20 · 400','We ask so we can suggest templates.','font-size:13.5px;line-height:20px;font-weight:400'],
    ['Group label','12.5 · 600','Who are your main customers?','font-size:12.5px;font-weight:600'],
    ['Pill chip','12.5 · 500','Businesses (B2B)','font-size:12.5px;font-weight:500'],
    ['Panel title','24/30 · 600','Assign and collaborate as a team','font-size:24px;line-height:30px;font-weight:600'],
  ];
  return tokenTable(rows.map(([name,value,text,css]) => ({ name, token: 'Inter', value, css, text })), { preview: (r) => sample(r.css, r.text)(r) });
} };
