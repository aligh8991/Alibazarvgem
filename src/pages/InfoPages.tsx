import type { Dictionary } from '../utils/i18n';
import { t } from '../utils/i18n';

export function AboutPage({ dict }: { dict: Dictionary }) {
  return (
    <main className="container section">
      <div className="card card-body">
        <h1 className="section-title">{t(dict, 'aboutTitle')}</h1>
        <p className="card-desc">
          Direct sourcing from Iranian harvest regions (Qaenat, Rudbar, Rafsanjan, Bam) with batch
          traceability and future readiness for vetted third-party sellers.
        </p>
      </div>
    </main>
  );
}

export function PoliciesPage({ dict }: { dict: Dictionary }) {
  return (
    <main className="container section">
      <div className="card card-body">
        <h1 className="section-title">{t(dict, 'policiesTitle')}</h1>
        <p className="card-desc">
          Nationwide Iran shipping, sealed-pack inspection before opening for returns, and server-side
          PSP payment verification prior to e-NAMAD launch.
        </p>
      </div>
    </main>
  );
}
