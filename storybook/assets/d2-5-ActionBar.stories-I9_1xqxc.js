import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{o as n,s as r,t as i}from"./d2-helpers-CDC3M1mV.js";var a=t({Done:()=>p,Step1Empty:()=>u,Step2:()=>d,Step3:()=>f,__namedExportsOrder:()=>m,default:()=>s}),o,s,c,l,u,d,f,p,m;function h(){return(h=e((()=>{n(),o=e=>(e.querySelectorAll(`button`).forEach(e=>e.addEventListener(`click`,()=>{e.disabled||e.animate([{transform:`scale(.96)`},{transform:`none`}],{duration:180})})),e),s={tags:[`!dev`],title:`Storytelling design/ActionBar`,parameters:{docs:{description:{component:`The bottom bar of Storytelling design: Back on the left, the 3-dot progress in the middle, and the main action on the right. Back is hidden on step 1.`}}}},c=(e,t,n)=>[`<footer class="actionbar">`,`  <div class="ab-left">`+e+`</div>`,`  `+t,`  <div class="ab-right">`+n+`</div>`,`</footer>`].join(`
`),l=`<button type="button" class="btn btn-ghost">← Back</button>`,u={name:`Step 1 (Next disabled)`,render:()=>r(o(i({step:1,nextDisabled:!0})),{bar:!0}),parameters:{docs:{source:{code:c(`<button type="button" class="btn btn-ghost hidden">← Back</button>`,`<div class="progress">…Step 1 of 3…</div>`,`<button type="button" class="btn btn-primary" disabled>Next →</button>`)}}}},d={name:`Step 2 (Skip + Next)`,render:()=>r(o(i({step:2})),{bar:!0}),parameters:{docs:{source:{code:c(l,`<div class="progress">…Step 2 of 3…</div>`,`<button type="button" class="btn-link">Skip</button>
    <button type="button" class="btn btn-primary">Next →</button>`)}}}},f={name:`Step 3 (Get started)`,render:()=>r(o(i({step:3})),{bar:!0}),parameters:{docs:{source:{code:c(l,`<div class="progress">…Step 3 of 3…</div>`,`<button type="button" class="btn btn-primary">Get started →</button>`)}}}},p={name:`Done`,render:()=>r(o(i({done:!0})),{bar:!0}),parameters:{docs:{source:{code:c(l,`<div class="progress">…Done…</div>`,``)}}}},m=[`Step1Empty`,`Step2`,`Step3`,`Done`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'Step 1 (Next disabled)',
  render: () => light(live(actionbar({ step: 1, nextDisabled: true })), { bar: true }),
  parameters: { docs: { source: { code: code('<button type="button" class="btn btn-ghost hidden">← Back</button>', '<div class="progress">…Step 1 of 3…</div>', '<button type="button" class="btn btn-primary" disabled>Next →</button>') } } },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'Step 2 (Skip + Next)',
  render: () => light(live(actionbar({ step: 2 })), { bar: true }),
  parameters: { docs: { source: { code: code(back, '<div class="progress">…Step 2 of 3…</div>', '<button type="button" class="btn-link">Skip</button>\\n    <button type="button" class="btn btn-primary">Next →</button>') } } },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'Step 3 (Get started)',
  render: () => light(live(actionbar({ step: 3 })), { bar: true }),
  parameters: { docs: { source: { code: code(back, '<div class="progress">…Step 3 of 3…</div>', '<button type="button" class="btn btn-primary">Get started →</button>') } } },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Done',
  render: () => light(live(actionbar({ done: true })), { bar: true }),
  parameters: { docs: { source: { code: code(back, '<div class="progress">…Done…</div>', '') } } },
}`,...p.parameters?.docs?.source}}}})))()}export{s as a,f as i,u as n,a as o,d as r,h as s,p as t};