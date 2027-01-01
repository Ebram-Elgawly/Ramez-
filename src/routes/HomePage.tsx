import { Link } from 'react-router-dom';
import { copy, useApp } from '../app/AppContext';
import { Jamal, Mascot } from '../components/Mascot';
import { levels, progression, worlds } from '../data/content';
import { loadProgress } from '../learning/engine';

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
          <p className="eyebrow">{ar ? '🐪 رفيقك في رحلة تعلّم العربية · DEIN LERNABENTEUER' : '🐪 رفيقك في رحلة تعلّم العربية · Dein Lernabenteuer'}</p>
          <h1 id="hero-title">{ar ? <>مَرْحَبًا بِكَ يَا <span>بَطَلَ</span> الْعَرَبِيَّةِ!</> : <>Willkommen, <span>Champion</span> der arabischen Sprache!</>}</h1>
          <p className="hero__lead">{ar ? 'أنا جَمُول، صديقك في حروفي. هيا نكتشف الحروف ونلعب ونتعلّم معًا!' : 'Ich bin Jamal, dein Begleiter auf der Arabisch-Reise. Deutsch ist unsere Brücke, Arabisch unser Ziel – Buchstabe für Buchstabe.'}</p>
          <div className="hero__actions">
            <Link className="button button--primary button--adventure" to="/worlds/games-city/crocodile">{ar ? 'ابدأ المغامرة ←' : 'Abenteuer starten →'}</Link>
            <Link className="button button--secondary" to="/worlds/letters">{ar ? 'قابل الحروف' : 'Buchstaben treffen'}</Link>
          </div>
          <ul className="trust-list" aria-label={ar ? 'مبادئ المنتج' : 'Produktprinzipien'}>
            <li>٢٨ {ar ? 'حرفًا' : 'Buchstaben'}</li>
            <li>7 {ar ? 'عوالم لاكتشافها' : 'Welten zu entdecken'}</li>
            <li>{ar ? 'بلا حساب طفل' : 'Kein Kinderkonto'}</li>
          </ul>
          <ul className="home-trust" aria-label={ar ? 'وعد حروفي' : 'Unser Versprechen'}>
            <li><strong>⭐ {ar ? 'رحلتك مفتوحة' : 'Deine Reise ist offen'}</strong><span>{ar ? 'تعلّم على راحتك' : 'Lerne in deinem Tempo'}</span></li>
            <li><strong>🧭 {ar ? '١٠ أقسام' : '10 Bereiche'}</strong><span>{ar ? 'اختر أين نذهب' : 'Wähle, wohin wir gehen'}</span></li>
            <li><strong>🎈 {ar ? 'كل الأنشطة متاحة' : 'Alle Aktivitäten offen'}</strong><span>{ar ? 'استكشف بحرية' : 'Entdecke frei'}</span></li>
          </ul>
          <div className="progress-strip" aria-label={ar ? 'تقدمك' : 'Dein Fortschritt'}>
            <span className="progress-strip__stars" aria-hidden="true">★</span>
            <span>{ar ? `اكتشفت ${discovered} من ٢٨ حرفًا` : `${discovered} von 28 Buchstaben entdeckt`}</span>
            <progress max={28} value={discovered} aria-label={ar ? 'تقدم الحروف' : 'Buchstabenfortschritt'} />
            <Link to="/worlds/letters">{ar ? 'أكمل من هنا' : 'Hier weiterlernen'}</Link>
          </div>
          <Link className="next-step" to={discovered > 0 && discovered < 28 ? '/worlds/letters' : '/worlds/games-city/crocodile'}>
            <span className="next-step__icon" aria-hidden="true">{discovered > 0 && discovered < 28 ? '🔤' : '🐊'}</span>
            <span>
              <strong>{discovered > 0 && discovered < 28
                ? (ar ? 'خُطْوَتُكَ التَّالِيَةُ: أَكْمِلِ الْحُرُوفَ' : 'Dein nächster Schritt: Buchstaben weiter')
                : (ar ? 'خُطْوَتُكَ التَّالِيَةُ: صَيْدُ الْحُرُوفِ مَعَ التِّمْسَاحِ' : 'Dein nächster Schritt: Buchstabenjagd mit dem Krokodil')}</strong>
              <small>{ar ? 'خطوة واحدة واضحة · Ein klarer nächster Schritt' : 'Ein klarer nächster Schritt · خطوة واحدة واضحة'}</small>
            </span>
            <span className="next-step__go" aria-hidden="true">{ar ? '←' : '→'}</span>
          </Link>
          <ol className="journey" aria-label={ar ? 'خريطة رحلتك' : 'Deine Reisekarte'}>
            <li data-done={discovered > 0}>🔤 {ar ? 'الحروف' : 'Buchstaben'}</li>
            <li>🔊 {ar ? 'الأصوات' : 'Klänge'}</li>
            <li>📖 {ar ? 'القصص' : 'Geschichten'}</li>
            <li>🎈 {ar ? 'مدينة الألعاب' : 'Spielestadt'}</li>
          </ol>
        </div>
        <div className="hero__art">
          <Jamal label={ar ? 'جمول الجمل، رفيقك في رحلة تعلّم العربية' : 'Jamal das Kamel, dein Begleiter auf der Arabisch-Reise'} />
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
          <h2 id="worlds-title">{ar ? 'أقسام التعلّم' : 'Lernbereiche'}</h2>
          <p>{ar ? 'اختر القسم الذي تريد أن تبدأ منه. 🌟 هذه هي أقسام حروفي الرئيسية.' : 'Wähle den Bereich, mit dem du beginnen möchtest. 🌟 Das sind unsere Hauptbereiche.'}</p>
        </div>
        <div className="world-grid">
          {worlds.map((world, wi) => (
            <div className="rise-in">
            <Link className={`world-card world-card--${world.accent}`} to={`/worlds/${world.id}`}>
              <span className="world-card__glyph" aria-hidden="true">{world.glyph}</span>
              <span className="world-card__body">
                <strong>{world.title[locale]}</strong>
                <span className="world-card__dual" lang={ar ? 'de' : 'ar'} dir={ar ? 'ltr' : 'rtl'}>{world.title[ar ? 'de' : 'ar']}</span>
                <span>{world.description[locale]}</span>
                <small>{world.id === 'letters' ? (ar ? `★ ${discovered}/٢٨ حرفًا مكتشفًا` : `★ ${discovered}/28 Buchstaben entdeckt`) : `${t.phase} ${world.phase} · ${world.levels.map((id) => levels.find((i) => i.id === id)?.name[locale]).join(' · ')}`}</small>
              </span>
              <span className="world-card__arrow" aria-hidden="true">{ar ? '←' : '→'}</span>
            </Link>
            </div>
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
