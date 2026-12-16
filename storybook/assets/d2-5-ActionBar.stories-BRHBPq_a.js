import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{i as n,r}from"./demo-D6dl9lHr.js";import{o as i,s as a,t as o}from"./d2-helpers-DVn7Js-o.js";var s=t({Done:()=>g,Hover:()=>m,Step1Empty:()=>f,Step2:()=>p,Step3:()=>h,__namedExportsOrder:()=>_,default:()=>l}),c,l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{i(),r(),c=e=>(e.querySelectorAll(`button`).forEach(e=>e.addEventListener(`click`,()=>{e.disabled||e.animate([{transform:`scale(.96)`},{transform:`none`}],{duration:180})})),e),l={tags:[`!dev`],title:`Storytelling design/ActionBar`,parameters:{docs:{description:{component:`The bottom bar of Storytelling design: Back on the left, the 3-dot progress in the middle, and the main action on the right. Back is hidden on step 1.`}}}},u=(e,t,n)=>[`<footer class="actionbar">`,`  <div class="ab-left">`+e+`</div>`,`  `+t,`  <div class="ab-right">`+n+`</div>`,`</footer>`].join(`
`),d=`<button type="button" class="btn btn-ghost">← Back</button>`,f={name:`Step 1 (Next disabled, Sign in)`,render:()=>a(c(o({step:1,nextDisabled:!0})),{bar:!0}),parameters:{docs:{source:{code:u(`<button type="button" class="btn btn-ghost hidden">← Back</button>`,`<div class="progress">…Step 1 of 3…</div>`,`<button type="button" class="btn btn-primary" disabled>Next →</button>`).replace(`</footer>`,`<p class="signin">Have an account? <a href="https://app.respond.io/user/login">Sign in</a></p>
</footer>`)}}}},p={name:`Step 2 (Back + Next)`,render:()=>a(c(o({step:2})),{bar:!0}),parameters:{docs:{source:{code:u(d,`<div class="progress">…Step 2 of 3…</div>`,`<button type="button" class="btn btn-primary">Next →</button>`)}}}},m={render:()=>n(a(c(o({step:2})),{bar:!0}),`.btn`,`is-hover`),parameters:{docs:{source:{code:`.btn-primary:hover {
  background: var(--blue-hover);
}
.btn-ghost:hover {
  background: #F4F6F9;
}`}}}},h={name:`Step 3 (Get started)`,render:()=>a(c(o({step:3})),{bar:!0}),parameters:{docs:{source:{code:u(d,`<div class="progress">…Step 3 of 3…</div>`,`<button type="button" class="btn btn-primary">Get started →</button>`)}}}},g={name:`Done`,render:()=>a(c(o({done:!0})),{bar:!0}),parameters:{docs:{source:{code:u(d,`<div class="progress">…Done…</div>`,``)}}}},_=[`Step1Empty`,`Step2`,`Hover`,`Step3`,`Done`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'Step 1 (Next disabled, Sign in)',
  render: () => light(live(actionbar({ step: 1, nextDisabled: true })), { bar: true }),
  parameters: { docs: { source: { code: code('<button type="button" class="btn btn-ghost hidden">← Back</button>', '<div class="progress">…Step 1 of 3…</div>', '<button type="button" class="btn btn-primary" disabled>Next →</button>').replace('</footer>', '<p class="signin">Have an account? <a href="https://app.respond.io/user/login">Sign in</a></p>\\n</footer>') } } },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Step 2 (Back + Next)',
  render: () => light(live(actionbar({ step: 2 })), { bar: true }),
  parameters: { docs: { source: { code: code(back, '<div class="progress">…Step 2 of 3…</div>', '<button type="button" class="btn btn-primary">Next →</button>') } } },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => state(light(live(actionbar({ step: 2 })), { bar: true }), '.btn', 'is-hover'),
  parameters: { docs: { source: { code: '.btn-primary:hover {\\n  background: var(--blue-hover);\\n}\\n.btn-ghost:hover {\\n  background: #F4F6F9;\\n}' } } },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Step 3 (Get started)',
  render: () => light(live(actionbar({ step: 3 })), { bar: true }),
  parameters: { docs: { source: { code: code(back, '<div class="progress">…Step 3 of 3…</div>', '<button type="button" class="btn btn-primary">Get started →</button>') } } },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Done',
  render: () => light(live(actionbar({ done: true })), { bar: true }),
  parameters: { docs: { source: { code: code(back, '<div class="progress">…Done…</div>', '') } } },
}`,...g.parameters?.docs?.source}}}})))()}export{h as a,v as c,p as i,m as n,l as o,f as r,s,g as t};