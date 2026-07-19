/* =========================================================================
   SECTIONS.JS
   One function per page section. Each function reads from CONTENT and
   renders using Components, then returns an HTML string. app.js calls
   Sections.renderAll() once and injects the result into the page.
   ========================================================================= */

const Sections = {

  hero() {
    const m = CONTENT.meta;
    const stats = m.stats.map((s, i) => `
      ${i > 0 ? '<span class="text-gray-600">·</span>' : ''}
      ${Components.icon(s.icon, 'w-4 h-4 text-teal')}
      <span>${s.label}</span>`).join('');
    return `
      <section id="section-hero" class="hero-section relative overflow-hidden" style="background: linear-gradient(135deg, #0F2B4F 0%, #1A3D6B 60%, #091D36 100%);">
        <div class="hero-pattern absolute inset-0"></div>
        <div class="relative z-10 max-w-4xl mx-auto px-5 py-16 md:py-20 text-center">
          <div class="section-animate">
            <span class="inline-block px-4 py-1.5 bg-teal/15 border border-teal/30 text-teal-light rounded-full text-xs font-semibold tracking-wider uppercase mb-6">${m.eyebrow}</span>
            <h1 class="font-display text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-5 leading-tight">${m.heading}</h1>
            <p class="text-lg md:text-xl text-gray-300 font-light max-w-2xl mx-auto mb-8">${m.subheading}</p>
            <div class="flex items-center justify-center gap-3 text-sm text-gray-400">${stats}</div>
            <p class="mt-5 text-xs md:text-sm text-gray-400 tracking-wide">Prototype developed by <span class="font-semibold text-gray-300">${m.author}</span></p>
          </div>
        </div>
        <div class="h-1 bg-gradient-to-r from-teal via-teal-light to-teal"></div>
      </section>`;
  },

  map() {
    const pills = CONTENT.flowSteps.map((s, i) => `
      <div class="flex-shrink-0 px-3 py-2 rounded-full text-xs md:text-sm font-semibold text-white ${s.bg} shadow-sm text-center">${s.label}</div>
      ${i < CONTENT.flowSteps.length - 1 ? '<div class="flow-arrow"></div>' : ''}`).join('');
    const chips = CONTENT.careChips.map((c, i) => `
      ${i > 0 ? Components.arrowDivider(true) : ''}
      ${Components.chip(c.label, c.classes)}`).join('');
    return `
      <section id="section-map" class="section-animate">
        <div class="text-center mb-10">
          <div class="flex items-center justify-center gap-2 mb-3">
            ${Components.icon('map', 'w-5 h-5 text-teal')}
            <span class="text-sm font-semibold text-teal uppercase tracking-wider">Overview</span>
          </div>
          <h2 class="font-display text-2xl md:text-3xl font-bold text-navy">Conversation Map</h2>
        </div>
        <div class="flow-step-container flex items-center justify-center gap-1 md:gap-0 flex-wrap md:flex-nowrap mb-8 px-2">${pills}</div>
        <div class="bg-lavender border border-lavender-dark rounded-card p-5 md:p-6 text-center max-w-2xl mx-auto">
          <p class="text-sm font-semibold text-navy mb-1">This guide follows the <span class="text-teal">C.A.R.E.</span> model</p>
          <div class="flex items-center justify-center gap-2 md:gap-3 flex-wrap text-sm">${chips}</div>
        </div>
      </section>`;
  },

  rapport() {
    const c = CONTENT.rapport;
    const framework = c.openingFramework.map(f => `
      <li class="flex items-start gap-3 text-sm">
        <span class="w-6 h-6 rounded-full bg-teal/10 flex items-center justify-center flex-shrink-0 mt-0.5">${Components.icon(f.icon, 'w-3 h-3 text-teal')}</span>
        <span>${f.text}</span>
      </li>`).join('');
    return `
      <section id="section-rapport" class="section-animate">
        ${Components.sectionHeading('handshake', 'Step 1', 'bg-teal/10 text-teal-dark', 'Welcome &amp; Build Rapport')}
        <div class="grid md:grid-cols-2 gap-6 mb-6">
          ${Components.card(`
            <h3 class="font-display text-lg font-semibold text-navy mb-4 flex items-center gap-2">${Components.icon('layout-template', 'w-5 h-5 text-teal')} Opening Framework</h3>
            <ul class="space-y-3">${framework}</ul>`)}
          ${Components.card(`
            <h3 class="font-display text-lg font-semibold text-navy mb-4 flex items-center gap-2">${Components.icon('heart-handshake', 'w-5 h-5 text-teal')} Rapport Builders</h3>
            ${Components.keyValueTable(['Technique', 'Example Phrase'], c.rapportBuilders.map(r => [r.technique, r.example]))}`)}
        </div>
        ${Components.callout('zap', c.tip, { bg: 'bg-gold-pale', border: 'border-gold', textColor: 'font-medium text-gold-dark', isIcon: true })}
      </section>`;
  },

  discover() {
    const d = CONTENT.discover;
    const cards = d.spinCards.map(Components.accentCard).join('');
    const chips = d.spinChips.map((c, i) => `
      ${i === 0 ? '<span class="text-gray-300 font-medium">Use SPIN Questioning:</span>' : Components.icon('arrow-right', 'w-3 h-3 text-gray-500 hidden md:block')}
      ${Components.chip(c.label, c.classes)}`).join('');
    return `
      <section id="section-discover" class="section-animate">
        ${Components.sectionHeading('search', 'Step 2', 'bg-teal/10 text-teal-dark', 'Discover Needs')}
        <div class="grid sm:grid-cols-2 gap-5 mb-6">${cards}</div>
        <div class="bg-navy rounded-card p-4 flex items-center justify-center gap-2 md:gap-4 flex-wrap text-sm">${chips}</div>
        <div class="bg-lavender rounded-card p-5 flex items-start gap-3 max-w-2xl mx-auto mt-6">
          ${Components.icon('message-square-quote', 'w-5 h-5 text-navy flex-shrink-0 mt-0.5')}
          <p class="text-sm text-navy font-medium">Ask: <em class="text-teal-dark">"${d.askLine}"</em></p>
        </div>
      </section>`;
  },

  priorities() {
    const q = CONTENT.priorities.quadrants;
    const cell = (item) => `
      <div class="${item.bg} border-2 ${item.border} rounded-xl p-4 flex flex-col items-center justify-center text-center">
        <span class="text-2xl mb-1">${item.emoji}</span>
        <span class="font-bold ${item.text} text-sm">${item.label}</span>
        <span class="text-xs ${item.subText} mt-1">${item.sub}</span>
      </div>`;
    return `
      <section id="section-priorities" class="section-animate">
        ${Components.sectionHeading('list-checks', 'Step 3', 'bg-navy/10 text-navy', 'Identify Priorities')}
        <div class="bg-white rounded-card p-6 md:p-8 mb-6 card-hover" style="box-shadow: var(--shadow-card)">
          <h3 class="font-display text-lg font-semibold text-navy text-center mb-6">Priority Matrix</h3>
          <div class="max-w-xl mx-auto">
            <div class="grid grid-cols-[auto_1fr_1fr] grid-rows-[1fr_1fr_auto] gap-2 md:gap-3" style="min-height: 280px;">
              <div class="row-span-2 flex items-center justify-center">
                <span class="text-xs font-semibold text-slate -rotate-90 whitespace-nowrap tracking-wider uppercase">Importance →</span>
              </div>
              ${cell(q[0])}
              ${cell(q[1])}
              ${cell(q[2])}
              ${cell(q[3])}
              <div class="col-start-2 col-span-2 text-center">
                <span class="text-xs font-semibold text-slate tracking-wider uppercase">Urgency →</span>
              </div>
            </div>
          </div>
        </div>
      </section>`;
  },

  recommend() {
    const r = CONTENT.recommend;
    const formula = r.formula.map(f => f.op
      ? `<span class="text-xl text-slate font-light">${f.op}</span>`
      : `<span class="px-4 py-2 ${f.classes} rounded-lg border">${f.label}</span>`).join('');
    return `
      <section id="section-recommend" class="section-animate">
        ${Components.sectionHeading('target', 'Step 4', 'bg-navy/10 text-navy', 'Recommend Best Fit')}
        <div class="bg-white rounded-card p-6 mb-6 card-hover" style="box-shadow: var(--shadow-card)">
          <h3 class="font-display text-base font-semibold text-navy text-center mb-5">Recommendation Formula</h3>
          <div class="flex items-center justify-center gap-2 md:gap-3 flex-wrap text-sm">${formula}</div>
        </div>
        ${Components.dataTable(r.comparisonTable.headers, r.comparisonTable.rows)}
        ${Components.callout('💡', r.tip, { bg: 'bg-gold-pale', border: 'border-gold', textColor: 'font-medium text-gold-dark' })}
      </section>`;
  },

  objections() {
    const o = CONTENT.objections;
    const laer = o.laer.map(l => Components.letterRow(l.letter, l.color, l.title, l.desc)).join('');
    const common = o.common.map(c => `
      <div class="p-3 bg-lavender/60 rounded-lg">
        <p class="text-xs text-slate mb-1 font-semibold">${c.objection}</p>
        <p class="text-sm text-navy italic">${c.response}</p>
      </div>`).join('');
    return `
      <section id="section-objections" class="section-animate">
        ${Components.sectionHeading('message-circle', 'Step 5', 'bg-gold/15 text-gold-dark', 'Address Questions')}
        <div class="grid md:grid-cols-2 gap-6">
          ${Components.card(`<h3 class="font-display text-lg font-semibold text-navy mb-5 flex items-center gap-2">${Components.icon('layers', 'w-5 h-5 text-gold')} The LAER Method</h3><div class="space-y-4">${laer}</div>`)}
          ${Components.card(`<h3 class="font-display text-lg font-semibold text-navy mb-5 flex items-center gap-2">${Components.icon('shield-question', 'w-5 h-5 text-gold')} Common Objection Responses</h3><div class="space-y-4">${common}</div>`)}
        </div>
      </section>`;
  },

  understanding() {
    const cards = CONTENT.understanding.map(u => {
      const qs = u.questions.map(q => `<li class="flex items-start gap-2">${Components.icon('message-square', `w-3 h-3 ${u.iconColor} flex-shrink-0 mt-0.5`)}${q}</li>`).join('');
      return `
        <div class="bg-white rounded-card p-5 card-hover" style="box-shadow: var(--shadow-card)">
          <div class="flex items-center gap-2 mb-3"><span class="text-lg">${u.emoji}</span><h3 class="font-display font-semibold text-navy text-sm">${u.title}</h3></div>
          <p class="text-xs ${u.promptClass} font-medium mb-3">${u.prompt}</p>
          <ul class="text-xs space-y-2 text-slate">${qs}</ul>
        </div>`;
    }).join('');
    return `
      <section id="section-understanding" class="section-animate">
        ${Components.sectionHeading('check-circle', 'Step 6', 'bg-gold/15 text-gold-dark', 'Check for Understanding')}
        <div class="grid sm:grid-cols-3 gap-5">${cards}</div>
      </section>`;
  },

  nextSteps() {
    const n = CONTENT.nextSteps;
    const lanes = n.lanes.map(l => {
      const items = l.items.map(i => `<div class="flex items-center gap-2 text-sm text-slate">${Components.icon('check', `w-4 h-4 ${l.iconColor}`)}${i}</div>`).join('');
      return `
        <div class="bg-white rounded-card p-5 card-hover relative" style="box-shadow: var(--shadow-card)">
          <div class="timeline-lane">
            <div class="timeline-dot ${l.dot}"></div>
            <div class="flex items-center gap-3 mb-3"><span class="px-3 py-1 ${l.labelClasses} rounded-full text-xs font-bold">${l.label}</span></div>
            <div class="grid sm:grid-cols-3 gap-3">${items}</div>
          </div>
        </div>`;
    }).join('');
    return `
      <section id="section-nextsteps" class="section-animate">
        ${Components.sectionHeading('arrow-right-circle', 'Step 7', 'bg-success/10 text-success-dark', 'Next Steps')}
        <div class="space-y-5 mb-6">${lanes}</div>
        <div class="bg-navy rounded-card p-5 text-center">
          <p class="text-sm text-gray-300 mb-1">Always end with:</p>
          <p class="text-lg font-display font-bold text-white">${n.closer}</p>
        </div>
      </section>`;
  },

  reminders() {
    const cards = CONTENT.reminders.map(r => `
      <div class="${r.classes} border rounded-card p-4 card-hover flex items-start gap-3">
        <span class="text-lg flex-shrink-0">${r.emoji}</span>
        <p class="text-sm font-medium text-navy">${r.text}</p>
      </div>`).join('');
    return `
      <section id="section-reminders" class="section-animate">
        ${Components.plainHeading('zap', 'Quick Reminders', 'text-gold')}
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">${cards}</div>
      </section>`;
  },

  care() {
    const c = CONTENT.care;
    const cols = c.columns.map(col => `
      <div class="bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/10">
        <span class="inline-block w-10 h-10 rounded-xl ${col.badgeClass} flex items-center justify-center font-bold text-lg mb-3">${col.letter}</span>
        <h4 class="font-display font-bold text-white text-sm mb-2">${col.title}</h4>
        <ul class="text-xs text-gray-300 space-y-1.5">${col.items.map(i => `<li>${i}</li>`).join('')}</ul>
      </div>`).join('');
    return `
      <section id="section-care" class="section-animate">
        ${Components.plainHeading('brain', 'Memory Anchor', 'text-teal')}
        <div class="rounded-card overflow-hidden" style="background: linear-gradient(135deg, #0F2B4F 0%, #1A3D6B 100%); box-shadow: var(--shadow-card)">
          <div class="p-6 md:p-8">
            <h3 class="font-display text-xl md:text-2xl font-bold text-white text-center mb-2">The C.A.R.E. Framework</h3>
            <p class="text-center text-teal-light text-sm mb-8">Your Memory Anchor</p>
            <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">${cols}</div>
            <p class="text-center text-teal-light font-medium text-sm mt-6">${c.closer.replace('CARE', '<span class="font-bold text-white">CARE</span>')}</p>
          </div>
        </div>
      </section>`;
  },

  metaphor() {
    return `
      <section id="section-metaphor" class="section-animate">
        <div class="rounded-card overflow-hidden relative" style="background: linear-gradient(145deg, #091D36 0%, #0F2B4F 100%); box-shadow: var(--shadow-card)">
          <svg class="absolute inset-0 w-full h-full opacity-[0.06]" viewBox="0 0 800 300" preserveAspectRatio="none">
            <path d="M0,150 Q200,50 400,150 T800,150" fill="none" stroke="#00B4B4" stroke-width="3" stroke-dasharray="12 8"/>
            <path d="M0,180 Q200,80 400,180 T800,180" fill="none" stroke="#00B4B4" stroke-width="2" stroke-dasharray="8 6"/>
            <circle cx="100" cy="120" r="4" fill="#00B4B4" opacity="0.5"/>
            <circle cx="400" cy="150" r="6" fill="#00B4B4" opacity="0.4"/>
            <circle cx="700" cy="130" r="5" fill="#00B4B4" opacity="0.5"/>
          </svg>
          <div class="relative z-10 px-6 py-12 md:py-16 md:px-12 text-center max-w-3xl mx-auto">
            ${Components.icon('route', 'w-8 h-8 text-teal mx-auto mb-5 opacity-70')}
            <blockquote class="font-display text-xl md:text-2xl text-white font-medium leading-relaxed mb-4">"${CONTENT.metaphor.quote}"</blockquote>
            <div class="w-12 h-0.5 bg-teal/40 mx-auto"></div>
          </div>
        </div>
      </section>`;
  },

  footer() {
    const m = CONTENT.meta;
    return `
      <footer id="footer-q1r2" class="bg-navy-dark py-8 px-5 mt-16">
        <div class="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div>
            <p class="text-sm text-gray-400">${m.footerLine1} <span class="text-gray-600 mx-1">|</span> ${m.footerLine2} <span class="text-gray-600 mx-1">|</span> ${m.footerYear}</p>
          </div>
          <p class="text-xs text-gray-500">${m.footerCredit}</p>
        </div>
      </footer>`;
  },

  // Sections that live inside the constrained max-w-5xl wrapper, in order.
  bodySections() {
    return [
      Sections.map(),
      Sections.rapport(),
      Sections.discover(),
      Sections.priorities(),
      Sections.recommend(),
      Sections.objections(),
      Sections.understanding(),
      Sections.nextSteps(),
      Sections.reminders(),
      Sections.care(),
      Sections.metaphor(),
    ].join('\n');
  },
};
