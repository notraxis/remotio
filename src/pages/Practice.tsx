import { Link } from 'react-router-dom'
import { site } from '../data/site'
import { t } from '../i18n'
import { MediaPlaceholder } from '../components/MediaPlaceholder'
import { PageHero } from '../components/PageHero'
import { PageMeta } from '../components/PageMeta'
import { Reveal } from '../components/Reveal'
import { RichText } from '../components/RichText'

export default function Practice() {
  const team = t('team.members')
  const gallery = t('practice.gallery.items')

  return (
    <>
      <PageMeta
        title={t('practice.meta.title')}
        description={t('practice.meta.description')}
      />
      <PageHero
        eyebrow={t('practice.hero.eyebrow')}
        title={
          <>
            {t('practice.hero.title')}{' '}
            <span>{t('practice.hero.titleAccent')}</span>
          </>
        }
        description={t('practice.hero.description')}
      />

      <section className="section">
        <div className="container practice-story">
          <Reveal className="practice-story__media">
            <MediaPlaceholder
              label={t('media.practice.label')}
              alt={t('media.practice.alt')}
              caption={t('media.practice.caption')}
              variant="practice"
              src="/Behandlung_1.jpeg"
            />
          </Reveal>
          <div className="practice-story__text">
            <Reveal>
              <p className="section-index">{t('practice.story.index')}</p>
            </Reveal>
            <Reveal delay={70}>
              <h2>{t('practice.story.title')}</h2>
              <p>
                <RichText parts={t('practice.story.audience')} />
              </p>
              <p>
                <RichText parts={t('practice.story.method')} />
              </p>
            </Reveal>
            <Reveal delay={120}>
              <ul
                className="chip-list"
                aria-label={t('practice.story.chipsLabel')}
              >
                {t('practice.story.audiences').map((audience) => (
                  <li key={audience}>{audience}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={160}>
              <p className="statement">{t('practice.story.statement')}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="section-index">{t('practice.gallery.index')}</p>
              <h2>{t('practice.gallery.title')}</h2>
            </div>
          </div>
          <div className="practice-gallery">
            {gallery.map((image, index) => (
              <Reveal key={image.src} delay={index * 70}>
                <MediaPlaceholder
                  label={image.alt}
                  alt={image.alt}
                  src={image.src}
                  variant="practice"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="section-index">{t('practice.team.index')}</p>
              <h2>{t('practice.team.title')}</h2>
            </div>
          </div>
          <div className="team-grid">
            {team.map((person, index) => (
              <Reveal key={person.name} delay={index * 80}>
                <article className="team-card">
                  <MediaPlaceholder
                    label={t('media.team.label', { number: index + 1 })}
                    alt={person.photoAlt}
                    src={person.photo}
                    objectPosition={person.photoPosition}
                    variant="team"
                  />
                  <div className="team-card__info">
                    <p>{person.role}</p>
                    <h3>{person.name}</h3>
                    <div className="team-card__bio">
                      {person.bio.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section closing-cta">
        <div className="container closing-cta__inner">
          <Reveal>
            <p className="eyebrow">{t('practice.cta.eyebrow')}</p>
            <h2>{t('practice.cta.title')}</h2>
            <p>{t('practice.cta.text')}</p>
            <div className="button-row">
              <Link className="button button--primary" to="/termine">
                {t('common.termin')}
              </Link>
              <a className="text-link" href={site.contact.phoneHref}>
                {site.contact.phoneDisplay} <span aria-hidden="true">→</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
