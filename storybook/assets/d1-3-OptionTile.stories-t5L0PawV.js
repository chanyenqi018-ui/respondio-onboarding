import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{r as n,t as r}from"./demo-BtpSMvo0.js";var i=t({Default:()=>p,Disabled:()=>v,Focus:()=>_,Hover:()=>g,MultiSelect:()=>h,Selected:()=>m,WideWithMeta:()=>y,__namedExportsOrder:()=>b,default:()=>s}),a,o,s,c,l,u,d,f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{n(),{OptionTile:a,OptionGroup:o}=window.RIO,s={title:`Design 1 · Dark/OptionTile`,parameters:{docs:{description:{component:`One choice in a list, single (radio) or multiple (checkbox). Use it when the user picks from a fixed set of answers. Click a tile to select it.`}}}},c=(e,t,n,r=``)=>[`<button type="button" class="rio-option-tile`+r+`" role="`+(t===`multi`?`checkbox`:`radio`)+`" aria-checked="`+n+`">`,`  <span class="rio-option-tile__mark"></span>`,`  <span class="rio-option-tile__label">`+e+`</span>`,`</button>`].join(`
`),l=(e,t)=>{let n=[...e.querySelectorAll(`.rio-option-tile`)].find(e=>e.dataset.label===t);n&&(n.tabIndex=0,n.focus({preventScroll:!0}))},u=(e,t)=>{let n=t,r=document.createElement(`div`),i=()=>{r.replaceChildren(o({kind:`single`,ariaLabel:`Options`,children:e.map(e=>a({label:e,kind:`single`,selected:n===e,onSelect:e=>{n=e,i(),l(r,e)}}))}))};return i(),r},d=(e,t)=>{let n=[...t],r=document.createElement(`div`),i=()=>{r.replaceChildren(o({kind:`multi`,cols:2,ariaLabel:`Goals`,children:e.map(e=>a({label:e,kind:`multi`,selected:n.includes(e),onSelect:e=>{n=n.includes(e)?n.filter(t=>t!==e):[...n,e],i(),l(r,e)}}))}))};return i(),r},f=[`Customer support`,`Booking appointments`,`Sending quotations`],p={render:()=>r(`dark`,u(f,``),{width:`md`}),parameters:{docs:{source:{code:c(`Customer support`,`single`,!1)}}}},m={render:()=>r(`dark`,u(f,`Customer support`),{width:`md`}),parameters:{docs:{source:{code:c(`Customer support`,`single`,!0)}}}},h={name:`Multi-select`,render:()=>r(`dark`,d([`Assist with online checkout`,`Booking appointments`,`Customer support`,`Receive payment`],[`Booking appointments`]),{width:`md`}),parameters:{docs:{source:{code:c(`Booking appointments`,`multi`,!0)}}}},g={render:()=>r(`dark`,a({label:`Customer support`,kind:`single`}),{width:`md`}),play:async({canvasElement:e})=>{e.querySelector(`.rio-option-tile`).style.cssText=`background:var(--rio-surface-hover);border-color:var(--rio-border-hover)`},parameters:{docs:{source:{code:`.rio-option-tile:hover {
  background: var(--rio-surface-hover);
  border-color: var(--rio-border-hover);
}`}}}},_={render:()=>r(`dark`,a({label:`Customer support`,kind:`single`}),{width:`md`}),play:async({canvasElement:e})=>{let t=e.querySelector(`.rio-option-tile`);t.tabIndex=0,t.focus({preventScroll:!0})},parameters:{docs:{source:{code:`/* Keyboard focus shows the focus ring. Arrow keys move between tiles inside an OptionGroup. */`}}}},v={render:()=>r(`dark`,a({label:`Not available yet`,kind:`single`,disabled:!0}),{width:`md`}),parameters:{docs:{source:{code:c(`Not available yet`,`single`,!1).replace(`role=`,`aria-disabled="true" role=`)}}}},y={name:`Wide, with a second line`,render:()=>{let e=`Telegram`,t=document.createElement(`div`),n=[{label:`Website Live Chat`,meta:`~2 min · Paste 1 script`},{label:`Telegram`,meta:`~5 min · Needs BotFather token`}],i=()=>{t.replaceChildren(o({kind:`single`,ariaLabel:`Channel`,children:n.map(n=>a({label:n.label,meta:n.meta,kind:`single`,wide:!0,selected:e===n.label,onSelect:n=>{e=n,i(),l(t,n)}}))}))};return i(),r(`dark`,t,{width:`md`})},parameters:{docs:{source:{code:`<button type="button" class="rio-option-tile is-wide" role="radio" aria-checked="false">
  <span class="rio-option-tile__mark"></span>
  <span class="rio-option-tile__text">
    <span class="rio-option-tile__label">Website Live Chat</span>
    <span class="rio-option-tile__meta">~2 min · Paste 1 script</span>
  </span>
</button>`}}}},b=[`Default`,`Selected`,`MultiSelect`,`Hover`,`Focus`,`Disabled`,`WideWithMeta`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => box('dark', singleGroup(OPTS, ''), { width: 'md' }),
  parameters: { docs: { source: { code: tileCode('Customer support', 'single', false) } } },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => box('dark', singleGroup(OPTS, 'Customer support'), { width: 'md' }),
  parameters: { docs: { source: { code: tileCode('Customer support', 'single', true) } } },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Multi-select',
  render: () => box('dark', multiGroup(['Assist with online checkout', 'Booking appointments', 'Customer support', 'Receive payment'], ['Booking appointments']), { width: 'md' }),
  parameters: { docs: { source: { code: tileCode('Booking appointments', 'multi', true) } } },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => box('dark', OptionTile({ label: 'Customer support', kind: 'single' }), { width: 'md' }),
  play: async ({ canvasElement }) => { canvasElement.querySelector('.rio-option-tile').style.cssText = 'background:var(--rio-surface-hover);border-color:var(--rio-border-hover)'; },
  parameters: { docs: { source: { code: ['.rio-option-tile:hover {', '  background: var(--rio-surface-hover);', '  border-color: var(--rio-border-hover);', '}'].join('\\n') } } },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => box('dark', OptionTile({ label: 'Customer support', kind: 'single' }), { width: 'md' }),
  play: async ({ canvasElement }) => { const t = canvasElement.querySelector('.rio-option-tile'); t.tabIndex = 0; t.focus({ preventScroll: true }); },
  parameters: { docs: { source: { code: '/* Keyboard focus shows the focus ring. Arrow keys move between tiles inside an OptionGroup. */' } } },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => box('dark', OptionTile({ label: 'Not available yet', kind: 'single', disabled: true }), { width: 'md' }),
  parameters: { docs: { source: { code: tileCode('Not available yet', 'single', false).replace('role=', 'aria-disabled="true" role=') } } },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Wide, with a second line',
  render: () => {
    let sel = 'Telegram';
    const wrap = document.createElement('div');
    const opts = [{ label: 'Website Live Chat', meta: '~2 min · Paste 1 script' }, { label: 'Telegram', meta: '~5 min · Needs BotFather token' }];
    const draw = () => { wrap.replaceChildren(OptionGroup({ kind: 'single', ariaLabel: 'Channel', children: opts.map((o) =>
      OptionTile({ label: o.label, meta: o.meta, kind: 'single', wide: true, selected: sel === o.label, onSelect: (v) => { sel = v; draw(); refocus(wrap, v); } })) })); };
    draw();
    return box('dark', wrap, { width: 'md' });
  },
  parameters: { docs: { source: { code: [
    '<button type="button" class="rio-option-tile is-wide" role="radio" aria-checked="false">',
    '  <span class="rio-option-tile__mark"></span>',
    '  <span class="rio-option-tile__text">',
    '    <span class="rio-option-tile__label">Website Live Chat</span>',
    '    <span class="rio-option-tile__meta">~2 min · Paste 1 script</span>',
    '  </span>',
    '</button>'].join('\\n') } } },
}`,...y.parameters?.docs?.source}}}})))()}export{h as a,s as c,g as i,i as l,v as n,m as o,_ as r,y as s,p as t,x as u};