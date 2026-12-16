import { light, field, chipGroup, bindChips, html } from './d2-helpers.js';

export default {
  tags: ['!dev'],
  title: 'Storytelling design/QuestionShell',
  parameters: { docs: { description: { component: 'Storytelling design has no QuestionShell component. Its screens use a plain heading block: a title and one short line under it, left-aligned, then grouped questions. The closest real piece is shown below.' } } },
};

export const StepHeading = {
  name: 'Screen heading (step 1)',
  render: () => light(html('<main class="q multi"><h1>Tell us about your organization</h1><p class="sub">We use this to set up your workspace. You can change it later in Settings.</p>' +
    '<div class="grp"><div class="two">' + field({ id: 'd2-qs-org', label: 'Organization name' }).replace('<label for="d2-qs-org">Organization name', '<label for="d2-qs-org">Organization name<span class="req" aria-hidden="true"> *</span>') +
    field({ id: 'd2-qs-web', label: 'Company website', placeholder: 'https://example.com', optional: true }) + '</div></div></main>'), { width: 'md' }),
  parameters: { docs: { source: { code: [
    '<main class="q multi">',
    '  <h1>Tell us about your organization</h1>',
    '  <p class="sub">We use this to set up your workspace. You can change it later in Settings.</p>',
    '  …grouped questions…',
    '</main>'].join('\n') } } },
};

export const QuestionGroup = {
  name: 'Question group',
  render: () => {
    const grp = html('<div class="grp"><div class="grp-h"><span class="grp-t">How many people work at your organization?</span></div></div>');
    grp.append(chipGroup(['1–10', '11–50', '51–250', '251–1,000'], { selected: ['11–50'] }));
    return light(bindChips(grp), { width: 'md' });
  },
  parameters: { docs: { source: { code: [
    '<div class="grp">',
    '  <div class="grp-h"><span class="grp-t">How many people work at your organization?</span></div>',
    '  <div class="chips" role="radiogroup">…pill chips…</div>',
    '</div>'].join('\n') } } },
};
