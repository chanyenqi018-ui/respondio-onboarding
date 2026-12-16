import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{i as n,r}from"./demo-D6dl9lHr.js";import{i,n as a,o,r as s,s as c}from"./d2-helpers-DVn7Js-o.js";var l=t({Default:()=>f,Focus:()=>m,Hover:()=>p,MultiSelect:()=>g,Selected:()=>h,__namedExportsOrder:()=>_,default:()=>u}),u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{o(),r(),u={tags:[`!dev`],title:`Storytelling design/OptionTile`,parameters:{docs:{description:{component:`Storytelling design does not use tiles. It uses small pill chips (28px tall, fully rounded) for every choice, single or multiple. Click a chip to select it.`}}}},d=[`1–10`,`11–50`,`51–250`,`251–1,000`],f={render:()=>c(a(i(d)),{width:`md`}),parameters:{docs:{source:{code:s(`1–10`)}}}},p={render:()=>n(c(a(i(d)),{width:`md`}),`.chip:nth-child(2)`,`is-hover`),parameters:{docs:{source:{code:`.chip:hover {
  border-color: #9FABB9;
  background: #F1F4F8;
}`}}}},m={render:()=>n(c(a(i(d)),{width:`md`}),`.chip:nth-child(2)`,`is-focus`),parameters:{docs:{source:{code:`.d2 :focus-visible {
  outline: 2px solid var(--blue);
  outline-offset: 2px;
}`}}}},h={render:()=>c(a(i(d,{selected:[`11–50`]})),{width:`md`}),parameters:{docs:{source:{code:s(`11–50`,{checked:!0})}}}},g={name:`Multi-select`,render:()=>c(a(i([`Assist with online checkout`,`Booking appointments`,`Customer support`,`Receive payment`],{kind:`multi`,selected:[`Booking appointments`]})),{width:`md`}),parameters:{docs:{source:{code:s(`Booking appointments`,{kind:`multi`,checked:!0})}}}},_=[`Default`,`Hover`,`Focus`,`Selected`,`MultiSelect`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => light(bindChips(chipGroup(SIZES)), { width: 'md' }),
  parameters: { docs: { source: { code: chip('1–10') } } },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => state(light(bindChips(chipGroup(SIZES)), { width: 'md' }), '.chip:nth-child(2)', 'is-hover'),
  parameters: { docs: { source: { code: '.chip:hover {\\n  border-color: #9FABB9;\\n  background: #F1F4F8;\\n}' } } },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => state(light(bindChips(chipGroup(SIZES)), { width: 'md' }), '.chip:nth-child(2)', 'is-focus'),
  parameters: { docs: { source: { code: '.d2 :focus-visible {\\n  outline: 2px solid var(--blue);\\n  outline-offset: 2px;\\n}' } } },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => light(bindChips(chipGroup(SIZES, { selected: ['11–50'] })), { width: 'md' }),
  parameters: { docs: { source: { code: chip('11–50', { checked: true }) } } },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Multi-select',
  render: () => light(bindChips(chipGroup(['Assist with online checkout', 'Booking appointments', 'Customer support', 'Receive payment'], { kind: 'multi', selected: ['Booking appointments'] })), { width: 'md' }),
  parameters: { docs: { source: { code: chip('Booking appointments', { kind: 'multi', checked: true }) } } },
}`,...g.parameters?.docs?.source}}}})))()}export{h as a,v as c,g as i,m as n,u as o,p as r,l as s,f as t};