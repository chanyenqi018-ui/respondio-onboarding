import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{r as n,t as r}from"./demo-D6dl9lHr.js";var i=t({Default:()=>c,LongTitle:()=>u,OptionalBadge:()=>l,__namedExportsOrder:()=>d,default:()=>s}),a,o,s,c,l,u,d;function f(){return(f=e((()=>{n(),{QuestionShell:a,TextField:o}=window.RIO,s={tags:[`!dev`],title:`Immersive design/QuestionShell`,parameters:{docs:{description:{component:`The centred frame for one question: eyebrow, title, a one-line "why we ask", then the answer. Use it on every Immersive design question screen.`}}}},c={render:()=>r(`dark`,a({eyebrow:`Question 1 of 9`,title:`What's your organization name?`,helper:`We use it to name your workspace. You can change it later.`,children:o({id:`d1-qs-org`,label:`Organization name`,placeholder:`e.g. Acme Support`}),note:`Your answers are safe. We use them to improve your experience. Read the Privacy Policy and Terms of Service.`})),parameters:{docs:{source:{code:`<section class="rio-question-shell">
  <div class="rio-question-shell__eyebrow">Question 1 of 9</div>
  <h1 class="rio-question-shell__title">What's your organization name?</h1>
  <p class="rio-question-shell__helper">We use it to name your workspace. You can change it later.</p>
  <div class="rio-question-shell__body">…answer…</div>
  <p class="rio-question-shell__note">Your answers are safe. We use them to improve your experience. Read the Privacy Policy and Terms of Service.</p>
</section>`}}}},l={name:`Optional badge`,render:()=>r(`dark`,a({eyebrow:`Question 2 of 9`,title:`What's your company website?`,optional:!0,helper:`Optional. Helps us tailor your workspace.`,children:o({id:`d1-qs-web`,label:`Company website`,placeholder:`https://example.com`})})),parameters:{docs:{source:{code:`<h1 class="rio-question-shell__title">
  What's your company website?
  <span class="rio-question-shell__badge">Optional</span>
</h1>`}}}},u={name:`Long title`,render:()=>r(`dark`,a({eyebrow:`Question 6 of 9`,title:`Why do you chat with customers, and which of these matter most right now?`,helper:`Long titles wrap onto a second line.`,children:o({id:`d1-qs-long`,placeholder:`Type here`})})),parameters:{docs:{source:{code:`<h1 class="rio-question-shell__title">Why do you chat with customers, and which of these matter most right now?</h1>`}}}},d=[`Default`,`OptionalBadge`,`LongTitle`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => box('dark', QuestionShell({
    eyebrow: 'Question 1 of 9', title: "What's your organization name?",
    helper: 'We use it to name your workspace. You can change it later.',
    children: TextField({ id: 'd1-qs-org', label: 'Organization name', placeholder: 'e.g. Acme Support' }),
    note: 'Your answers are safe. We use them to improve your experience. Read the Privacy Policy and Terms of Service.',
  })),
  parameters: { docs: { source: { code: [
'<section class="rio-question-shell">',
'  <div class="rio-question-shell__eyebrow">Question 1 of 9</div>',
'  <h1 class="rio-question-shell__title">What\\'s your organization name?</h1>',
'  <p class="rio-question-shell__helper">We use it to name your workspace. You can change it later.</p>',
'  <div class="rio-question-shell__body">…answer…</div>',
'  <p class="rio-question-shell__note">Your answers are safe. We use them to improve your experience. Read the Privacy Policy and Terms of Service.</p>',
'</section>'].join('\\n') } } },
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: 'Optional badge',
  render: () => box('dark', QuestionShell({
    eyebrow: 'Question 2 of 9', title: "What's your company website?", optional: true,
    helper: 'Optional. Helps us tailor your workspace.',
    children: TextField({ id: 'd1-qs-web', label: 'Company website', placeholder: 'https://example.com' }),
  })),
  parameters: { docs: { source: { code: [
'<h1 class="rio-question-shell__title">',
'  What\\'s your company website?',
'  <span class="rio-question-shell__badge">Optional</span>',
'</h1>'].join('\\n') } } },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'Long title',
  render: () => box('dark', QuestionShell({
    eyebrow: 'Question 6 of 9', title: 'Why do you chat with customers, and which of these matter most right now?',
    helper: 'Long titles wrap onto a second line.',
    children: TextField({ id: 'd1-qs-long', placeholder: 'Type here' }),
  })),
  parameters: { docs: { source: { code: '<h1 class="rio-question-shell__title">Why do you chat with customers, and which of these matter most right now?</h1>' } } },
}`,...u.parameters?.docs?.source}}}})))()}export{i as a,s as i,u as n,f as o,l as r,c as t};