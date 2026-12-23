import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { site } from '../data/site'

function Arrow({ diagonal = false }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? '↗' : '→'}</span>
}

export function Navigation() {
  const [open, setOpen] = useState(false)
  return (
    <header className="site-header">
      <a className="wordmark" href="#top" aria-label={`${site.name} ${site.ui.home}`}>
        <span className="wordmark-mark" aria-hidden="true">IW</span>
        <span>INK <i>WONDER</i><small>TATTOO STUDIO · KOLKATA</small></span>
      </a>
      <button
        className="menu-toggle"
        type="button"
        aria-label={open ? site.ui.close : site.ui.menu}
        aria-expanded={open}
        aria-controls="primary-navigation"
        onClick={() => setOpen(!open)}
      >
        <span className="menu-toggle-label">{open ? site.ui.close : site.ui.menu}</span>
        <span className={`menu-icon ${open ? 'is-open' : ''}`} aria-hidden="true"><i /><i /></span>
      </button>
      <nav id="primary-navigation" className={`main-nav ${open ? 'is-open' : ''}`} aria-label={site.ui.navigation}>
        {site.nav.map((item) => (
          <a key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</a>
        ))}
        <a className="nav-book" href="#booking" onClick={() => setOpen(false)}>{site.ui.bookNow}<Arrow diagonal /></a>
      </nav>
      <div className="header-socials">
        <a href={site.socials.facebook} target="_blank" rel="noreferrer" aria-label={site.ui.facebook}>
          <span aria-hidden="true">f</span>
        </a>
        <a href={site.socials.instagram} target="_blank" rel="noreferrer" aria-label={site.ui.instagram}>
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle className="instagram-dot" cx="17.5" cy="6.5" r="1" />
          </svg>
        </a>
      </div>
    </header>
  )
}

export function Hero() {
  const reduceMotion = useReducedMotion()
  const headline = site.hero.headline
  return (
    <section className="hero-section" id="top">
      <div className="hero-background" aria-hidden="true">
        <img src={site.socialFeed.photos[0].image} alt="" fetchPriority="high" />
      </div>
      <div className="hero-layout">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-mark" />{site.hero.eyebrow}</p>
          <h1 aria-label={headline.join(' ')}>
            {headline.map((line, index) => (
              <span className="headline-line" key={line}>
                <motion.span
                  initial={reduceMotion ? false : { y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.65, delay: 0.1 + index * 0.12, ease: [0.22, 1, 0.36, 1] }}
                >
                  {line}{index === 0 && <em aria-hidden="true">✳</em>}
                </motion.span>
              </span>
            ))}
          </h1>
          <p className="hero-intro">{site.hero.intro}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#booking">{site.hero.primaryCta}<Arrow diagonal /></a>
            <a className="text-link" href="#tattoos">{site.hero.secondaryCta}<Arrow /></a>
          </div>
          <span className="hero-location">{site.hero.note}</span>
        </div>
      </div>
      <a className="scroll-cue" href="#about"><span />{site.ui.scrollCue}</a>
    </section>
  )
}

