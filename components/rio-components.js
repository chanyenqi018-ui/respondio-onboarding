/* respond.io onboarding · the 5 reusable components (JS)
   Plain JavaScript, no framework. Each function returns a DOM node.
   Load after components/rio-components.css. Docs: docs/components.md. Stories: stories/.
   QuestionShell · StepProgress · OptionTile (+OptionGroup) · TextField · ActionBar */
(function(){
"use strict";
const h=(tag,attrs={},...kids)=>{const e=document.createElement(tag);
  for(const[k,v]of Object.entries(attrs||{})){ if(v===false||v==null)continue;
    if(k==='class')e.className=v; else if(k.startsWith('on'))e.addEventListener(k.slice(2),v); else e.setAttribute(k,v===true?'':v);}
  kids.flat().forEach(c=>{ if(c==null||c===false)return; e.append(c.nodeType?c:document.createTextNode(c));});
  return e;};

/* 1. QuestionShell: eyebrow + title + helper + body, centred, max 560px */
function QuestionShell({eyebrow,title,helper,optional,children,note}){
  return h('section',{class:'rio-question-shell','aria-labelledby':'q-title'},
    h('div',{class:'rio-question-shell__eyebrow'},eyebrow),
    h('h1',{class:'rio-question-shell__title',id:'q-title'},title, optional?h('span',{class:'rio-question-shell__badge'},'Optional'):null),
    h('p',{class:'rio-question-shell__helper'},helper),
    h('div',{class:'rio-question-shell__body'},children),
    note?h('p',{class:'rio-question-shell__note'},note):null);
}

/* 2. StepProgress: dots (active = blue pill) + "Step X of N" label */
function StepProgress({current,total,label}){
  const dots=h('div',{class:'rio-step-progress__dots','aria-hidden':'true'});
  for(let i=1;i<=total;i++)dots.append(h('span',{class:'rio-step-progress__dot'+(i===current?' is-active':i<current?' is-done':'')}));
  return h('div',{class:'rio-step-progress',role:'group','aria-label':'Progress'},dots,
    h('span',{class:'rio-step-progress__label'},label||('Step '+current+' of '+total)));
}

/* 3. OptionTile: single or multi select. States: default, hover, selected, disabled, focus. Keyboard: arrows move, Space/Enter select */
function OptionTile({label,meta,kind='single',selected=false,disabled=false,wide=false,compact=false,onSelect}){
  return h('button',{type:'button',class:'rio-option-tile'+(wide?' is-wide':'')+(compact?' is-compact':''),role:kind==='multi'?'checkbox':'radio',
    'aria-checked':String(selected),'aria-disabled':disabled?'true':null,'data-kind':kind,tabindex:'-1','data-label':label,
    onclick:()=>{if(!disabled)onSelect&&onSelect(label)}},
    h('span',{class:'rio-option-tile__mark','aria-hidden':'true'}),
    h('span',{class:'rio-option-tile__text'},h('span',{class:'rio-option-tile__label'},label),meta?h('span',{class:'rio-option-tile__meta'},meta):null));
}
/* group wrapper: roving tabindex + arrow keys (still part of OptionTile) */
function OptionGroup({kind,cols,scroll,compact,ariaLabel,children}){
  const g=h('div',{class:'rio-option-grid'+(cols===2?' cols-2':cols===3?' cols-3':'')+(scroll?' scroll':'')+(compact?' is-compact':''),role:kind==='multi'?'group':'radiogroup','aria-label':ariaLabel},children);
  const tiles=()=>[...g.querySelectorAll('.rio-option-tile:not([aria-disabled="true"])')];
  const sync=()=>{const t=tiles(); const sel=t.find(x=>x.getAttribute('aria-checked')==='true')||t[0]; t.forEach(x=>x.tabIndex=(x===sel?0:-1));};
  g.addEventListener('keydown',e=>{const t=tiles(),i=t.indexOf(document.activeElement); if(i<0)return;
    const step={ArrowDown:cols||1,ArrowRight:1,ArrowUp:-(cols||1),ArrowLeft:-1}[e.key];
    if(step){e.preventDefault();const n=t[Math.max(0,Math.min(t.length-1,i+step))];n.focus();}
    else if(e.key===' '||e.key==='Enter'){e.preventDefault();document.activeElement.click();}});
  queueMicrotask(sync); g.__sync=sync; return g;
}

/* 4. TextField: states default / focus / filled / error. Optional search mode. */
function TextField({id,label,placeholder,value='',required=false,search=false,error='',help='',disabled=false,onInput,onEnter,autofocus}){
  const input=h('input',{class:'rio-text-field__input',id,type:'text',placeholder,value,autocomplete:'off','aria-required':required?'true':null,
    'aria-describedby':id+'-msg',spellcheck:'false',disabled:disabled});
  const msg=h('div',{class:'rio-text-field__msg',id:id+'-msg'},help);
  const root=h('div',{class:'rio-text-field'+(search?' rio-text-field--search':'')},
    label?h('label',{class:'rio-text-field__label',for:id},label):null,
    h('div',{class:'rio-text-field__control'},
      search?h('svg',{class:'rio-text-field__icon',viewBox:'0 0 16 16',fill:'none',stroke:'currentColor','stroke-width':'1.6','stroke-linecap':'round'},
        h('circle',{cx:'7',cy:'7',r:'4.5'}),h('path',{d:'M10.5 10.5L14 14'})):null,input),msg);
  const refresh=()=>root.classList.toggle('is-filled',input.value.trim().length>0);
  root.setError=m=>{root.classList.toggle('is-error',!!m);input.setAttribute('aria-invalid',m?'true':'false');msg.textContent=m||help;};
  input.addEventListener('input',()=>{refresh();root.setError('');onInput&&onInput(input.value)});
  input.addEventListener('keydown',e=>{if(e.key==='Enter')onEnter&&onEnter(input.value)});
  // No error on blur: the required-field error shows only on a Next attempt (goNext).
  refresh();
  root.input=input; if(autofocus)setTimeout(()=>input.focus(),60);
  return root;
}

/* 5. ActionBar: Left Back | Middle StepProgress | Right primary (Next / Skip / Get started) */
function ActionBar({back,progress,right}){
  const btn=(a,cls)=>h('button',{type:'button',class:'rio-btn '+cls,'aria-disabled':a.disabled?'true':null,'aria-busy':a.loading?'true':null,onclick:a.onClick},a.label);
  return h('footer',{class:'rio-action-bar'},
    h('div',{class:'rio-action-bar__left'},back?btn(back,'rio-btn--ghost'):null),
    progress?StepProgress(progress):h('span'),
    h('div',{class:'rio-action-bar__right'},right.map(r=>btn(r,r.variant==='primary'?'rio-btn--primary':r.variant==='secondary'?'rio-btn--secondary':'rio-btn--ghost'))));
}

/* Expose for screens and Storybook */
window.RIO={h,QuestionShell,StepProgress,OptionTile,OptionGroup,TextField,ActionBar};
})();
