import { Link } from 'react-router-dom';
import { ArrowRight, Check } from './Icons';

const dateLabel = (value) =>
  value ? new Date(value).toLocaleDateString('fr-FR', { day: '2-digit', month: 'long', year: 'numeric' }) : null;

const money = (value) => new Intl.NumberFormat('fr-FR').format(value).replace(/\u202f/g, ' ');

/**
 * Panneau « parcours » du compte de démonstration.
 *
 * Il ne raconte pas une promesse : il pointe vers les pages réelles du
 * collector terminé (collector → photos → album public), pour qu'un visiteur
 * voie le travail fini en deux clics.
 */
export function DemoTour({ done }) {
  if (!done) return null;

  const steps = [
    {
      n: '01',
      title: 'Décrire le mariage',
      text: [
        `« ${done.title} »`,
        done.eventDate ? dateLabel(done.eventDate) : null,
        done.location,
      ]
        .filter(Boolean)
        .join(' · '),
      to: `/collecteur/${done.id}`,
      cta: 'Voir le collector',
    },
    {
      n: '02',
      title: `Régler ${money(done.amount)} FCFA`,
      text: 'Une seule fois, via SasPay. L’album s’active dès la confirmation.',
      to: `/collecteur/${done.id}`,
      cta: 'Voir le collector',
    },
    {
      n: '03',
      title: 'Les invités déposent',
      text: `${done.photoCount} photo${done.photoCount === 1 ? '' : 's'} arrivée${done.photoCount === 1 ? '' : 's'} par le lien privé.`,
      to: `/collecteur/${done.id}`,
      cta: 'Voir les photos',
    },
    {
      n: '04',
      title: 'L’album final',
      text: 'La galerie complète, telle que les invités l’ouvrent.',
      to: `/album/${done.slug}`,
      cta: 'Ouvrir l’album',
    },
  ];

  return (
    <section className="mt-8 overflow-hidden rounded-[26px] bg-ink text-ivory shadow-lift">
      <div className="border-b border-ivory/10 px-6 py-6 sm:px-8">
        <p className="eyebrow text-gold">Compte de démonstration</p>
        <h2 className="display mt-2 text-[24px] leading-tight sm:text-[30px]">
          Le parcours d’un collector, terminé.
        </h2>
        <p className="mt-2 max-w-[560px] text-[12.5px] leading-relaxed text-ivory/70">
          Ce que vous voyez ci-dessous est un vrai collector créé dans SmaAlbum, avec ses photos.
          Chaque étape ouvre la page correspondante.
        </p>
      </div>

      <ol className="grid gap-px bg-ivory/10 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step) => (
          <li key={step.n} className="flex flex-col bg-ink px-5 py-5 sm:px-6 sm:py-6">
            <div className="flex items-center justify-between">
              <span className="display text-[26px] leading-none text-gold">{step.n}</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-ivory/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-ivory/70">
                <Check className="h-3 w-3 text-gold" /> Fait
              </span>
            </div>
            <p className="display mt-4 text-[18px] leading-tight">{step.title}</p>
            <p className="mt-1.5 text-[11.5px] leading-relaxed text-ivory/65">{step.text}</p>
            <Link
              to={step.to}
              className="mt-auto inline-flex items-center gap-1.5 pt-4 pb-1 text-[12px] font-semibold text-gold transition-colors hover:text-gold-soft"
            >
              {step.cta} <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </li>
        ))}
      </ol>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ivory/10 px-6 py-4 sm:px-8">
        <p className="text-[11.5px] text-ivory/60">
          Lecture seule : la démo ne crée rien et ne paie rien.
        </p>
        <Link to="/inscription" className="btn-gold h-9 px-4 text-[12px]">
          Créer mon collector <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </section>
  );
}
