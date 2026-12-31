import { Link } from 'react-router-dom';
import { copy, useApp } from '../app/AppContext';
import { Mascot } from '../components/Mascot';
import { levels, progression, worlds } from '../data/content';

export function HomePage() {
  const { locale, level, setLevel } = useApp();
  const t = copy[locale];
  const activeLevel = levels.find((item) => item.id === level) ?? levels[0]!;
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__copy">
          <p className="eyebrow">{locale === 'ar' ? 'عربي × Deutsch · 6–10 سنوات' : 'Arabisch × Deutsch · 6–10 Jahre'}</p>
          <h1 id="hero-title">
            {locale === 'ar' ? <>كل حرفٍ <span>بابٌ</span> إلى حكاية جديدة</> : <>Jeder Buchstabe ist eine <span>Tür</span> zu einer neuen Geschichte</>}
          </h1>
          <p className="hero__lead">
            {locale === 'ar'
              ? 'رحلة دافئة من صوت الحرف الأول إلى قراءة القصص، مصممة لقدرة كل طفل لا لعمره فقط.'
              : 'Eine warme Reise vom ersten Buchstabenklang bis zum Geschichtenlesen – nach Fähigkeit, nicht nur nach Alter.'}
          </p>
          <div className="hero__actions">
            <a className="button button--primary" href="#worlds">{locale === 'ar' ? 'ابدأ الرحلة' : 'Reise beginnen'}</a>
            <Link className="button button--secondary" to="/worlds/letters">{locale === 'ar' ? 'قابل الحروف' : 'Buchstaben treffen'}</Link>
          </div>
          <ul className="trust-list" aria-label={locale === 'ar' ? 'مبادئ المنتج' : 'Produktprinzipien'}>
            <li>{locale === 'ar' ? 'بلا حساب طفل' : 'Kein Kinderkonto'}</li>
            <li>{locale === 'ar' ? 'صوت ونص معًا' : 'Ton und Text'}</li>
            <li>{locale === 'ar' ? 'أهداف لمس كبيرة' : 'Große Touchziele'}</li>
          </ul>
        </div>
        <div className="hero__art" aria-hidden="false">
          <Mascot label={locale === 'ar' ? 'رامي، رفيق رحلة الحروف' : 'Rami, Begleiter der Buchstabenreise'} />
          <span className="floating-letter floating-letter--one" aria-hidden="true">أ</span>
          <span className="floating-letter floating-letter--two" aria-hidden="true">ب</span>
          <span className="floating-letter floating-letter--three" aria-hidden="true">ت</span>
        </div>
      </section>

      <section className="section level-section" aria-labelledby="level-title">
        <div className="section-heading">
          <p className="eyebrow">{t.levelLabel}</p>
          <h2 id="level-title">{locale === 'ar' ? 'ثلاثة طرق، رحلة واحدة' : 'Drei Wege, eine Reise'}</h2>
          <p>{locale === 'ar' ? 'السن دليل فقط. انتقل بحرية إلى الطريق المناسب لقدرتك اليوم.' : 'Das Alter ist nur eine Orientierung. Wechsle frei zum Weg, der heute zu dir passt.'}</p>
        </div>
        <div className="level-grid" role="group" aria-label={t.levelLabel}>
          {levels.map((item) => (
            <button
              key={item.id}
              type="button"
              className="level-card"
              data-active={item.id === level}
              aria-pressed={item.id === level}
              onClick={() => setLevel(item.id)}
            >
              <span className="level-card__age">{item.age[locale]}</span>
              <strong>{item.name[locale]}</strong>
              <span>{item.promise[locale]}</span>
              <span className="level-card__focus">{item.focus.map((focus) => focus[locale]).join(' · ')}</span>
            </button>
          ))}
        </div>
        <p className="live-note" aria-live="polite">
          {locale === 'ar' ? `طريقك الحالي: ${activeLevel.name.ar}` : `Dein aktueller Weg: ${activeLevel.name.de}`}
        </p>
      </section>

      <section className="section" id="worlds" tabIndex={-1} aria-labelledby="worlds-title">
        <div className="section-heading">
          <p className="eyebrow">{locale === 'ar' ? 'خريطة العوالم' : 'Weltenkarte'}</p>
          <h2 id="worlds-title">{locale === 'ar' ? 'إلى أين نسافر اليوم؟' : 'Wohin reisen wir heute?'}</h2>
          <p>{locale === 'ar' ? 'كل عالم له هدف واضح، وسيُبنى نشاطه الكامل في مرحلته المعلنة.' : 'Jede Welt hat ein klares Ziel; ihre vollständige Aktivität entsteht in der angegebenen Phase.'}</p>
        </div>
        <div className="world-grid">
          {worlds.map((world) => (
            <Link key={world.id} className={`world-card world-card--${world.accent}`} to={`/worlds/${world.id}`}>
              <span className="world-card__glyph" aria-hidden="true">{world.glyph}</span>
              <span className="world-card__body">
                <strong>{world.title[locale]}</strong>
                <span>{world.description[locale]}</span>
                <small>{t.phase} {world.phase} · {world.levels.map((id) => levels.find((item) => item.id === id)?.name[locale]).join(' · ')}</small>
              </span>
              <span className="world-card__arrow" aria-hidden="true">{locale === 'ar' ? '←' : '→'}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section progression" aria-labelledby="progression-title">
        <div className="section-heading">
          <p className="eyebrow">{locale === 'ar' ? 'من الصوت إلى الفهم' : 'Vom Klang zum Verstehen'}</p>
          <h2 id="progression-title">{locale === 'ar' ? 'كيف تنمو القراءة؟' : 'Wie wächst das Lesen?'}</h2>
        </div>
        <ol className="progression-list">
          {progression.map((step, index) => (
            <li key={step.ar}><span>{index + 1}</span>{step[locale]}</li>
          ))}
        </ol>
      </section>
    </>
  );
}
