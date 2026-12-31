import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import type { Dictionary } from '../utils/i18n';
import { t } from '../utils/i18n';

interface Props {
  dict: Dictionary;
}

export function WholesalePage({ dict }: Props) {
  const [params] = useSearchParams();
  const sku = params.get('sku') ?? '';
  const [company, setCompany] = useState('');
  const [contact, setContact] = useState('');
  const [notes, setNotes] = useState(sku ? `Interested in bulk/case pricing for ${sku}` : '');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="container section">
      <div className="section-header">
        <h1 className="section-title">{t(dict, 'wholesaleTitle')}</h1>
        <p className="section-subtitle">{t(dict, 'wholesaleSubtitle')}</p>
      </div>

      <form className="card card-body" onSubmit={handleSubmit}>
        <input
          type="text"
          required
          className="field-input"
          placeholder={t(dict, 'wholesaleCompany')}
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />
        <input
          type="text"
          required
          className="field-input"
          placeholder={t(dict, 'wholesaleContact')}
          value={contact}
          onChange={(e) => setContact(e.target.value)}
        />
        <textarea
          rows={4}
          className="field-textarea"
          placeholder={t(dict, 'wholesaleNotes')}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
        <button type="submit" className="btn btn-primary">
          {t(dict, 'wholesaleSubmit')}
        </button>
        {submitted && <div className="grade-tag">{t(dict, 'wholesaleSuccess')}</div>}
      </form>
    </main>
  );
}
