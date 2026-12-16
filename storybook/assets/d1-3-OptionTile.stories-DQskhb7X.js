import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{i as n,r,t as i}from"./demo-D6dl9lHr.js";var a=t({Default:()=>m,Disabled:()=>y,Focus:()=>v,Hover:()=>_,MultiSelect:()=>g,Selected:()=>h,WideWithMeta:()=>b,__namedExportsOrder:()=>x,default:()=>c}),o,s,c,l,u,d,f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{r(),{OptionTile:o,OptionGroup:s}=window.RIO,c={tags:[`!dev`],title:`Immersive design/OptionTile`,parameters:{docs:{description:{component:`One choice in a list, single (radio) or multiple (checkbox). Use it when the user picks from a fixed set of answers. Click a tile to select it.`}}}},l=(e,t,n,r=``)=>[`<button type="button" class="rio-option-tile`+r+`" role="`+(t===`multi`?`checkbox`:`radio`)+`" aria-checked="`+n+`">`,`  <span class="rio-option-tile__mark"></span>`,`  <span class="rio-option-tile__label">`+e+`</span>`,`</button>`].join(`
`),u=(e,t)=>{let n=[...e.querySelectorAll(`.rio-option-tile`)].find(e=>e.dataset.label===t);n&&(n.tabIndex=0,n.focus({preventScroll:!0}))},d=(e,t)=>{let n=t,r=document.createElement(`div`),i=()=>{r.replaceChildren(s({kind:`single`,ariaLabel:`Options`,children:e.map(e=>o({label:e,kind:`single`,selected:n===e,onSelect:e=>{n=e,i(),u(r,e)}}))}))};return i(),r},f=(e,t)=>{let n=[...t],r=document.createElement(`div`),i=()=>{r.replaceChildren(s({kind:`multi`,cols:2,ariaLabel:`Goals`,children:e.map(e=>o({label:e,kind:`multi`,selected:n.includes(e),onSelect:e=>{n=n.includes(e)?n.filter(t=>t!==e):[...n,e],i(),u(r,e)}}))}))};return i(),r},p=[`Customer support`,`Booking appointments`,`Sending quotations`],m={render:()=>i(`dark`,d(p,``),{width:`md`}),parameters:{docs:{source:{code:l(`Customer support`,`single`,!1)}}}},h={render:()=>i(`dark`,d(p,`Customer support`),{width:`md`}),parameters:{docs:{source:{code:l(`Customer support`,`single`,!0)}}}},g={name:`Multi-select`,render:()=>i(`dark`,f([`Assist with online checkout`,`Booking appointments`,`Customer support`,`Receive payment`],[`Booking appointments`]),{width:`md`}),parameters:{docs:{source:{code:l(`Booking appointments`,`multi`,!0)}}}},_={render:()=>n(i(`dark`,d(p,``),{width:`md`}),`.rio-option-tile:nth-child(2)`,`is-hover`),parameters:{docs:{source:{code:`.rio-option-tile:hover {
  background: var(--rio-surface-hover);
  border-color: var(--rio-border-hover);
}`}}}},v={render:()=>n(i(`dark`,o({label:`Customer support`,kind:`single`}),{width:`md`}),`.rio-option-tile`,`is-focus`),parameters:{docs:{source:{code:`/* Keyboard focus shows the focus ring. Arrow keys move between tiles inside an OptionGroup. */`}}}},y={render:()=>i(`dark`,o({label:`Not available yet`,kind:`single`,disabled:!0}),{width:`md`}),parameters:{docs:{source:{code:l(`Not available yet`,`single`,!1).replace(`role=`,`aria-disabled="true" role=`)}}}},b={name:`Wide, with a second line`,render:()=>{let e=`Telegram`,t=document.createElement(`div`),n=[{label:`Website Live Chat`,meta:`~2 min · Paste 1 script`},{label:`Telegram`,meta:`~5 min · Needs BotFather token`}],r=()=>{t.replaceChildren(s({kind:`single`,ariaLabel:`Channel`,children:n.map(n=>o({label:n.label,meta:n.meta,kind:`single`,wide:!0,selected:e===n.label,onSelect:n=>{e=n,r(),u(t,n)}}))}))};return r(),i(`dark`,t,{width:`md`})},parameters:{docs:{source:{code:`<button type="button" class="rio-option-tile is-wide" role="radio" aria-checked="false">
  <span class="rio-option-tile__mark"></span>
  <span class="rio-option-tile__text">
    <span class="rio-option-tile__label">Website Live Chat</span>
    <span class="rio-option-tile__meta">~2 min · Paste 1 script</span>
  </span>
</button>`}}}},x=[`Default`,`Selected`,`MultiSelect`,`Hover`,`Focus`,`Disabled`,`WideWithMeta`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => box('dark', singleGroup(OPTS, ''), { width: 'md' }),
  parameters: { docs: { source: { code: tileCode('Customer support', 'single', false) } } },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => box('dark', singleGroup(OPTS, 'Customer support'), { width: 'md' }),
  parameters: { docs: { source: { code: tileCode('Customer support', 'single', true) } } },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Multi-select',
  render: () => box('dark', multiGroup(['Assist with online checkout', 'Booking appointments', 'Customer support', 'Receive payment'], ['Booking appointments']), { width: 'md' }),
  parameters: { docs: { source: { code: tileCode('Booking appointments', 'multi', true) } } },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => state(box('dark', singleGroup(OPTS, ''), { width: 'md' }), '.rio-option-tile:nth-child(2)', 'is-hover'),
  parameters: { docs: { source: { code: ['.rio-option-tile:hover {', '  background: var(--rio-surface-hover);', '  border-color: var(--rio-border-hover);', '}'].join('\\n') } } },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => state(box('dark', OptionTile({ label: 'Customer support', kind: 'single' }), { width: 'md' }), '.rio-option-tile', 'is-focus'),
  parameters: { docs: { source: { code: '/* Keyboard focus shows the focus ring. Arrow keys move between tiles inside an OptionGroup. */' } } },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => box('dark', OptionTile({ label: 'Not available yet', kind: 'single', disabled: true }), { width: 'md' }),
  parameters: { docs: { source: { code: tileCode('Not available yet', 'single', false).replace('role=', 'aria-disabled="true" role=') } } },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source}}}})))()}export{g as a,c,_ as i,a as l,y as n,h as o,v as r,b as s,m as t,S as u};