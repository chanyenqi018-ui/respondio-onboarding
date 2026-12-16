import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{i as n,r,t as i}from"./demo-D6dl9lHr.js";var a=t({Default:()=>h,Disabled:()=>b,Focus:()=>y,Hover:()=>v,MultiSelect:()=>_,NoAnswer:()=>S,Other:()=>C,Selected:()=>g,WideWithMeta:()=>x,__namedExportsOrder:()=>w,default:()=>l}),o,s,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{r(),{OptionTile:o,OptionGroup:s,TextField:c}=window.RIO,l={tags:[`!dev`],title:`Immersive design/OptionTile`,parameters:{docs:{description:{component:`One choice in a list, single (radio) or multiple (checkbox). Use it when the user picks from a fixed set of answers. Click a tile to select it.`}}}},u=(e,t,n,r=``)=>[`<button type="button" class="rio-option-tile`+r+`" role="`+(t===`multi`?`checkbox`:`radio`)+`" aria-checked="`+n+`">`,`  <span class="rio-option-tile__mark"></span>`,`  <span class="rio-option-tile__label">`+e+`</span>`,`</button>`].join(`
`),d=(e,t)=>{let n=[...e.querySelectorAll(`.rio-option-tile`)].find(e=>e.dataset.label===t);n&&(n.tabIndex=0,n.focus({preventScroll:!0}))},f=(e,t)=>{let n=t,r=document.createElement(`div`),i=()=>{r.replaceChildren(s({kind:`single`,ariaLabel:`Options`,children:e.map(e=>o({label:e,kind:`single`,selected:n===e,onSelect:e=>{n=e,i(),d(r,e)}}))}))};return i(),r},p=(e,t)=>{let n=[...t],r=document.createElement(`div`),i=()=>{r.replaceChildren(s({kind:`multi`,cols:2,ariaLabel:`Goals`,children:e.map(e=>o({label:e,kind:`multi`,selected:n.includes(e),onSelect:e=>{n=n.includes(e)?n.filter(t=>t!==e):[...n,e],i(),d(r,e)}}))}))};return i(),r},m=[`Customer support`,`Booking appointments`,`Sending quotations`],h={render:()=>i(`dark`,f(m,``),{width:`md`}),parameters:{docs:{source:{code:u(`Customer support`,`single`,!1)}}}},g={render:()=>i(`dark`,f(m,`Customer support`),{width:`md`}),parameters:{docs:{source:{code:u(`Customer support`,`single`,!0)}}}},_={name:`Multi-select`,render:()=>i(`dark`,p([`Assist with online checkout`,`Booking appointments`,`Customer support`,`Receive payment`],[`Booking appointments`]),{width:`md`}),parameters:{docs:{source:{code:u(`Booking appointments`,`multi`,!0)}}}},v={render:()=>n(i(`dark`,f(m,``),{width:`md`}),`.rio-option-tile:nth-child(2)`,`is-hover`),parameters:{docs:{source:{code:`.rio-option-tile:hover {
  background: var(--rio-surface-hover);
  border-color: var(--rio-border-hover);
}`}}}},y={render:()=>n(i(`dark`,o({label:`Customer support`,kind:`single`}),{width:`md`}),`.rio-option-tile`,`is-focus`),parameters:{docs:{source:{code:`/* Keyboard focus shows the focus ring. Arrow keys move between tiles inside an OptionGroup. */`}}}},b={render:()=>i(`dark`,o({label:`Not available yet`,kind:`single`,disabled:!0}),{width:`md`}),parameters:{docs:{source:{code:u(`Not available yet`,`single`,!1).replace(`role=`,`aria-disabled="true" role=`)}}}},x={name:`Wide, with a second line`,render:()=>{let e=`Telegram`,t=document.createElement(`div`),n=[{label:`Website Live Chat`,meta:`~2 min · Paste 1 script`},{label:`Telegram`,meta:`~5 min · Needs BotFather token`}],r=()=>{t.replaceChildren(s({kind:`single`,ariaLabel:`Channel`,children:n.map(n=>o({label:n.label,meta:n.meta,kind:`single`,wide:!0,selected:e===n.label,onSelect:n=>{e=n,r(),d(t,n)}}))}))};return r(),i(`dark`,t,{width:`md`})},parameters:{docs:{source:{code:`<button type="button" class="rio-option-tile is-wide" role="radio" aria-checked="false">
  <span class="rio-option-tile__mark"></span>
  <span class="rio-option-tile__text">
    <span class="rio-option-tile__label">Website Live Chat</span>
    <span class="rio-option-tile__meta">~2 min · Paste 1 script</span>
  </span>
</button>`}}}},S={name:`Error: Next with no answer`,render:()=>{let e=f(m,``),t=document.createElement(`div`);t.setAttribute(`role`,`status`),t.style.cssText=`display:inline-block;margin-top:16px;padding:10px 16px;border-radius:8px;background:#1C1D21;color:#fff;font-size:13px;font-weight:500`,t.textContent=`Choose an answer to continue.`;let n=document.createElement(`div`);return n.style.textAlign=`center`,n.append(e,t),i(`dark`,n,{width:`md`})},parameters:{docs:{source:{code:`<div class="toast show" role="status">Choose an answer to continue.</div>`}}}},C={name:`Other, with "Please specify"`,render:()=>{let e=document.createElement(`div`),t=c({id:`d1-other`,label:null,placeholder:`Please specify`});return t.classList.add(`other-wrap`),t.input.setAttribute(`aria-label`,`Please specify`),e.append(s({kind:`single`,cols:2,ariaLabel:`Industry`,children:[`Healthcare`,`Education`,`Real Estate`,`Other`].map(e=>o({label:e,kind:`single`,selected:e===`Other`}))}),t),i(`dark`,e,{width:`md`})},parameters:{docs:{source:{code:u(`Other`,`single`,!0)+`
<div class="rio-text-field other-wrap">
  <input class="rio-text-field__input" placeholder="Please specify" aria-label="Please specify">
</div>`}}}},w=[`Default`,`Selected`,`MultiSelect`,`Hover`,`Focus`,`Disabled`,`WideWithMeta`,`NoAnswer`,`Other`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => box('dark', singleGroup(OPTS, ''), { width: 'md' }),
  parameters: { docs: { source: { code: tileCode('Customer support', 'single', false) } } },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => box('dark', singleGroup(OPTS, 'Customer support'), { width: 'md' }),
  parameters: { docs: { source: { code: tileCode('Customer support', 'single', true) } } },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: 'Multi-select',
  render: () => box('dark', multiGroup(['Assist with online checkout', 'Booking appointments', 'Customer support', 'Receive payment'], ['Booking appointments']), { width: 'md' }),
  parameters: { docs: { source: { code: tileCode('Booking appointments', 'multi', true) } } },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => state(box('dark', singleGroup(OPTS, ''), { width: 'md' }), '.rio-option-tile:nth-child(2)', 'is-hover'),
  parameters: { docs: { source: { code: ['.rio-option-tile:hover {', '  background: var(--rio-surface-hover);', '  border-color: var(--rio-border-hover);', '}'].join('\\n') } } },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => state(box('dark', OptionTile({ label: 'Customer support', kind: 'single' }), { width: 'md' }), '.rio-option-tile', 'is-focus'),
  parameters: { docs: { source: { code: '/* Keyboard focus shows the focus ring. Arrow keys move between tiles inside an OptionGroup. */' } } },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => box('dark', OptionTile({ label: 'Not available yet', kind: 'single', disabled: true }), { width: 'md' }),
  parameters: { docs: { source: { code: tileCode('Not available yet', 'single', false).replace('role=', 'aria-disabled="true" role=') } } },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Error: Next with no answer',
  render: () => { const w = singleGroup(OPTS, ''); const t = document.createElement('div'); t.setAttribute('role', 'status'); t.style.cssText = 'display:inline-block;margin-top:16px;padding:10px 16px;border-radius:8px;background:#1C1D21;color:#fff;font-size:13px;font-weight:500'; t.textContent = 'Choose an answer to continue.'; const b = document.createElement('div'); b.style.textAlign = 'center'; b.append(w, t); return box('dark', b, { width: 'md' }); },
  parameters: { docs: { source: { code: '<div class="toast show" role="status">Choose an answer to continue.</div>' } } },
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'Other, with "Please specify"',
  render: () => { const w = document.createElement('div'); const tf = TextField({ id: 'd1-other', label: null, placeholder: 'Please specify' }); tf.classList.add('other-wrap'); tf.input.setAttribute('aria-label', 'Please specify');
    w.append(OptionGroup({ kind: 'single', cols: 2, ariaLabel: 'Industry', children: ['Healthcare', 'Education', 'Real Estate', 'Other'].map((o) => OptionTile({ label: o, kind: 'single', selected: o === 'Other' })) }), tf); return box('dark', w, { width: 'md' }); },
  parameters: { docs: { source: { code: tileCode('Other', 'single', true) + '\\n<div class="rio-text-field other-wrap">\\n  <input class="rio-text-field__input" placeholder="Please specify" aria-label="Please specify">\\n</div>' } } },
}`,...C.parameters?.docs?.source}}}})))()}export{_ as a,g as c,a as d,T as f,v as i,x as l,b as n,S as o,y as r,C as s,h as t,l as u};