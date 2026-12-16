import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{i as n,n as r,o as i,r as a,s as o}from"./d2-helpers-CDC3M1mV.js";var s=t({Default:()=>u,Hover:()=>d,MultiSelect:()=>p,Selected:()=>f,__namedExportsOrder:()=>m,default:()=>c}),c,l,u,d,f,p,m;function h(){return(h=e((()=>{i(),c={tags:[`!dev`],title:`Storytelling design/OptionTile`,parameters:{docs:{description:{component:`Storytelling design does not use tiles. It uses small pill chips (28px tall, fully rounded) for every choice, single or multiple. Click a chip to select it.`}}}},l=[`1–10`,`11–50`,`51–250`,`251–1,000`],u={render:()=>o(r(n(l)),{width:`md`}),parameters:{docs:{source:{code:a(`1–10`)}}}},d={render:()=>o(r(n(l)),{width:`md`}),parameters:{docs:{source:{code:`.chip:hover {
  border-color: #9FABB9;
  background: #F1F4F8;
}`}}}},f={render:()=>o(r(n(l,{selected:[`11–50`]})),{width:`md`}),parameters:{docs:{source:{code:a(`11–50`,{checked:!0})}}}},p={name:`Multi-select`,render:()=>o(r(n([`Assist with online checkout`,`Booking appointments`,`Customer support`,`Receive payment`],{kind:`multi`,selected:[`Booking appointments`]})),{width:`md`}),parameters:{docs:{source:{code:a(`Booking appointments`,{kind:`multi`,checked:!0})}}}},m=[`Default`,`Hover`,`Selected`,`MultiSelect`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => light(bindChips(chipGroup(SIZES)), { width: 'md' }),
  parameters: { docs: { source: { code: chip('1–10') } } },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => light(bindChips(chipGroup(SIZES)), { width: 'md' }),
  parameters: { docs: { source: { code: '.chip:hover {\\n  border-color: #9FABB9;\\n  background: #F1F4F8;\\n}' } } },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => light(bindChips(chipGroup(SIZES, { selected: ['11–50'] })), { width: 'md' }),
  parameters: { docs: { source: { code: chip('11–50', { checked: true }) } } },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Multi-select',
  render: () => light(bindChips(chipGroup(['Assist with online checkout', 'Booking appointments', 'Customer support', 'Receive payment'], { kind: 'multi', selected: ['Booking appointments'] })), { width: 'md' }),
  parameters: { docs: { source: { code: chip('Booking appointments', { kind: 'multi', checked: true }) } } },
}`,...p.parameters?.docs?.source}}}})))()}export{c as a,f as i,d as n,s as o,p as r,h as s,u as t};