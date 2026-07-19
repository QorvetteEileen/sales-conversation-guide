/* =========================================================================
   COMPONENTS.JS
   Small, reusable HTML-building functions. Every section in sections.js is
   assembled from these instead of hand-writing repeated markup, so a change
   to a card, badge, or table's structure only needs to happen once.
   ========================================================================= */

const Components = {

  icon(name, cls) {
    return `<i data-lucide="${name}" class="${cls || 'w-4 h-4'}"></i>`;
  },

  // A pill like "STEP 2" used at the top of each numbered section.
  stepBadge(icon, label, colorClasses) {
    return `<span class="step-badge ${colorClasses}">${Components.icon(icon, 'w-4 h-4')} ${label}</span>`;
  },

  // Section heading row: badge + title.
  sectionHeading(icon, badgeLabel, badgeClasses, title) {
    return `
      <div class="flex items-center gap-3 mb-6">
        ${Components.stepBadge(icon, badgeLabel, badgeClasses)}
        <h2 class="font-display text-2xl md:text-3xl font-bold text-navy">${title}</h2>
      </div>`;
  },

  // Heading row without a numbered badge, just an icon (used for Reminders, CARE).
  plainHeading(icon, title, iconColor) {
    return `
      <div class="flex items-center gap-3 mb-6">
        ${Components.icon(icon, `w-5 h-5 ${iconColor || 'text-teal'}`)}
        <h2 class="font-display text-2xl md:text-3xl font-bold text-navy">${title}</h2>
      </div>`;
  },

  // Generic white card wrapper, used throughout.
  card(innerHtml, extraClasses) {
    return `<div class="bg-white rounded-card p-6 card-hover ${extraClasses || ''}" style="box-shadow: var(--shadow-card)">${innerHtml}</div>`;
  },

  // Card with a colored top border, used for the SPIN grid.
  accentCard({ emoji, title, accent, promptClass, prompt, bullets, bulletColor }) {
    const items = bullets.map(b => `
      <li class="flex items-center gap-2">
        ${Components.icon('chevron-right', `w-3 h-3 ${bulletColor}`)} ${b}
      </li>`).join('');
    return `
      <div class="bg-white rounded-card p-5 card-hover border-t-4 ${accent}" style="box-shadow: var(--shadow-card)">
        <div class="flex items-center gap-2 mb-3">
          <span class="text-lg">${emoji}</span>
          <h3 class="font-display font-semibold text-navy">${title}</h3>
        </div>
        <p class="text-sm ${promptClass} font-medium mb-3">${prompt}</p>
        <ul class="text-sm space-y-1.5 text-slate">${items}</ul>
      </div>`;
  },

  // Two-column key/value table (e.g. Rapport Builders, Common Objections).
  keyValueTable(headers, rows) {
    const head = headers.map(h => `<th class="text-left py-2 pr-4 font-semibold text-navy">${h}</th>`).join('');
    const body = rows.map((r, i) => `
      <tr class="${i < rows.length - 1 ? 'border-b border-gray-100' : ''}">
        <td class="py-2.5 pr-4 font-medium">${r[0]}</td>
        <td class="py-2.5 italic text-slate-light">${r[1]}</td>
      </tr>`).join('');
    return `
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead><tr class="border-b border-lavender">${head}</tr></thead>
          <tbody class="text-slate">${body}</tbody>
        </table>
      </div>`;
  },

  // Full data comparison table (Recommend Best Fit section).
  dataTable(headers, rows) {
    const head = headers.map(h => `<th class="text-left px-5 py-3 font-semibold">${h}</th>`).join('');
    const body = rows.map(r => `
      <tr class="border-b border-gray-100 hover:bg-lavender/50 transition-colors">
        <td class="px-5 py-3.5 font-medium text-navy">${r[0]}</td>
        <td class="px-5 py-3.5">${r[1]}</td>
        <td class="px-5 py-3.5">${r[2]}</td>
        <td class="px-5 py-3.5"><span class="px-2 py-0.5 bg-success/10 text-success-dark rounded-full text-xs font-semibold">${r[3]}</span></td>
      </tr>`).join('');
    return `
      <div class="bg-white rounded-card overflow-hidden mb-6 card-hover" style="box-shadow: var(--shadow-card)">
        <div class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead><tr class="bg-navy text-white">${head}</tr></thead>
            <tbody>${body}</tbody>
          </table>
        </div>
      </div>`;
  },

  // Callout strip with a left accent border (tips, key reminders).
  callout(iconOrEmoji, text, { bg, border, textColor, isIcon }) {
    const symbol = isIcon ? Components.icon(iconOrEmoji, `w-5 h-5 ${border.replace('border-', 'text-')} flex-shrink-0 mt-0.5`) : `<span class="text-lg">${iconOrEmoji}</span>`;
    return `
      <div class="${bg} border-l-4 ${border} rounded-r-card p-4 flex items-start gap-3">
        ${symbol}
        <p class="text-sm font-medium ${textColor}">${text}</p>
      </div>`;
  },

  // Small labeled-letter row, used for LAER method steps.
  letterRow(letter, color, title, desc) {
    return `
      <div class="flex items-start gap-3">
        <span class="w-8 h-8 rounded-lg ${color} flex items-center justify-center flex-shrink-0 font-bold text-sm">${letter}</span>
        <div><p class="font-semibold text-navy text-sm">${title}</p><p class="text-xs text-slate">${desc}</p></div>
      </div>`;
  },

  // Chip used in flow diagrams (Conversation Map, SPIN, C.A.R.E.).
  chip(label, classes) {
    return `<span class="px-3 py-1 ${classes} rounded-full font-semibold">${label}</span>`;
  },

  arrowDivider(hiddenOnMobile) {
    return Components.icon('arrow-right', `w-3 h-3 text-slate ${hiddenOnMobile ? 'hidden md:block' : ''}`);
  },
};
