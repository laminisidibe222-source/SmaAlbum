import { Link, useSearchParams } from 'react-router-dom';
import { AuthLayout } from '../components/AuthLayout';
import { Check } from '../components/Icons';

export default function PaymentReturnPage() {
  const [params] = useSearchParams();
  const reference = params.get('ref');

  return (
    <AuthLayout quote="Le collector s’ouvre dès que le paiement est confirmé. Vos photos vous attendent.">
      <p className="eyebrow">Paiement</p>
      <h1 className="display mt-2 text-[32px] leading-tight">Merci, on vérifie le paiement.</h1>
      <p className="mt-3 text-[13px] leading-relaxed text-muted">
        SasPay nous confirme chaque paiement en quelques secondes. Ouvrez votre collector : s’il est activé, vous
        pouvez partager le lien tout de suite.
      </p>

      {reference && (
        <p className="mt-4 rounded-xl border border-line bg-paper px-3.5 py-2.5 text-[11.5px] text-muted">
          Référence : <span className="font-medium text-ink">{reference}</span>
        </p>
      )}

      <div className="mt-6 space-y-2.5">
        {['Paiement reçu par SasPay', 'Collector activé', 'Lien prêt à partager'].map((line) => (
          <p key={line} className="flex items-center gap-2 text-[12.5px] text-ink-soft">
            <span className="grid h-5 w-5 place-items-center rounded-full bg-[#eef3ec] text-[#4c6b4f]">
              <Check className="h-3 w-3" />
            </span>
            {line}
          </p>
        ))}
      </div>

      <Link to="/tableau-de-bord" className="btn-ink mt-7 w-full py-3.5">
        Ouvrir mes collecteurs
      </Link>

      <p className="mt-4 text-center text-[11.5px] text-muted">
        Le paiement n’apparaît pas ? Attendez une minute, puis rafraîchissez la page de votre collector.
      </p>
    </AuthLayout>
  );
}
