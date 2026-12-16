import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";var n=t({Step1:()=>c,Step2:()=>l,Step3:()=>u,__namedExportsOrder:()=>d,default:()=>i});function r(e){let t=document.createElement(`div`);return t.className=`sb-panel`,t.innerHTML=a,t.querySelectorAll(`.mk-slide`).forEach(t=>{let n=+t.dataset.slide===e;t.classList.toggle(`is-active`,n),t.setAttribute(`aria-hidden`,String(!n))}),t.querySelectorAll(`.mk-text`).forEach(t=>t.classList.toggle(`is-active`,+t.dataset.text===e)),t.querySelectorAll(`.mk-dots i`).forEach((t,n)=>t.classList.toggle(`on`,n+1===e)),window.matchMedia(`(prefers-reduced-motion: reduce)`).matches||(t.addEventListener(`mousemove`,e=>{let n=t.getBoundingClientRect(),r=(e.clientX-n.left)/n.width-.5,i=(e.clientY-n.top)/n.height-.5;t.querySelectorAll(`.mk-slide.is-active .mk-scene`).forEach(e=>{e.style.transform=`rotateY(`+(r*7).toFixed(2)+`deg) rotateX(`+(-i*5).toFixed(2)+`deg)`})}),t.addEventListener(`mouseleave`,()=>t.querySelectorAll(`.mk-scene`).forEach(e=>{e.style.transform=``}))),t}var i,a,o,s,c,l,u,d;function f(){return(f=e((()=>{i={tags:[`!dev`],title:`Storytelling design/Story panel`,parameters:{docs:{description:{component:`The marketing panel on the right of the Storytelling design. Each step shows a person with pop-up cards. Move the mouse over it and the scene tilts toward the pointer. Move the mouse over the panel to see it.`}}}},a=`  <aside class="right" aria-label="What respond.io helps you do">
    <div class="orb p"></div><div class="orb b1"></div><div class="orb b2"></div>
    <div class="mk" id="mk">
      <div class="mk-stage" id="mkStage">

        <!-- Step 1: channels -->
        <div class="mk-slide is-active" data-slide="1" aria-hidden="false">
          <div class="mk-scene">
            <div class="mk-floor"></div>
            <div class="mk-photo"><img src="../screens/design2-alternative/design2v3-assets/person-1.jpg" alt="Illustration: a business owner holding a phone"></div>
            <div class="mk-card c-wa"><span class="ic" style="background:#25D366"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3zm0 16.4c-1.4 0-2.7-.4-3.8-1l-.3-.2-2.6.7.7-2.5-.2-.3A7.4 7.4 0 1 1 12 19.4zm4.1-5.5c-.2-.1-1.3-.7-1.5-.7-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6 6 0 0 1-3-2.6c-.2-.4.2-.4.6-1.2.1-.1 0-.3 0-.4l-.7-1.6c-.2-.4-.4-.4-.5-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.1s.9 2.4 1 2.6c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.2.7 3 .6.5-.1 1.3-.5 1.5-1.1.2-.5.2-1 .1-1.1z"/></svg></span><span class="tx"><span class="hd">WhatsApp</span><span class="bd">Hi! Is this still available?</span></span></div>
            <div class="mk-card c-ig"><span class="ic" style="background:linear-gradient(135deg,#F58529,#DD2A7B,#8134AF)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none"/></svg></span><span class="tx"><span class="hd">Instagram</span><span class="bd">Can I book for Saturday?</span></span></div>
            <div class="mk-card c-ch"><span class="ch-icons"><span style="background:#25D366"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3zm0 16.4c-1.4 0-2.7-.4-3.8-1l-.3-.2-2.6.7.7-2.5-.2-.3A7.4 7.4 0 1 1 12 19.4zm4.1-5.5c-.2-.1-1.3-.7-1.5-.7-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6 6 0 0 1-3-2.6c-.2-.4.2-.4.6-1.2.1-.1 0-.3 0-.4l-.7-1.6c-.2-.4-.4-.4-.5-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.1s.9 2.4 1 2.6c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.2.7 3 .6.5-.1 1.3-.5 1.5-1.1.2-.5.2-1 .1-1.1z"/></svg></span><span style="background:linear-gradient(135deg,#F58529,#DD2A7B,#8134AF)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none"/></svg></span><span style="background:#0084FF"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3a9 9 0 0 0-7.6 13.8L3 21l4.3-1.3A9 9 0 1 0 12 3zm1 12.1-2.3-2.4-4.4 2.4 4.8-5.1 2.3 2.4 4.3-2.4z"/></svg></span><span style="background:#111"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 3h2.6c.3 2 1.5 3.4 3.4 3.7v2.6a6 6 0 0 1-3.4-1.1v6.1a5.3 5.3 0 1 1-5.3-5.3h.5v2.7h-.5a2.6 2.6 0 1 0 2.6 2.6z"/></svg></span><span style="background:#1B70FF"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4V5z"/></svg></span></span></div>
          </div>
        </div>

        <!-- Step 2: team -->
        <div class="mk-slide" data-slide="2" aria-hidden="true">
          <div class="mk-scene">
            <div class="mk-floor"></div>
            <div class="mk-photo"><img src="../screens/design2-alternative/design2v3-assets/person-2.jpg" alt="Illustration: a support team lead holding a laptop"></div>
            <div class="mk-card c-as"><span class="av-one">A</span><span class="tx"><span class="hd">Team Inbox</span><span class="bd">Assigned to you</span></span></div>
            <div class="mk-card c-note dark"><span class="ic" style="background:#1B70FF"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M5 4h14v12H9l-4 4z"/></svg></span><span class="tx"><span class="hd">Internal comments</span><span class="bd">Can you check this order?</span></span></div>
            <div class="mk-card c-team"><span class="avs"><i style="background:#1B70FF">A</i><i style="background:#7C3AED">B</i><i style="background:#0E9F6E">C</i><i style="background:#E8590C">D</i></span><span class="tx"><span class="hd">Collaborators</span><span class="bd">Teammates join the chat</span></span></div>
          </div>
        </div>

        <!-- Step 3: AI Agents and Workflows -->
        <div class="mk-slide" data-slide="3" aria-hidden="true">
          <div class="mk-scene">
            <div class="mk-floor"></div>
            <div class="mk-photo"><img src="../screens/design2-alternative/design2v3-assets/person-3.jpg" alt="Illustration: a shop manager using a laptop"></div>
            <div class="mk-card c-ai"><span class="ic" style="background:#1B70FF"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/></svg></span><span class="tx"><span class="hd">AI Agent</span><span class="bd">AI Agent replied<span class="ai-tag">Answers, qualifies, books</span></span></span></div>
            <div class="mk-card c-wf dark"><span class="ic" style="background:#7C3AED"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="6" rx="1.5"/><rect x="14" y="15" width="7" height="6" rx="1.5"/><path d="M6.5 9v5a3 3 0 0 0 3 3H14"/></svg></span><span class="tx"><span class="hd">Workflows</span><span class="bd">Send a booking reminder</span></span></div>
            <div class="mk-card c-flow"><span class="flow"><span>New chat</span><b>→</b><span>AI Agent replies</span><b>→</b><span>Route to team</span></span></div>
          </div>
        </div>

      </div>
      <div class="mk-copy">
        <div class="mk-text is-active" data-text="1"><h2>Omnichannel Inbox: every chat in one place</h2><p>WhatsApp, Instagram, Messenger, TikTok, Telegram and more, together in one team inbox.</p></div>
        <div class="mk-text" data-text="2"><h2>Assign and collaborate as a team</h2><p>Each chat has one owner. Teammates join as collaborators and leave internal comments customers never see.</p></div>
        <div class="mk-text" data-text="3"><h2>Automate with AI Agents and Workflows</h2><p>AI Agents answer, qualify leads and book appointments. Workflows route chats and follow up.</p></div>
      </div>
      <div class="mk-dots" id="mkDots" aria-hidden="true"><i class="on"></i><i></i><i></i></div>
    </div>
  </aside>`,o=[`<div class="mk-slide is-active" data-slide="1" aria-hidden="false">
<div class="mk-scene">
<div class="mk-floor"></div>
<div class="mk-photo"><img src="design2v3-assets/person-1.jpg" alt="Illustration: a business owner holding a phone"></div>
<div class="mk-card c-wa"><span class="ic" style="background:#25D366"><svg>…</svg></span><span class="tx"><span class="hd">WhatsApp</span><span class="bd">Hi! Is this still available?</span></span></div>
<div class="mk-card c-ig"><span class="ic" style="background:linear-gradient(135deg,#F58529,#DD2A7B,#8134AF)"><svg>…</svg></span><span class="tx"><span class="hd">Instagram</span><span class="bd">Can I book for Saturday?</span></span></div>
<div class="mk-card c-ch"><span class="ch-icons"><span style="background:#25D366"><svg>…</svg></span><span style="background:linear-gradient(135deg,#F58529,#DD2A7B,#8134AF)"><svg>…</svg></span><span style="background:#0084FF"><svg>…</svg></span><span style="background:#111"><svg>…</svg></span><span style="background:#1B70FF"><svg>…</svg></span></span></div>
</div>
</div>`,`<div class="mk-slide" data-slide="2" aria-hidden="true">
<div class="mk-scene">
<div class="mk-floor"></div>
<div class="mk-photo"><img src="design2v3-assets/person-2.jpg" alt="Illustration: a support team lead holding a laptop"></div>
<div class="mk-card c-as"><span class="av-one">A</span><span class="tx"><span class="hd">Team Inbox</span><span class="bd">Assigned to you</span></span></div>
<div class="mk-card c-note dark"><span class="ic" style="background:#1B70FF"><svg>…</svg></span><span class="tx"><span class="hd">Internal comments</span><span class="bd">Can you check this order?</span></span></div>
<div class="mk-card c-team"><span class="avs"><i style="background:#1B70FF">A</i><i style="background:#7C3AED">B</i><i style="background:#0E9F6E">C</i><i style="background:#E8590C">D</i></span><span class="tx"><span class="hd">Collaborators</span><span class="bd">Teammates join the chat</span></span></div>
</div>
</div>`,`<div class="mk-slide" data-slide="3" aria-hidden="true">
<div class="mk-scene">
<div class="mk-floor"></div>
<div class="mk-photo"><img src="design2v3-assets/person-3.jpg" alt="Illustration: a shop manager using a laptop"></div>
<div class="mk-card c-ai"><span class="ic" style="background:#1B70FF"><svg>…</svg></span><span class="tx"><span class="hd">AI Agent</span><span class="bd">AI Agent replied<span class="ai-tag">Answers, qualifies, books</span></span></span></div>
<div class="mk-card c-wf dark"><span class="ic" style="background:#7C3AED"><svg>…</svg></span><span class="tx"><span class="hd">Workflows</span><span class="bd">Send a booking reminder</span></span></div>
<div class="mk-card c-flow"><span class="flow"><span>New chat</span><b>→</b><span>AI Agent replies</span><b>→</b><span>Route to team</span></span></div>
</div>
</div>`],s=e=>o[e-1],c={name:`Step 1 · Omnichannel Inbox`,render:()=>r(1),parameters:{docs:{source:{code:s(1)}}}},l={name:`Step 2 · Assign and collaborate`,render:()=>r(2),parameters:{docs:{source:{code:s(2)}}}},u={name:`Step 3 · AI Agents and Workflows`,render:()=>r(3),parameters:{docs:{source:{code:s(3)}}}},d=[`Step1`,`Step2`,`Step3`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{ name: 'Step 1 · Omnichannel Inbox', render: () => panel(1), parameters: { docs: { source: { code: code(1) } } } }`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ name: 'Step 2 · Assign and collaborate', render: () => panel(2), parameters: { docs: { source: { code: code(2) } } } }`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{ name: 'Step 3 · AI Agents and Workflows', render: () => panel(3), parameters: { docs: { source: { code: code(3) } } } }`,...u.parameters?.docs?.source}}}})))()}export{n as a,i,l as n,f as o,u as r,c as t};