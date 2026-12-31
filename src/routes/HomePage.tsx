import { Link } from 'react-router-dom';
import { copy, useApp } from '../app/AppContext';
import { Jamal, Mascot } from '../components/Mascot';
import { levels, progression, worlds } from '../data/content';
import { loadProgress } from '../learning/engine';
import { heroImage } from '../assets/hero';
import { worldsImage } from '../assets/worlds';

export function HomePage() {
  const { locale, level, setLevel } = useApp();
  const t = copy[locale];
  const ar = locale === 'ar';
  const activeLevel = levels.find((item) => item.id === level) ?? levels[0]!;
  const progress = loadProgress();
  const discovered = Math.min(progress.discovered.length, 28);
  return (
    <>
      <section className="hero hero--sky" aria-labelledby="hero-title">
        <div className="sky-decor" aria-hidden="true">
          <span className="cloud cloud--one" /><span className="cloud cloud--two" /><span className="cloud cloud--three" />
          <span className="star star--one">✦</span><span className="star star--two">✦</span><span className="star star--three">✧</span>
          <span className="rainbow" />
        </div>
        <div className="hero__copy">
          <p className="eyebrow">{ar ? 'حُرُوفِي · DEIN LERNABENTEUER' : 'حُرُوفِي · مغامرة التعلّم'}</p>
          <h1 id="hero-title">{ar ? <>مَرْحَبًا بِكَ يَا <span>بَطَلَ</span> الْعَرَبِيَّةِ!</> : <>Willkommen, <span>Champion</span> der arabischen Sprache!</>}</h1>
          <p className="hero__lead">{ar ? 'أنا جمول، رفيقك في رحلة تعلّم العربية. الألمانية جسرنا، والعربية وجهتنا — حرفًا حرفًا وقصةً قصة.' : 'Ich bin Jamal, dein Begleiter auf der Arabisch-Reise. Deutsch ist unsere Brücke, Arabisch unser Ziel – Buchstabe für Buchstabe.'}</p>
          <div className="hero__actions">
            <a className="button button--primary button--adventure" href="#worlds">{ar ? 'ابدأ المغامرة' : 'Abenteuer starten'}</a>
            <Link className="button button--secondary" to="/worlds/letters">{ar ? 'قابل الحروف' : 'Buchstaben treffen'}</Link>
          </div>
          <ul className="trust-list" aria-label={ar ? 'مبادئ المنتج' : 'Produktprinzipien'}>
            <li>٢٨ {ar ? 'حرفًا' : 'Buchstaben'}</li>
            <li>7 {ar ? 'عوالم لاكتشافها' : 'Welten zu entdecken'}</li>
            <li>{ar ? 'بلا حساب طفل' : 'Kein Kinderkonto'}</li>
          </ul>
          <div className="progress-strip" aria-label={ar ? 'تقدمك' : 'Dein Fortschritt'}>
            <span className="progress-strip__stars" aria-hidden="true">★</span>
            <span>{ar ? `اكتشفت ${discovered} من ٢٨ حرفًا` : `${discovered} von 28 Buchstaben entdeckt`}</span>
            <progress max={28} value={discovered} aria-label={ar ? 'تقدم الحروف' : 'Buchstabenfortschritt'} />
            <Link to="/worlds/letters">{ar ? 'أكمل من هنا' : 'Hier weiterlernen'}</Link>
          </div>
        </div>
        <div className="hero__art"><img className="hero__illustration" src={heroImage} alt={ar ? "جمول ورامي في عالم الحروف" : "Jamal und Rami in der Buchstabenwelt"} />
          <div className="rami-badge">
            <Mascot label={ar ? 'رامي، مساعدك الصغير' : 'Rami, dein kleiner Helfer'} />
            <p>{ar ? 'ورامي يساعدك بالتلميحات!' : 'Und Rami hilft dir mit Tipps!'}</p>
          </div>
          <span className="floating-letter floating-letter--one" aria-hidden="true">أ</span>
          <span className="floating-letter floating-letter--two" aria-hidden="true">ب</span>
          <span className="floating-letter floating-letter--three" aria-hidden="true">ت</span>
        </div>
      </section>
      <section className="section level-section" aria-labelledby="level-title">
        <div className="section-heading">
          <p className="eyebrow">{ar ? 'طَرِيقُكَ · DEIN WEG' : 'طَرِيقُكَ · Dein Weg'}</p>
          <h2 id="level-title">{ar ? 'ثلاثة طرق، رحلة واحدة' : 'Drei Wege, eine Reise'}</h2>
          <p>{ar ? 'السن دليل فقط. انتقل بحرية إلى الطريق المناسب لقدرتك اليوم.' : 'Das Alter ist nur eine Orientierung. Wechsle frei zum Weg, der heute zu dir passt.'}</p>
        </div>
        <div className="level-grid" role="group" aria-label={t.levelLabel}>
          {levels.map((item) => (
            <button key={item.id} type="button" className="level-card" data-active={item.id === level} aria-pressed={item.id === level} onClick={() => setLevel(item.id)}>
              <span className="level-card__age">{item.age[locale]}</span><strong>{item.name[locale]}</strong>
              <span>{item.promise[locale]}</span>
              <span className="level-card__focus">{item.focus.map((f) => f[locale]).join(' · ')}</span>
            </button>
          ))}
        </div>
        <p className="live-note" aria-live="polite">{ar ? `طريقك الحالي: ${activeLevel.name.ar}` : `Dein aktueller Weg: ${activeLevel.name.de}`}</p>
      </section>
      <section className="section" id="worlds" tabIndex={-1} aria-labelledby="worlds-title">
        <div className="section-heading">
          <p className="eyebrow">{ar ? 'أَقْسَامُ حُرُوفِي · UNSERE LERNBEREICHE' : 'أَقْسَامُ حُرُوفِي · Unsere Lernbereiche'}</p>
          <h2 id="worlds-title">{ar ? 'إلى أين نسافر اليوم؟' : 'Wohin reisen wir heute?'}</h2>
          <p>{ar ? 'سبعة عوالم، كل عالم له هدف واضح ونشاط حقيقي يُبنى في مرحلته المعلنة.' : 'Sieben Welten – jede mit klarem Ziel und echter Aktivität in ihrer angegebenen Phase.'}</p>
        </div>
        <div className="world-grid">
          {worlds.map((world) => (
            <Link key={world.id} className={`world-card world-card--${world.accent}`} to={`/worlds/${world.id}`}>
              <span className={`world-card__glyph world-card__art world-card__art--${world.id}`} style={{backgroundImage:`url(${worldsImage})`}} aria-hidden="true" />
              <span className="world-card__body">
                <strong>{world.title[locale]}</strong>
                <span className="world-card__dual" lang={ar ? 'de' : 'ar'} dir={ar ? 'ltr' : 'rtl'}>{world.title[ar ? 'de' : 'ar']}</span>
                <span>{world.description[locale]}</span>
                <small>{world.id === 'letters' ? (ar ? `★ ${discovered}/٢٨ حرفًا مكتشفًا` : `★ ${discovered}/28 Buchstaben entdeckt`) : `${t.phase} ${world.phase} · ${world.levels.map((id) => levels.find((i) => i.id === id)?.name[locale]).join(' · ')}`}</small>
              </span>
              <span className="world-card__arrow" aria-hidden="true">{ar ? '←' : '→'}</span>
            </Link>
          ))}
        </div>
      </section>
      <section className="section progression" aria-labelledby="progression-title">
        <div className="section-heading">
          <p className="eyebrow">{ar ? 'من الصوت إلى الفهم' : 'Vom Klang zum Verstehen'}</p>
          <h2 id="progression-title">{ar ? 'كيف تنمو القراءة؟' : 'Wie wächst das Lesen?'}</h2>
        </div>
        <ol className="progression-list">{progression.map((step, i) => <li key={step.ar}><span>{i + 1}</span>{step[locale]}</li>)}</ol>
      </section>
    </>
  );
}
