import type { Dictionary } from '../utils/i18n';
import { t } from '../utils/i18n';

export function AboutPage({ dict }: { dict: Dictionary }) {
  return (
    <main className="container section">
      <div className="card card-body">
        <h1 className="section-title">{t(dict, 'aboutTitle')}</h1>
        <p className="card-desc">{t(dict, 'aboutBody')}</p>
      </div>
    </main>
  );
}

export function PoliciesPage({ dict }: { dict: Dictionary }) {
  return (
    <main className="container section">
      <div className="card card-body">
        <h1 className="section-title">{t(dict, 'policiesTitle')}</h1>
        <p className="card-desc">{t(dict, 'policiesBody')}</p>
      </div>
    </main>
  );
}
