import { Link } from 'react-router-dom';
import { useApp } from '../app/AppContext';

export function NotFoundPage() {
  const { locale } = useApp();
  return (
    <section className="not-found" aria-labelledby="not-found-title">
      <span aria-hidden="true">؟</span>
      <h1 id="not-found-title">{locale === 'ar' ? 'هذا الطريق غير موجود بعد' : 'Dieser Weg existiert noch nicht'}</h1>
      <p>{locale === 'ar' ? 'لا بأس، خريطة العوالم قريبة.' : 'Kein Problem, die Weltenkarte ist ganz nah.'}</p>
      <Link className="button button--primary" to="/">{locale === 'ar' ? 'عودة إلى الرئيسية' : 'Zur Startseite'}</Link>
    </section>
  );
}
