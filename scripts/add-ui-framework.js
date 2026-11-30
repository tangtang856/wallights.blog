const fs = require('fs');
const path = require('path');

const cssPath = path.resolve(__dirname, '../css/style.css');

const newCss = `
/* ==========================================================================
   NEW TECH MAGAZINE & DASHBOARD UI FRAMEWORK
   Eliminates repetitive layouts with editorial grids, podiums & dashboards
   ========================================================================== */

/* 1. Magazine Hero Split */
.hero-magazine {
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%);
  color: #ffffff;
  border-radius: var(--radius-lg);
  padding: 40px;
  margin-bottom: 36px;
  box-shadow: 0 20px 30px -10px rgba(15, 23, 42, 0.4);
  position: relative;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.hero-magazine::after {
  content: '';
  position: absolute;
  top: -50%;
  right: -20%;
  width: 500px;
  height: 500px;
  background: radial-gradient(circle, rgba(37, 99, 235, 0.25) 0%, transparent 70%);
  pointer-events: none;
}

.hero-magazine-grid {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 36px;
  align-items: center;
  position: relative;
  z-index: 1;
}

.hero-editorial-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(37, 99, 235, 0.3);
  border: 1px solid rgba(96, 165, 250, 0.4);
  color: #93c5fd;
  padding: 4px 14px;
  border-radius: var(--radius-full);
  font-size: 0.82rem;
  font-weight: 700;
  margin-bottom: 16px;
  letter-spacing: 0.5px;
}

.hero-magazine-title {
  font-size: 2.2rem;
  font-weight: 800;
  line-height: 1.25;
  color: #ffffff;
  margin-bottom: 16px;
  letter-spacing: -0.5px;
}

.hero-magazine-desc {
  font-size: 0.98rem;
  line-height: 1.7;
  color: #cbd5e1;
  margin-bottom: 24px;
}

.hero-stats-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 24px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: var(--radius-md);
  padding: 14px 18px;
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.hero-stat-item {
  text-align: center;
}

.hero-stat-val {
  font-size: 1.4rem;
  font-weight: 800;
  color: #38bdf8;
  display: block;
}

.hero-stat-label {
  font-size: 0.75rem;
  color: #94a3b8;
  text-transform: uppercase;
}

/* Hero Spotlight Card (Editor Choice) */
.hero-spotlight-card {
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: var(--radius-lg);
  padding: 24px;
  position: relative;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
}

.spotlight-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 14px;
}

.spotlight-crown {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: linear-gradient(135deg, #f59e0b, #d97706);
  color: #ffffff;
  padding: 3px 10px;
  border-radius: var(--radius-full);
  font-size: 0.75rem;
  font-weight: 800;
}

.spotlight-title {
  font-size: 1.35rem;
  font-weight: 800;
  color: #ffffff;
  margin-top: 6px;
}

.spotlight-title a {
  color: #ffffff;
  text-decoration: none;
}

.spotlight-title a:hover {
  color: #93c5fd;
}

.spotlight-price {
  font-size: 1.8rem;
  font-weight: 800;
  color: #34d399;
}

.spotlight-price span {
  font-size: 0.85rem;
  color: #a7f3d0;
  font-weight: normal;
}

.spotlight-perks {
  list-style: none;
  margin: 16px 0;
  padding: 0;
  font-size: 0.85rem;
  color: #e2e8f0;
}

.spotlight-perks li {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.spotlight-actions {
  display: flex;
  gap: 10px;
  margin-top: 18px;
}

.spotlight-btn-primary {
  flex: 1.2;
  background: linear-gradient(135deg, #2563eb, #1d4ed8);
  color: #ffffff;
  text-align: center;
  padding: 10px 14px;
  border-radius: var(--radius-md);
  font-weight: 700;
  font-size: 0.88rem;
  text-decoration: none;
  box-shadow: 0 4px 12px rgba(37, 99, 235, 0.4);
}

.spotlight-btn-sub {
  flex: 0.8;
  background: rgba(255, 255, 255, 0.12);
  color: #ffffff;
  text-align: center;
  padding: 10px 12px;
  border-radius: var(--radius-md);
  font-weight: 600;
  font-size: 0.88rem;
  text-decoration: none;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.spotlight-btn-primary:hover {
  background: linear-gradient(135deg, #1d4ed8, #1e40af);
}

.spotlight-btn-sub:hover {
  background: rgba(255, 255, 255, 0.2);
}

/* 2. Podium (Top 3 Showcase) */
.podium-container {
  margin-bottom: 36px;
}

.podium-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  align-items: stretch;
}

.podium-card {
  background: #ffffff;
  border-radius: var(--radius-lg);
  padding: 24px;
  border: 1px solid var(--border-subtle);
  position: relative;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  display: flex;
  flex-direction: column;
}

.podium-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
}

.podium-card.rank-1 {
  border: 2px solid #f59e0b;
  background: linear-gradient(180deg, #fffbeb 0%, #ffffff 35%);
  box-shadow: 0 10px 25px -5px rgba(245, 158, 11, 0.2);
}

.podium-card.rank-2 {
  border: 2px solid #94a3b8;
  background: linear-gradient(180deg, #f8fafc 0%, #ffffff 35%);
}

.podium-card.rank-3 {
  border: 2px solid #b45309;
  background: linear-gradient(180deg, #fff7ed 0%, #ffffff 35%);
}

.podium-top-badge {
  position: absolute;
  top: -12px;
  left: 20px;
  padding: 3px 12px;
  border-radius: var(--radius-full);
  font-size: 0.72rem;
  font-weight: 800;
  color: #ffffff;
  letter-spacing: 0.5px;
}

.podium-card.rank-1 .podium-top-badge {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.podium-card.rank-2 .podium-top-badge {
  background: linear-gradient(135deg, #64748b, #475569);
}

.podium-card.rank-3 .podium-top-badge {
  background: linear-gradient(135deg, #b45309, #9a3412);
}

.podium-brand-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 8px;
  margin-bottom: 12px;
}

.podium-brand-name {
  font-size: 1.25rem;
  font-weight: 800;
}

.podium-brand-name a {
  color: var(--neutral-dark);
  text-decoration: none;
}

.podium-brand-name a:hover {
  color: var(--primary);
}

.podium-rank-num {
  font-size: 1.5rem;
  font-weight: 900;
  opacity: 0.3;
}

.podium-price-box {
  background: #f8fafc;
  border-radius: var(--radius-md);
  padding: 10px 14px;
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 14px;
  border: 1px solid var(--border-subtle);
}

.podium-price-val {
  font-size: 1.35rem;
  font-weight: 800;
  color: var(--primary);
}

.podium-unit-val {
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--success);
}

.podium-metrics {
  margin-bottom: 16px;
  font-size: 0.84rem;
  flex: 1;
}

.metric-bar-item {
  margin-bottom: 8px;
}

.metric-bar-label {
  display: flex;
  justify-content: space-between;
  font-size: 0.78rem;
  color: var(--neutral-muted);
  margin-bottom: 3px;
}

.metric-bar-bg {
  height: 6px;
  background: #e2e8f0;
  border-radius: var(--radius-full);
  overflow: hidden;
}

.metric-bar-fill {
  height: 100%;
  border-radius: var(--radius-full);
  background: var(--primary);
}

.metric-bar-fill.high {
  background: #10b981;
}

.podium-actions {
  display: flex;
  gap: 8px;
  margin-top: auto;
}

/* 3. Dashboard Stream (Ranks 4 - 14) */
.dashboard-stream {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.dashboard-row-card {
  background: #ffffff;
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  padding: 14px 20px;
  display: grid;
  grid-template-columns: 48px 2.2fr 1.6fr 1.4fr 1.4fr 160px;
  align-items: center;
  gap: 16px;
  transition: all 0.15s ease;
}

.dashboard-row-card:hover {
  background: #f8fafc;
  border-color: #cbd5e1;
  box-shadow: var(--shadow-sm);
  transform: translateX(3px);
}

.dash-rank-box {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 8px;
  background: #f1f5f9;
  font-weight: 800;
  font-size: 0.95rem;
  color: #475569;
}

.dash-brand-box h4 {
  font-size: 0.98rem;
  font-weight: 700;
  margin-bottom: 2px;
}

.dash-brand-box h4 a {
  color: var(--neutral-dark);
  text-decoration: none;
}

.dash-brand-box h4 a:hover {
  color: var(--primary);
}

.dash-brand-line {
  font-size: 0.76rem;
  color: var(--neutral-muted);
}

.dash-spec-col {
  font-size: 0.82rem;
  color: var(--neutral-body);
}

.dash-spec-col .spec-highlight {
  font-weight: 700;
  color: var(--neutral-dark);
}

.dash-price-col {
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--primary);
}

.dash-price-col .dash-subprice {
  font-size: 0.76rem;
  color: var(--success);
  display: block;
  font-weight: 600;
}

.dash-action-col {
  display: flex;
  gap: 8px;
  justify-content: flex-end;
}

.btn-dash-review {
  padding: 6px 12px;
  border-radius: var(--radius-sm);
  font-size: 0.8rem;
  font-weight: 600;
  background: #f1f5f9;
  color: #334155;
  text-decoration: none;
}

.btn-dash-direct {
  padding: 6px 14px;
  border-radius: var(--radius-sm);
  font-size: 0.8rem;
  font-weight: 700;
  background: var(--primary);
  color: #ffffff;
  text-decoration: none;
}

.btn-dash-review:hover {
  background: #e2e8f0;
}

.btn-dash-direct:hover {
  background: var(--primary-hover);
}

/* 4. Scenario Deck (Categorized Alternatives) */
.scenario-deck {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
  margin-top: 16px;
}

.scenario-card-modern {
  background: #ffffff;
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-subtle);
  padding: 22px;
  transition: all 0.2s ease;
  position: relative;
  display: flex;
  flex-direction: column;
}

.scenario-card-modern:hover {
  border-color: #93c5fd;
  box-shadow: var(--shadow-md);
  transform: translateY(-3px);
}

.scenario-badge {
  display: inline-block;
  font-size: 0.72rem;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 4px;
  background: var(--primary-light);
  color: var(--primary);
  margin-bottom: 12px;
  align-self: flex-start;
}

.scenario-card-title {
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--neutral-dark);
  margin-bottom: 6px;
}

.scenario-card-desc {
  font-size: 0.84rem;
  color: var(--neutral-muted);
  line-height: 1.5;
  margin-bottom: 14px;
}

.scenario-recomms {
  font-size: 0.8rem;
  background: #f8fafc;
  padding: 10px 12px;
  border-radius: var(--radius-md);
  margin-top: auto;
  border: 1px solid #edf2f7;
}

.scenario-recomms strong {
  color: #1e293b;
}

/* 5. Review Scorecard & Tech Hardware Verdict Header */
.review-verdict-box {
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
  color: #ffffff;
  border-radius: var(--radius-lg);
  padding: 28px 32px;
  margin-bottom: 30px;
  box-shadow: var(--shadow-lg);
  display: grid;
  grid-template-columns: 140px 1fr 220px;
  gap: 28px;
  align-items: center;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.verdict-score-ring {
  text-align: center;
  background: rgba(255, 255, 255, 0.06);
  border: 2px solid #38bdf8;
  border-radius: var(--radius-lg);
  padding: 16px 12px;
}

.verdict-number {
  font-size: 2.4rem;
  font-weight: 900;
  color: #38bdf8;
  line-height: 1;
}

.verdict-out-of {
  font-size: 0.75rem;
  color: #94a3b8;
  margin-top: 4px;
}

.verdict-level {
  display: inline-block;
  margin-top: 6px;
  font-size: 0.72rem;
  font-weight: 700;
  background: #0284c7;
  color: #ffffff;
  padding: 2px 6px;
  border-radius: 4px;
}

.verdict-summary h3 {
  font-size: 1.25rem;
  font-weight: 800;
  color: #ffffff;
  margin-bottom: 8px;
}

.verdict-summary p {
  font-size: 0.88rem;
  color: #cbd5e1;
  line-height: 1.6;
}

.verdict-quick-action {
  text-align: center;
  background: rgba(255, 255, 255, 0.05);
  padding: 16px;
  border-radius: var(--radius-md);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.verdict-action-price {
  font-size: 1.5rem;
  font-weight: 800;
  color: #34d399;
}

.verdict-action-sub {
  font-size: 0.78rem;
  color: #94a3b8;
  margin-bottom: 12px;
}

.btn-verdict-aff {
  display: block;
  background: #2563eb;
  color: #ffffff;
  padding: 10px 14px;
  border-radius: var(--radius-md);
  font-weight: 700;
  font-size: 0.9rem;
  text-decoration: none;
  transition: background 0.2s;
}

.btn-verdict-aff:hover {
  background: #1d4ed8;
}

/* Responsive tweaks for dashboard */
@media (max-width: 992px) {
  .hero-magazine-grid {
    grid-template-columns: 1fr;
  }
  .podium-grid {
    grid-template-columns: 1fr;
  }
  .dashboard-row-card {
    grid-template-columns: 36px 1.5fr 1fr 1fr;
    gap: 10px;
  }
  .dash-action-col {
    grid-column: 1 / -1;
    justify-content: flex-start;
    margin-top: 8px;
  }
  .scenario-deck {
    grid-template-columns: 1fr 1fr;
  }
  .review-verdict-box {
    grid-template-columns: 1fr;
    text-align: center;
  }
}

@media (max-width: 640px) {
  .hero-magazine {
    padding: 24px 18px;
  }
  .hero-magazine-title {
    font-size: 1.6rem;
  }
  .hero-stats-row {
    grid-template-columns: 1fr;
    gap: 10px;
  }
  .dashboard-row-card {
    grid-template-columns: 1fr;
    gap: 8px;
    padding: 14px;
  }
  .scenario-deck {
    grid-template-columns: 1fr;
  }
}
`;

fs.appendFileSync(cssPath, newCss, 'utf8');
console.log('Successfully injected Tech Magazine & Dashboard CSS Framework!');