export function AboutAndServices() {
  return (
    <>
      <section className="about-section section-pad" id="about">
        <div className="section-label">{site.about.eyebrow}</div>
        <div className="about-main">
          <div className="about-copy">
            <h2>{site.about.title}</h2>
            {site.about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <span className="about-signature">{site.about.signature}</span>
          </div>
          <div className="about-stamp" aria-hidden="true">
            <span>{site.ui.aboutStampTop}</span>
            <strong>{site.ui.aboutStampMain}</strong>
            <i>{site.ui.aboutStampBottom}</i>
          </div>
        </div>
      </section>
      <section className="services-section section-pad" id="services">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span className="eyebrow-mark" />{site.services.eyebrow}</p>
            <h2>{site.services.title}</h2>
          </div>
          <p>{site.services.intro}</p>
        </div>
        <div className="service-list">
          {site.services.items.map((service) => (
            <article className="service-row" key={service.number}>
              <span className="service-number">{service.number}</span>
              <h3>{service.title}</h3>
              <p>{service.detail}</p>
              <span className="service-tag">{service.tag}</span>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}

export function Galleries() {
  return (
    <section className="social-feed section-pad" id="tattoos">
      <div className="social-feed-copy">
        <p className="eyebrow"><span className="eyebrow-mark" />{site.socialFeed.eyebrow}</p>
        <h2>{site.socialFeed.title}</h2>
        <p>{site.socialFeed.intro}</p>
        <span className="social-feed-index">01 — 05 / FACEBOOK PHOTOS</span>
      </div>
      <div className="media-showcase">
        <div className="media-showcase-heading">
          <div>
            <h3>{site.socialFeed.photoHeading}</h3>
            <p>{site.socialFeed.photosIntro}</p>
          </div>
          <a href={site.socials.facebookPhotos} target="_blank" rel="noreferrer">
            {site.socialFeed.photoLink}<Arrow diagonal />
          </a>
        </div>
        <div className="photo-grid">
          {site.socialFeed.photos.map((photo, index) => (
            <a
              className={`photo-tile photo-tile-${index + 1}`}
              href={site.socials.facebookPhotos}
              key={photo.image}
              target="_blank"
              rel="noreferrer"
              aria-label={`${site.ui.openPhoto}: ${photo.title}`}
            >
              <img src={photo.image} alt={photo.alt} loading="lazy" />
              <span className="photo-index">0{index + 1}</span>
              <span className="photo-caption"><span>{photo.type}</span><strong>{photo.title}</strong></span>
              <span className="photo-link-mark" aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </div>
      <div className="reels-banner" id="piercing">
        <img src={site.socialFeed.reelsPoster} alt={site.socialFeed.reelsPosterAlt} loading="lazy" />
        <div className="reels-banner-content">
          <p className="eyebrow">{site.socialFeed.eyebrow}</p>
          <h3>{site.socialFeed.reelsHeading}</h3>
          <p>{site.socialFeed.reelsNote}</p>
          <a className="button button-primary" href={site.socials.facebookReels} target="_blank" rel="noreferrer">
            {site.socialFeed.reelsLabel}<Arrow diagonal />
          </a>
        </div>
        <span className="reels-play" aria-hidden="true">▶</span>
      </div>
    </section>
  )
}

export function Team() {
  return (
    <section className="team-section section-pad" id="team">
      <div className="team-heading">
        <p className="eyebrow"><span className="eyebrow-mark" />{site.team.eyebrow}</p>
        <h2>{site.team.title}</h2>
        <p>{site.team.intro}</p>
      </div>
      <article className="team-card">
        <div className="team-photo">
          <img src={site.team.image} alt={site.team.imageAlt} loading="lazy" />
          <span>{site.team.photoLabel}</span>
        </div>
        <div className="team-card-copy">
          <span className="team-role">{site.team.role}</span>
          <h3>{site.team.name}</h3>
          <p>{site.team.note}</p>
          <a className="text-link" href="#booking">{site.team.cta}<Arrow /></a>
        </div>
      </article>
    </section>
  )
}

export function CareAndBooking() {
  return (
    <>
      <section className="care-section section-pad">
        <div className="care-heading">
          <p className="eyebrow"><span className="eyebrow-mark" />{site.care.eyebrow}</p>
          <h2>{site.care.title}</h2>
          <p>{site.care.intro}</p>
        </div>
        <div className="care-list">
          {site.care.notes.map((note, index) => (
            <article className="care-note" key={note.title}>
              <span>0{index + 1}</span>
              <div><h3>{note.title}</h3><p>{note.detail}</p></div>
              <span className="care-star" aria-hidden="true">✳</span>
            </article>
          ))}
        </div>
        <p className="care-disclaimer">{site.care.disclaimer}</p>
      </section>
      <BookingForm />
    </>
  )
}

function BookingForm() {
  const [submission, setSubmission] = useState('')
  const today = new Date()
  const minDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`
  const { register, handleSubmit, watch, formState: { errors } } = useForm({ mode: 'onTouched' })
  const service = watch('service')
  const age = Number(watch('age'))
  const fields = site.booking.fields
  const messages = site.booking.messages

  const onSubmit = (values) => {
    setSubmission('')
    if (values.service === 'tattoo' && Number(values.age) < 18) {
      setSubmission(messages.tattooAge)
      return
    }
    if (values.service === 'piercing' && Number(values.age) < 18 && !values.guardian) {
      setSubmission(messages.guardian)
      return
    }
    const labels = site.booking.whatsapp.labels
    const details = [
      site.booking.whatsapp.greeting.replace('{studio}', site.name),
      `${labels.name}: ${values.name}`,
      `${labels.phone}: ${values.phone}`,
      `${labels.age}: ${values.age}`,
      `${labels.service}: ${values.service === 'tattoo' ? fields.tattoo : fields.piercing}`,
      `${labels.placement}: ${values.placement}`,
      `${labels.size}: ${values.size}`,
      `${labels.date}: ${values.date}`,
      `${labels.time}: ${values.time}`,
      `${labels.idea}: ${values.idea}`,
      ...(values.guardian ? [site.booking.whatsapp.guardianNote] : []),
    ].join('\n')
    try {
      const whatsappWindow = window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(details)}`, '_blank')
      if (!whatsappWindow) {
        setSubmission(messages.error)
        return
      }
      whatsappWindow.opener = null
      setSubmission(messages.sent)
    } catch {
      setSubmission(messages.error)
    }
  }

  return (
    <section className="booking-section section-pad" id="booking">
      <div className="booking-intro">
        <p className="eyebrow"><span className="eyebrow-mark" />{site.booking.eyebrow}</p>
        <h2>{site.booking.title}</h2>
        <p>{site.booking.intro}</p>
        <span className="booking-asterisk" aria-hidden="true">✳</span>
      </div>
      <form className="booking-form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="form-grid">
          <label className="form-field">
            <span>{fields.name}</span>
            <input autoComplete="name" placeholder={site.booking.placeholders.name} {...register('name', { required: messages.required })} />
            {errors.name && <small role="alert">{errors.name.message}</small>}
          </label>
          <label className="form-field">
            <span>{fields.phone}</span>
            <input type="tel" inputMode="tel" autoComplete="tel" placeholder={site.booking.placeholders.phone} {...register('phone', {
              required: messages.required,
              pattern: { value: /^[+]?[\d\s()-]{8,18}$/, message: messages.invalidPhone },
            })} />
            {errors.phone && <small role="alert">{errors.phone.message}</small>}
          </label>
          <label className="form-field">
            <span>{fields.age}</span>
            <input type="number" min="1" max="120" inputMode="numeric" {...register('age', {
              required: messages.required,
              min: { value: 1, message: messages.invalidAge },
              max: { value: 120, message: messages.invalidAge },
            })} />
            {errors.age && <small role="alert">{errors.age.message}</small>}
          </label>
          <label className="form-field">
            <span>{fields.service}</span>
            <select {...register('service', { required: messages.required })} defaultValue="">
              <option value="" disabled>{site.ui.selectService}</option>
              <option value="tattoo">{fields.tattoo}</option>
              <option value="piercing">{fields.piercing}</option>
            </select>
            {errors.service && <small role="alert">{errors.service.message}</small>}
          </label>
          <label className="form-field">
            <span>{fields.placement}</span>
            <input placeholder={site.booking.placeholders.placement} {...register('placement', { required: messages.required })} />
            {errors.placement && <small role="alert">{errors.placement.message}</small>}
          </label>
          <label className="form-field">
            <span>{fields.size}</span>
            <input placeholder={site.booking.placeholders.size} {...register('size', { required: messages.required })} />
            {errors.size && <small role="alert">{errors.size.message}</small>}
          </label>
          <label className="form-field">
            <span>{fields.date}</span>
            <input type="date" min={minDate} {...register('date', {
              required: messages.required,
              validate: (value) => value >= minDate || messages.pastDate,
            })} />
            {errors.date && <small role="alert">{errors.date.message}</small>}
          </label>
          <label className="form-field">
            <span>{fields.time}</span>
            <input placeholder={site.booking.placeholders.time} {...register('time', { required: messages.required })} />
            {errors.time && <small role="alert">{errors.time.message}</small>}
          </label>
          {service === 'piercing' && age < 18 && (
            <label className="guardian-check">
              <input type="checkbox" {...register('guardian')} />
              <span>{fields.guardian}</span>
            </label>
          )}
          {service === 'tattoo' && age > 0 && age < 18 && <p className="form-notice">{messages.tattooAge}</p>}
          <label className="form-field form-field-wide">
            <span>{fields.idea}</span>
            <textarea rows="4" placeholder={site.booking.placeholders.idea} {...register('idea', { required: messages.required, minLength: { value: 10, message: site.ui.formLength } })} />
            {errors.idea && <small role="alert">{errors.idea.message}</small>}
          </label>
        </div>
        <div className="form-submit-row">
          <button className="button button-gold" type="submit">{fields.submit}<Arrow diagonal /></button>
          <span>{submission}</span>
        </div>
      </form>
    </section>
  )
}

export function LocationAndFooter() {
  return (
    <>
      <section className="location-section section-pad" id="visit">
        <div className="location-copy">
          <p className="eyebrow"><span className="eyebrow-mark" />{site.location.eyebrow}</p>
          <h2>{site.location.title}</h2>
          <div className="location-detail">
            <span>{site.location.label}</span>
            <p>{site.address}</p>
            <a href={site.socials.directions} target="_blank" rel="noreferrer">{site.location.directions}<Arrow diagonal /></a>
          </div>
          <div className="location-meta">
            <div><span>{site.location.hoursLabel}</span><p>{site.hours}</p></div>
            <div><span>{site.location.phoneLabel}</span><a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer">{site.phone}</a></div>
          </div>
        </div>
        <div className="map-frame">
          <iframe
            title={site.location.mapTitle}
            src={site.socials.map}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <span className="map-caption">{site.ui.mapCaption}</span>
        </div>
      </section>
      <footer className="site-footer">
        <a className="footer-wordmark" href="#top">INK <i>WONDER</i><span>✳</span></a>
        <p>{site.footer.note}</p>
        <div className="footer-links">
          <a href={site.socials.instagram} target="_blank" rel="noreferrer">{site.footer.instagram}<Arrow diagonal /></a>
          <a href={site.socials.facebook} target="_blank" rel="noreferrer">{site.footer.facebook}<Arrow diagonal /></a>
          <a href="#top">{site.footer.backToTop}</a>
        </div>
        <small>{site.footer.todo}</small>
      </footer>
    </>
  )
}
