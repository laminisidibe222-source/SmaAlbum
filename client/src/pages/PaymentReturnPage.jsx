import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AuthLayout } from '../components/AuthLayout';
import { Check, Lock } from '../components/Icons';
import { Spinner } from '../components/ui';
import { api } from '../lib/api';

export default function PaymentReturnPage() {
  const [params] = useSearchParams();
  const reference = params.get('ref');
  const [state, setState] = useState('checking'); // checking | paid | pending | demo | unknown

  useEffect(() => {
    if (!reference) {
      setState('unknown');
      return;
    }
    let alive = true;
    let tries = 0;

    const check = async () => {
      try {
        const result = await api.reconcile(reference);
        if (!alive) return;
        if (result.status === 'paid') return setState('paid');
        if (result.demo) return setState('demo');
        tries += 1;
        if (tries < 6) {
          setTimeout(check, 2500);
          return;
        }
        setState('pending');
      } catch {
        if (alive) setState('pending');
      }
    };

    check();
    return () => {
      alive = false;
    };
  }, [reference]);

  const copy = {
    checking: {
      title: 'On vérifie le paiement.',
      text: 'SasPay confirme chaque paiement en quelques secondes. Vous pouvez laisser cette page ouverte.',
    },
    paid: {
      title: 'Paiement confirmé.',
      text: 'Votre collector est ouvert. Partagez le lien avec vos invités : leurs photos arriveront ici.',
    },
    pending: {
      title: 'Paiement en cours de confirmation.',
      text: 'SasPay n’a pas encore confirmé la transaction. Ouvrez votre collector dans une minute : s’il est activé, vous pouvez partager le lien.',
    },
    demo: {
      title: 'Paiement de démonstration.',
      text: 'SasPay n’est pas configuré sur cette installation : aucun montant n’a été prélevé. Activez le collector depuis sa page pour tester le parcours.',
    },
    unknown: {
      title: 'Retour de paiement.',
      text: 'Aucune référence de paiement dans l’adresse. Ouvrez vos collecteurs pour voir leur état.',
    },
  }[state];

  return (
    <AuthLayout quote="Le collector s’ouvre dès que le paiement est confirmé. Vos photos vous attendent.">
      <p className="eyebrow">Paiement</p>
      <h1 className="display mt-2 text-[32px] leading-tight">{copy.title}</h1>
      <p className="mt-3 text-[13px] leading-relaxed text-muted">{copy.text}</p>

      {reference && (
        <p className="mt-4 rounded-xl border border-line bg-paper px-3.5 py-2.5 text-[11.5px] text-muted">
          Référence : <span className="font-medium text-ink">{reference}</span>
        </p>
      )}

      <div className="mt-6 space-y-2.5">
        {[
          { label: 'Paiement reçu par SasPay', done: state === 'paid' },
          { label: 'Collector activé', done: state === 'paid' },
          { label: 'Lien prêt à partager', done: state === 'paid' },
        ].map((line) => (
          <p key={line.label} className="flex items-center gap-2 text-[12.5px] text-ink-soft">
            <span
              className={`grid h-5 w-5 place-items-center rounded-full ${
                line.done ? 'bg-[#eef3ec] text-[#4c6b4f]' : 'bg-blush text-gold'
              }`}
            >
              {line.done ? <Check className="h-3 w-3" /> : <Lock className="h-2.5 w-2.5" />}
            </span>
            {line.label}
          </p>
        ))}
      </div>

      <Link to="/tableau-de-bord" className="btn-ink mt-7 w-full py-3.5">
        {state === 'checking' ? <Spinner /> : null}
        {state === 'checking' ? 'Vérification…' : 'Ouvrir mes collecteurs'}
      </Link>

      {state === 'pending' && (
        <p className="mt-4 text-center text-[11.5px] text-muted">
          Le paiement n’apparaît pas encore ? Patientez une minute, puis rafraîchissez la page de votre collector.
        </p>
      )}
    </AuthLayout>
  );
}
