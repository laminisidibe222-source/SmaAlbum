import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { Alert, Field, Spinner } from '../components/ui';
import { ArrowRight, Check, Lock, Shield } from '../components/Icons';
import { api, PRICE_FCFA } from '../lib/api';

const money = (value) => new Intl.NumberFormat('fr-FR').format(value).replace(/\u202f/g, ' ');

export default function NewCollectorPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', coupleNames: '', eventDate: '', location: '', note: '' });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const update = (key) => (event) => setForm((f) => ({ ...f, [key]: event.target.value }));

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    if (form.title.trim().length < 3) {
      setError('Donnez un nom au collector (3 caractères minimum).');
      return;
    }
    setBusy(true);
    try {
      const { collector } = await api.createCollector({
        title: form.title.trim(),
        coupleNames: form.coupleNames.trim(),
        eventDate: form.eventDate || null,
        location: form.location.trim(),
        note: form.note.trim(),
      });
      navigate(`/collecteur/${collector.id}`, { replace: true });
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <AppShell>
      <div className="grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:gap-14">
        <div>
          <p className="eyebrow">Nouveau mariage</p>
          <h1 className="display mt-2 text-[32px] leading-tight sm:text-[38px]">Quel mariage fêtons-nous ?</h1>
          <p className="mt-2 max-w-[430px] text-[13px] leading-relaxed text-muted">
            Ces informations apparaîtront sur la page que vos invités ouvriront pour déposer leurs photos.
          </p>

          <form onSubmit={submit} className="mt-8 space-y-4">
            {error && <Alert>{error}</Alert>}

            <Field label="Nom du collector" hint="Par exemple : Mariage Awa & Lamine.">
              <input
                className="field"
                required
                maxLength={160}
                placeholder="Mariage Awa & Lamine"
                value={form.title}
                onChange={update('title')}
              />
            </Field>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Les mariés (optionnel)">
                <input className="field" maxLength={160} placeholder="Awa & Lamine" value={form.coupleNames} onChange={update('coupleNames')} />
              </Field>
              <Field label="Date du mariage">
                <input className="field" type="date" value={form.eventDate} onChange={update('eventDate')} />
              </Field>
            </div>

            <Field label="Lieu">
              <input className="field" maxLength={160} placeholder="Dakar, Sénégal" value={form.location} onChange={update('location')} />
            </Field>

            <Field label="Un mot pour vos invités (optionnel)">
              <textarea
                className="field h-auto min-h-[92px] py-3"
                maxLength={400}
                placeholder="Merci de partager avec nous les photos que vous prendrez ce jour-là."
                value={form.note}
                onChange={update('note')}
              />
            </Field>

            <button type="submit" className="btn-ink w-full py-3.5 sm:w-auto sm:px-8" disabled={busy}>
              {busy ? <Spinner /> : null}
              {busy ? 'Création…' : 'Continuer vers le paiement'}
              {!busy && <ArrowRight className="h-4 w-4" />}
            </button>
          </form>
        </div>

        <aside className="lg:pt-12">
          <div className="rounded-[22px] border border-line bg-paper p-6 shadow-card">
            <div className="flex items-center justify-between">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-muted">À régler ensuite</p>
              <span className="pill"><Shield className="h-3.5 w-3.5 text-gold" /> SasPay</span>
            </div>
            <p className="display mt-3 text-[40px] leading-none">
              {money(PRICE_FCFA)} <span className="font-sans text-[13px] font-medium text-muted">FCFA</span>
            </p>
            <p className="mt-1 text-[11.5px] text-muted">Paiement unique, par mariage.</p>

            <div className="mt-5 space-y-2 border-t border-line/70 pt-4">
              {[
                'Collector privé et lien partageable',
                'Jusqu’à 400 photos, invités illimités',
                'Aucun abonnement, aucune publicité',
              ].map((line) => (
                <p key={line} className="flex items-start gap-2 text-[12px] leading-snug text-ink-soft">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" /> {line}
                </p>
              ))}
            </div>

            <div className="mt-5 flex items-start gap-2 rounded-xl bg-blush/50 px-3.5 py-3">
              <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
              <p className="text-[11px] leading-relaxed text-ink-soft">
                Le collector n’existe qu’une fois le paiement confirmé. Rien n’est prélevé sans votre accord.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </AppShell>
  );
}
