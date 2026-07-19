:root {
    --navy: #0F2B4F;
    --navy-light: #1A3D6B;
    --navy-dark: #091D36;
    --teal: #00B4B4;
    --teal-light: #33C9C9;
    --teal-dark: #008F8F;
    --warm: #F9F8F6;
    --warm-dark: #F0EDE8;
    --slate: #3D5066;
    --gold: #E8A020;
    --gold-pale: #FDF5E6;
    --lavender: #E8EEF8;
    --success: #22C55E;
    --shadow-card: 0 2px 16px rgba(15,43,79,0.07), 0 1px 4px rgba(15,43,79,0.04);
    --shadow-card-hover: 0 8px 32px rgba(15,43,79,0.12), 0 2px 8px rgba(15,43,79,0.06);
}

* { box-sizing: border-box; }

html { scroll-behavior: smooth; }

body {
    font-family: 'Inter', system-ui, sans-serif;
    background: var(--warm);
    color: var(--slate);
    line-height: 1.6;
    margin: 0;
    overflow-x: hidden;
}

h1, h2, h3, h4 {
    font-family: 'Playfair Display', Georgia, serif;
    color: var(--navy);
}

.section-animate {
    opacity: 0;
    transform: translateY(28px);
    transition: opacity 0.7s cubic-bezier(0.22,1,0.36,1), transform 0.7s cubic-bezier(0.22,1,0.36,1);
}
.section-animate.visible {
    opacity: 1;
    transform: translateY(0);
}

.card-hover {
    transition: box-shadow 0.3s ease, transform 0.3s ease;
}
.card-hover:hover {
    box-shadow: var(--shadow-card-hover);
    transform: translateY(-3px);
}

.nav-link {
    transition: all 0.25s ease;
    border-left: 3px solid transparent;
}
.nav-link.active {
    border-left-color: var(--teal);
    background: rgba(0,180,180,0.08);
    color: var(--navy);
    font-weight: 600;
}
.nav-link:hover {
    background: rgba(0,180,180,0.05);
    color: var(--navy);
}

.step-badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 4px 14px;
    border-radius: 100px;
    font-size: 0.8rem;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
}

.hero-pattern {
    background-image:
        linear-gradient(135deg, rgba(0,180,180,0.06) 25%, transparent 25%),
        linear-gradient(225deg, rgba(0,180,180,0.06) 25%, transparent 25%),
        linear-gradient(45deg, rgba(0,180,180,0.04) 25%, transparent 25%),
        linear-gradient(315deg, rgba(0,180,180,0.04) 25%, transparent 25%);
    background-size: 60px 60px;
    background-position: 0 0, 0 30px, 30px -30px, 30px 0;
}

.flow-arrow {
    width: 28px;
    height: 2px;
    background: var(--slate);
    position: relative;
    flex-shrink: 0;
}
.flow-arrow::after {
    content: '';
    position: absolute;
    right: -1px;
    top: -4px;
    border: solid var(--slate);
    border-width: 0 2px 2px 0;
    padding: 3px;
    transform: rotate(-45deg);
}

.priority-matrix {
    display: grid;
    grid-template-columns: 40px 1fr 1fr;
    grid-template-rows: 1fr 1fr 32px;
    gap: 8px;
    max-width: 560px;
    margin: 0 auto;
}

.timeline-lane {
    position: relative;
    padding-left: 28px;
}
.timeline-lane::before {
    content: '';
    position: absolute;
    left: 8px;
    top: 0;
    bottom: 0;
    width: 2px;
    background: var(--lavender);
}
.timeline-dot {
    width: 16px;
    height: 16px;
    border-radius: 50%;
    position: absolute;
    left: 1px;
    top: 4px;
}

@media print {
    .sidebar-wrap, .top-header, .mobile-menu-overlay, #mobile-menu-btn-x1a2, #scroll-top-btn-z9y8 { display: none !important; }
    .main-content { margin-left: 0 !important; padding: 0 !important; }
    body { background: #fff; }
    section { break-inside: avoid; page-break-inside: avoid; margin-bottom: 24px; }
    .section-animate { opacity: 1 !important; transform: none !important; }
    .hero-section { break-after: page; }
    .card-hover { box-shadow: none !important; }
}

@media (max-width: 767px) {
    .flow-step-container {
        flex-direction: column !important;
        align-items: stretch !important;
    }
    .flow-arrow {
        width: 2px;
        height: 20px;
        margin: 0 auto;
    }
    .flow-arrow::after {
        right: -4px;
        top: auto;
        bottom: -1px;
        transform: rotate(45deg);
    }
}

@media (min-width: 768px) and (max-width: 1500px) {
    .flow-step-container {
        flex-wrap: wrap !important;
        justify-content: center;
        row-gap: 12px;
    }
    .flow-step-container .flow-arrow {
        display: none !important;
    }
}

.sidebar-wrap::-webkit-scrollbar { width: 4px; }
.sidebar-wrap::-webkit-scrollbar-thumb { background: rgba(0,180,180,0.3); border-radius: 4px; }

.step-summary {
    margin: -8px 0 14px;
    color: var(--slate);
    font-size: 0.95rem;
    line-height: 1.55;
}

.step-details {
    border: 1px solid rgba(15, 43, 79, 0.12);
    border-radius: 12px;
    background: #fff;
    overflow: hidden;
    box-shadow: var(--shadow-card);
}

.step-details summary {
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 52px;
    padding: 14px 18px;
    color: var(--navy);
    font-size: 0.88rem;
    font-weight: 700;
    cursor: pointer;
    list-style: none;
}

.step-details summary::-webkit-details-marker { display: none; }
.step-details summary::after {
    content: '+';
    color: var(--teal-dark);
    font-size: 1.25rem;
    font-weight: 500;
}
.step-details[open] summary::after { content: '−'; }
.step-details[open] summary { border-bottom: 1px solid rgba(15, 43, 79, 0.1); }
.step-detail-body { padding: 20px; }

@media print {
    .step-details:not([open]) > .step-detail-body { display: block !important; }
    .step-details summary { display: none !important; }
    .step-details { border: 0; box-shadow: none; }
    .step-detail-body { padding: 0; }
}
