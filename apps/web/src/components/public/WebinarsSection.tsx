'use client';

import { useMemo, useState } from 'react';
import { resolveWebinarStatus, WEBINARS_AND_EVENTS, type WebinarStatus } from '@ori6in/shared';
import { Kicker } from './GoldSix';

export function WebinarsSection() {
  const { upcoming, past } = useMemo(() => {
    const up: typeof WEBINARS_AND_EVENTS = [];
    const pa: typeof WEBINARS_AND_EVENTS = [];
    for (const ev of WEBINARS_AND_EVENTS) {
      if (resolveWebinarStatus(ev) === 'upcoming') {
        up.push(ev);
      } else {
        pa.push(ev);
      }
    }
    return { upcoming: up, past: pa };
  }, []);

  const [tab, setTab] = useState<WebinarStatus>(upcoming.length > 0 ? 'upcoming' : 'past');
  const items = tab === 'upcoming' ? upcoming : past;

  return (
    <section id="webinars" className="pub-section pub-webinars">
      <div className="pub-section__head">
        <div>
          <Kicker>Events</Kicker>
          <h2>Webinars &amp; Events</h2>
          <p className="type-lead">
            Live workshops, admissions clinics, and expert sessions conducted by ORI6IN Education.
          </p>
        </div>
        <div className="pub-filter-pills" role="tablist" aria-label="Webinar status">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'upcoming'}
            className={`pub-filter-pill${tab === 'upcoming' ? ' is-active' : ''}`}
            onClick={() => setTab('upcoming')}
          >
            Upcoming ({upcoming.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'past'}
            className={`pub-filter-pill${tab === 'past' ? ' is-active' : ''}`}
            onClick={() => setTab('past')}
          >
            Past Webinars ({past.length})
          </button>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="pub-webinars__empty">
          <p>No {tab === 'upcoming' ? 'upcoming' : 'past'} webinars scheduled right now. Check back soon!</p>
        </div>
      ) : (
        <div className="pub-webinars__grid">
          {items.map((ev) => (
            <article key={ev.id} className="pub-webinar-card">
              <div className="pub-webinar-card__meta">
                <span className={`pub-webinar-card__badge pub-webinar-card__badge--${tab}`}>
                  {tab === 'upcoming' ? 'Upcoming' : 'Past Event'}
                </span>
                <span className="pub-webinar-card__date">{ev.dateDisplay}</span>
              </div>
              <h3>{ev.title}</h3>
              <p className="pub-webinar-card__desc">{ev.description}</p>
              <dl className="pub-webinar-card__details">
                <div>
                  <dt>Time</dt>
                  <dd>{ev.timeDisplay}</dd>
                </div>
                {ev.speaker ? (
                  <div>
                    <dt>Speaker</dt>
                    <dd>{ev.speaker}</dd>
                  </div>
                ) : null}
                {ev.platform ? (
                  <div>
                    <dt>Platform</dt>
                    <dd>{ev.platform}</dd>
                  </div>
                ) : null}
              </dl>
              <div className="pub-webinar-card__actions">
                <a
                  href={ev.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-accent"
                >
                  {ev.ctaLabel}
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
