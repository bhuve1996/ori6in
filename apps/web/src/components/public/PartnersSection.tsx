'use client';

import { useState } from 'react';
import {
  PARTNER_CATEGORIES,
  PARTNERS,
  type PartnerCategoryId,
  type PartnerItem,
} from '@ori6in/shared';
import { Kicker } from './GoldSix';

function initialsFor(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('');
}

function PartnerLogo({ partner }: { partner: PartnerItem }) {
  const [failed, setFailed] = useState(false);

  if (!partner.logo || failed) {
    return (
      <span className="pub-partner-card__fallback" aria-hidden="true">
        {initialsFor(partner.name)}
      </span>
    );
  }

  return (
    <img
      src={partner.logo}
      alt=""
      width={40}
      height={40}
      loading="lazy"
      className="pub-partner-card__logo"
      onError={() => setFailed(true)}
    />
  );
}

export function PartnersSection({ compact = false }: { compact?: boolean }) {
  const [activeCategory, setActiveCategory] = useState<PartnerCategoryId | 'all'>('all');

  const visibleCategories =
    activeCategory === 'all'
      ? PARTNER_CATEGORIES
      : PARTNER_CATEGORIES.filter((c) => c.id === activeCategory);

  return (
    <section id="partners" className="pub-section pub-partners">
      <div className="pub-section__head">
        <div>
          <Kicker>Ecosystem</Kicker>
          <h2>Our Partners</h2>
          <p className="type-lead">
            Trusted banking, education loan, accommodation, health insurance, and strategic partners supporting your
            global education journey.
          </p>
        </div>
        {compact ? (
          <a className="btn btn-secondary" href="/partners">
            View all partners
          </a>
        ) : null}
      </div>

      <div className="pub-filter-pills" role="tablist" aria-label="Partner categories">
        <button
          type="button"
          role="tab"
          aria-selected={activeCategory === 'all'}
          className={`pub-filter-pill${activeCategory === 'all' ? ' is-active' : ''}`}
          onClick={() => setActiveCategory('all')}
        >
          All ({PARTNERS.length})
        </button>
        {PARTNER_CATEGORIES.map((cat) => {
          const count = PARTNERS.filter((p) => p.category === cat.id).length;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat.id}
              className={`pub-filter-pill${activeCategory === cat.id ? ' is-active' : ''}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              {cat.title} ({count})
            </button>
          );
        })}
      </div>

      <div className="pub-partners__groups">
        {visibleCategories.map((cat) => {
          const items = PARTNERS.filter((p) => p.category === cat.id);
          return (
            <div key={cat.id} className="pub-partners__group">
              <div className="pub-partners__group-head">
                <h3>{cat.title}</h3>
                <p>{cat.subtitle}</p>
              </div>
              <div className="pub-partners__grid">
                {items.map((partner) => (
                  <a
                    key={partner.id}
                    href={partner.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pub-partner-card"
                    aria-label={`${partner.name} (opens in new tab)`}
                  >
                    <span className="pub-partner-card__media">
                      <PartnerLogo partner={partner} />
                    </span>
                    <span className="pub-partner-card__name">{partner.name}</span>
                    <span className="pub-partner-card__ext" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
