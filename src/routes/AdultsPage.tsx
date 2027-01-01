import { Link } from 'react-router-dom';
import { useApp } from '../app/AppContext';

export function AdultsPage() {
  const { locale } = useApp();
  const ar = locale === 'ar';
  const cards = ar
    ? [
        ['للمعلمين', 'أدوات فصل منفصلة عن تجربة الطفل، وأسماء جلسة فقط لا تُرسل إلى خادم.'],
        ['للأهالي', 'مسار واضح من الحرف إلى القصة، مع صوت ونص وخيارات راحة للحركة وحجم النص.'],
        ['الخصوصية', 'لا حسابات أطفال، لا تحليلات، لا صور سحابية، ولا بيانات شخصية في Phase 1.'],
        ['الحالة الحالية', 'الأساس والتصميم والمسارات جاهزة للمراجعة؛ الأنشطة الكاملة تأتي في المراحل التالية بموافقة المالك.'],
      ]
    : [
        ['Für Lehrkräfte', 'Klassenwerkzeuge getrennt vom Kinderbereich; Namen nur in der Sitzung und nie an einen Server.'],
        ['Für Eltern', 'Ein klarer Weg vom Buchstaben zur Geschichte, mit Ton, Text und Komfort-Einstellungen.'],
        ['Datenschutz', 'Keine Kinderkonten, kein Tracking, keine Cloud-Fotos und keine personenbezogenen Daten in Phase 1.'],
        ['Aktueller Stand', 'Fundament, Design und Routen sind zur Prüfung bereit; vollständige Aktivitäten folgen nach Freigabe.'],
      ];
  return (
    <article className="adults-page">
      <p className="eyebrow">{ar ? 'منطقة منفصلة وواضحة' : 'Bewusst getrennter Bereich'}</p>
      <h1>{ar ? 'للكبار الذين يرافقون الرحلة' : 'Für Erwachsene, die die Reise begleiten'}</h1>
      <p className="world-hero__lead">
        {ar ? 'RAMEZ مصمم للأطفال من 6 إلى 10 سنوات، والمعلمون والأهالي شركاء لا مراقبون داخل تجربة الطفل.' : 'RAMEZ ist für Kinder von 6 bis 10 Jahren gestaltet; Lehrkräfte und Eltern sind Partner, keine Beobachter im Kinderbereich.'}
      </p>
      <div className="adult-grid">
        {cards.map(([title, body]) => <section key={title} className="adult-card"><h2>{title}</h2><p>{body}</p></section>)}
      </div>
      <p><Link className="button button--secondary" to="/worlds/legacy-activities">{ar ? 'أدوات الفصل: عجلة الأسماء وكلمات من حروفي · Namensrad' : 'Klassenwerkzeuge: Namensrad und Wörter aus Buchstaben'}</Link></p>
      <Link className="button button--primary" to="/">{ar ? 'عودة إلى رحلة الطفل' : 'Zurück zur Kinderreise'}</Link>
    </article>
  );
}
