import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{o as n,s as r,t as i}from"./d2-helpers-CDC3M1mV.js";var a=t({Done:()=>f,Step1Empty:()=>l,Step2:()=>u,Step3:()=>d,__namedExportsOrder:()=>p,default:()=>o}),o,s,c,l,u,d,f,p;function m(){return(m=e((()=>{n(),o={title:`Design 2 · Light/ActionBar`,parameters:{docs:{description:{component:`The bottom bar of Design 2: Back on the left, the 3-dot progress in the middle, and the main action on the right. Back is hidden on step 1.`}}}},s=(e,t,n)=>[`<footer class="actionbar">`,`  <div class="ab-left">`+e+`</div>`,`  `+t,`  <div class="ab-right">`+n+`</div>`,`</footer>`].join(`
`),c=`<button type="button" class="btn btn-ghost">← Back</button>`,l={name:`Step 1 (Next disabled)`,render:()=>r(i({step:1,nextDisabled:!0}),{bar:!0}),parameters:{docs:{source:{code:s(`<button type="button" class="btn btn-ghost hidden">← Back</button>`,`<div class="progress">…Step 1 of 3…</div>`,`<button type="button" class="btn btn-primary" disabled>Next →</button>`)}}}},u={name:`Step 2 (Skip + Next)`,render:()=>r(i({step:2}),{bar:!0}),parameters:{docs:{source:{code:s(c,`<div class="progress">…Step 2 of 3…</div>`,`<button type="button" class="btn-link">Skip</button>
    <button type="button" class="btn btn-primary">Next →</button>`)}}}},d={name:`Step 3 (Get started)`,render:()=>r(i({step:3}),{bar:!0}),parameters:{docs:{source:{code:s(c,`<div class="progress">…Step 3 of 3…</div>`,`<button type="button" class="btn btn-primary">Get started →</button>`)}}}},f={name:`Done`,render:()=>r(i({done:!0}),{bar:!0}),parameters:{docs:{source:{code:s(c,`<div class="progress">…Done…</div>`,``)}}}},p=[`Step1Empty`,`Step2`,`Step3`,`Done`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: 'Step 1 (Next disabled)',
  render: () => light(actionbar({ step: 1, nextDisabled: true }), { bar: true }),
  parameters: { docs: { source: { code: code('<button type="button" class="btn btn-ghost hidden">← Back</button>', '<div class="progress">…Step 1 of 3…</div>', '<button type="button" class="btn btn-primary" disabled>Next →</button>') } } },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'Step 2 (Skip + Next)',
  render: () => light(actionbar({ step: 2 }), { bar: true }),
  parameters: { docs: { source: { code: code(back, '<div class="progress">…Step 2 of 3…</div>', '<button type="button" class="btn-link">Skip</button>\\n    <button type="button" class="btn btn-primary">Next →</button>') } } },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'Step 3 (Get started)',
  render: () => light(actionbar({ step: 3 }), { bar: true }),
  parameters: { docs: { source: { code: code(back, '<div class="progress">…Step 3 of 3…</div>', '<button type="button" class="btn btn-primary">Get started →</button>') } } },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'Done',
  render: () => light(actionbar({ done: true }), { bar: true }),
  parameters: { docs: { source: { code: code(back, '<div class="progress">…Done…</div>', '') } } },
}`,...f.parameters?.docs?.source}}}})))()}export{o as a,d as i,l as n,a as o,u as r,m as s,f as t};