import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{i as n,n as r,r as i}from"./demo-D6dl9lHr.js";import{i as a,n as o,o as s,r as c,s as l}from"./d2-helpers-DVn7Js-o.js";var u=t({Default:()=>p,Focus:()=>h,Hover:()=>m,MultiSelect:()=>_,NoAnswer:()=>v,Other:()=>b,Selected:()=>g,__namedExportsOrder:()=>x,default:()=>d}),d,f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{s(),i(),d={tags:[`!dev`],title:`Storytelling design/OptionTile`,parameters:{docs:{description:{component:`Storytelling design does not use tiles. It uses small pill chips (28px tall, fully rounded) for every choice, single or multiple. Click a chip to select it.`}}}},f=[`1–10`,`11–50`,`51–250`,`251–1,000`],p={render:()=>l(o(a(f)),{width:`md`}),parameters:{docs:{source:{code:c(`1–10`)}}}},m={render:()=>n(l(o(a(f)),{width:`md`}),`.chip:nth-child(2)`,`is-hover`),parameters:{docs:{source:{code:`.chip:hover {
  border-color: #9FABB9;
  background: #F1F4F8;
}`}}}},h={render:()=>n(l(o(a(f)),{width:`md`}),`.chip:nth-child(2)`,`is-focus`),parameters:{docs:{source:{code:`.d2 :focus-visible {
  outline: 2px solid var(--blue);
  outline-offset: 2px;
}`}}}},g={render:()=>l(o(a(f,{selected:[`11–50`]})),{width:`md`}),parameters:{docs:{source:{code:c(`11–50`,{checked:!0})}}}},_={name:`Multi-select`,render:()=>l(o(a([`Assist with online checkout`,`Booking appointments`,`Customer support`,`Receive payment`],{kind:`multi`,selected:[`Booking appointments`]})),{width:`md`}),parameters:{docs:{source:{code:c(`Booking appointments`,{kind:`multi`,checked:!0})}}}},v={name:`Error: no answer, Next disabled`,render:()=>{let e=document.createElement(`div`);return e.append(o(a(f)),r(`<div style="margin-top:16px"><button type="button" class="btn btn-primary" disabled>Next →</button></div>`)),l(e,{width:`md`})},parameters:{docs:{source:{code:`<button type="button" class="btn btn-primary" disabled>Next →</button>`}}}},y=`<div class="other-wrap"><input class="other-input" type="text" placeholder="Please specify" aria-label="Please specify" autocomplete="off"></div>`,b={name:`Other, with "Please specify"`,render:()=>{let e=document.createElement(`div`);return e.append(o(a([`Healthcare`,`Education`,`Real Estate`,`Other`],{selected:[`Other`]})),r(y)),l(e,{width:`md`})},parameters:{docs:{source:{code:c(`Other`,{checked:!0})+`
<div class="other-wrap"><input class="other-input" type="text" placeholder="Please specify" aria-label="Please specify" autocomplete="off"></div>`}}}},x=[`Default`,`Hover`,`Focus`,`Selected`,`MultiSelect`,`NoAnswer`,`Other`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => light(bindChips(chipGroup(SIZES)), { width: 'md' }),
  parameters: { docs: { source: { code: chip('1–10') } } },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => state(light(bindChips(chipGroup(SIZES)), { width: 'md' }), '.chip:nth-child(2)', 'is-hover'),
  parameters: { docs: { source: { code: '.chip:hover {\\n  border-color: #9FABB9;\\n  background: #F1F4F8;\\n}' } } },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => state(light(bindChips(chipGroup(SIZES)), { width: 'md' }), '.chip:nth-child(2)', 'is-focus'),
  parameters: { docs: { source: { code: '.d2 :focus-visible {\\n  outline: 2px solid var(--blue);\\n  outline-offset: 2px;\\n}' } } },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => light(bindChips(chipGroup(SIZES, { selected: ['11–50'] })), { width: 'md' }),
  parameters: { docs: { source: { code: chip('11–50', { checked: true }) } } },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: 'Multi-select',
  render: () => light(bindChips(chipGroup(['Assist with online checkout', 'Booking appointments', 'Customer support', 'Receive payment'], { kind: 'multi', selected: ['Booking appointments'] })), { width: 'md' }),
  parameters: { docs: { source: { code: chip('Booking appointments', { kind: 'multi', checked: true }) } } },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Error: no answer, Next disabled',
  render: () => { const w = document.createElement('div'); w.append(bindChips(chipGroup(SIZES)), html('<div style="margin-top:16px"><button type="button" class="btn btn-primary" disabled>Next →</button></div>')); return light(w, { width: 'md' }); },
  parameters: { docs: { source: { code: '<button type="button" class="btn btn-primary" disabled>Next →</button>' } } },
}`,...v.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Other, with "Please specify"',
  render: () => { const w = document.createElement('div'); w.append(bindChips(chipGroup(['Healthcare', 'Education', 'Real Estate', 'Other'], { selected: ['Other'] })), html(otherHtml)); return light(w, { width: 'md' }); },
  parameters: { docs: { source: { code: chip('Other', { checked: true }) + '\\n' + otherHtml } } },
}`,...b.parameters?.docs?.source}}}})))()}export{v as a,d as c,_ as i,u as l,h as n,b as o,m as r,g as s,p as t,S as u};