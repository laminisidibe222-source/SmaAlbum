import { Link } from 'react-router-dom';
import { Footer } from '../components/Footer';
import { Logo } from '../components/Logo';
import { Photo } from '../components/Photo';
import { Tilt3D } from '../components/Tilt3D';
import { WhatsAppGlyph } from '../components/WhatsAppButton';
import { whatsappUrl, hasDirectWhatsApp } from '../lib/contact';
import { ArrowRight, Calendar, Check, Heart, Link as LinkIcon, Lock, Photo as PhotoIcon, Shield, Sparkle, Upload, Users } from '../components/Icons';

const marquee = [
  'Un lien pour tous les invités',
  'Photos en pleine résolution',
  'Privé par défaut',
  'Prêt en 5 minutes',
  'Une seule fois 5 000 FCFA',
  'Sans application',
];

const heroShots = [
  { src: '/images/ceremony.jpg', alt: 'Cérémonie civile' },
  { src: '/images/table.jpg', alt: 'Décor de table' },
  { src: '/images/bridesmaids.jpg', alt: 'Les demoiselles d’honneur' },
  { src: '/images/couple.jpg', alt: 'Les mariés' },
  { src: '/images/guests.jpg', alt: 'Les invités' },
  { src: '/images/hero.jpg', alt: 'Entrée des mariés' },
  { src: '/images/rings.jpg', alt: 'Les alliances' },
  { src: '/images/auth.jpg', alt: 'Bouquet de la mariée' },
];

const shell = 'px-4 sm:px-6 lg:px-10';
const h2 = 'text-[30px] font-medium leading-[1.06] tracking-[-0.035em] text-ink sm:text-[40px] lg:text-[46px]';
const lead = 'text-[13.5px] leading-relaxed text-ink/55';

function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#f7f7f5]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_0%,#ffffff_0%,#f7f7f5_45%,#ececea_100%)]" />
      <div className="pointer-events-none absolute -left-24 top-10 h-[420px] w-[420px] rounded-full bg-champagne/40 blur-[120px]" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-[380px] w-[380px] rounded-full bg-gold/15 blur-[120px]" />

      <div className="sc-hero-card relative w-full overflow-hidden">
        <header className="flex items-center justify-between gap-4 px-5 pt-5 sm:px-8 sm:pt-7">
          <Logo />

          <nav className="hidden items-center gap-7 lg:flex">
            {[
              { href: '#collector', label: 'Le collector' },
              { href: '#comment', label: 'Comment ça marche' },
              { href: '#tarif', label: 'Le tarif' },
              { href: '#faq', label: 'Questions' },
            ].map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-[12.5px] font-medium text-ink/75 transition-colors hover:text-ink"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              to="/connexion"
              aria-label="Se connecter"
              className="grid h-9 w-9 place-items-center rounded-full bg-ink/[0.06] text-ink transition-colors hover:bg-ink/[0.12]"
            >
              <Users className="h-[15px] w-[15px]" />
            </Link>
            <Link
              to="/demo"
              aria-label="Voir un collector terminé"
              className="grid h-9 w-9 place-items-center rounded-full bg-ink/[0.06] text-ink transition-colors hover:bg-ink/[0.12]"
            >
              <Sparkle className="h-[15px] w-[15px]" />
            </Link>
          </div>
        </header>

        <div className="relative px-5 pt-10 text-center sm:px-8 sm:pt-14 lg:pt-16">
          <h1 className="sc-hero-title mx-auto max-w-[22ch] text-[32px] font-medium leading-[1.04] tracking-[-0.035em] sm:text-[46px] lg:text-[62px]">
            Un endroit pour réunir vos plus beaux souvenirs.
          </h1>
        </div>

        <div className="relative mt-10 sm:mt-12 lg:mt-14">
          <span className="sc-handle sc-handle--blue">@awa &amp; lamine</span>
          <span className="sc-handle sc-handle--green">@247 photos</span>

          <div className="fan pb-6 pt-6">
            {heroShots.map((shot) => (
              <figure
                className="fan-card"
                key={shot.src}
                role="img"
                aria-label={shot.alt}
                style={{ backgroundImage: `url(${shot.src})` }}
              />
            ))}
          </div>
        </div>

        <div className="relative z-10 mx-auto max-w-[560px] px-5 pb-10 pt-4 text-center sm:pb-14">
          <p className="mx-auto max-w-[430px] text-[13px] leading-relaxed text-ink/60">
            Chaque invité dépose ses photos dans un même album privé. Les mariés les retrouvent en pleine
            résolution, sans application à installer.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:flex-nowrap">
            <Link to="/inscription" className="btn-ink h-11 px-6 text-[12.5px]">
              Créer mon collector — 5 000 FCFA
            </Link>
            <Link
              to="/demo"
              className="inline-flex h-11 items-center justify-center rounded-full bg-ink/[0.06] px-6 text-[12.5px] font-semibold text-ink transition-colors hover:bg-ink/[0.12]"
            >
              Voir un collector terminé
            </Link>
          </div>

          <p className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11px] text-ink/45">
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-3 w-3 text-gold" /> Une seule fois 5 000 FCFA
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Lock className="h-3 w-3 text-gold" /> Privé par défaut
            </span>
            {hasDirectWhatsApp && (
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 underline decoration-ink/20 underline-offset-4 hover:text-ink"
              >
                <WhatsAppGlyph className="h-3 w-3" /> Poser une question
              </a>
            )}
          </p>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  return (
    <div className="border-y border-ink/[0.06] bg-[#f2f2f0] py-4">
      <div className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
        <div className="flex shrink-0 animate-marquee items-center gap-10 pr-10">
          {[...marquee, ...marquee].map((item, i) => (
            <span key={`${item}-${i}`} className="flex items-center gap-10 whitespace-nowrap text-[11px] uppercase tracking-[0.18em] text-ink/45">
              {item}
              <span className="text-gold">✳</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function Overview() {
  const pillars = [
    {
      step: '01',
      title: 'Vous ouvrez le collector',
      text: 'Un nom, une date, un lieu. Le collector est prêt en cinq minutes.',
    },
    {
      step: '02',
      title: 'Vos invités déposent',
      text: 'Un lien à partager. Pas de compte, pas d’application, pas de dossier partagé.',
    },
    {
      step: '03',
      title: 'Tout reste au même endroit',
      text: 'Les photos arrivent dans un album privé, à vous, téléchargeables.',
    },
  ];

  return (
    <section id="apercu" className="relative overflow-hidden bg-white">
      <div className={`${shell} grid gap-10 py-16 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14 lg:py-24`}>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-ink/35">Ce que fait SmaAlbum</p>
          <h2 className={`${h2} mt-4 max-w-[560px]`}>
            Un collector photo, pas un dossier partagé.
          </h2>
          <p className={`${lead} mt-5 max-w-[460px]`}>
            Au mariage, les photos finissent sur dix téléphones différents. SmaAlbum leur donne une seule
            adresse : un collector privé où chacun dépose ce qu’il a pris, et où vous retrouvez tout.
          </p>

          <div className="mt-8 space-y-0 divide-y divide-ink/[0.07] border-y border-ink/[0.07]">
            {pillars.map((p) => (
              <div key={p.step} className="flex items-baseline gap-4 py-4">
                <span className="text-[12px] font-semibold tracking-[0.08em] text-gold">{p.step}</span>
                <div>
                  <p className="text-[13.5px] font-semibold text-ink">{p.title}</p>
                  <p className="mt-0.5 text-[12.5px] leading-relaxed text-ink/50">{p.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] uppercase tracking-[0.14em] text-ink/40">
            <span>Album privé</span>
            <span className="text-gold">·</span>
            <span>Invités sans compte</span>
            <span className="text-gold">·</span>
            <span>5 000 FCFA une fois</span>
          </div>
        </div>

        <Tilt3D className="relative" max={9} radius={24}>
          <Photo
            src="/images/guests.jpg"
            alt="Invités sénégalais en boubous colorés pendant la réception"
            className="h-[300px] rounded-[26px] border border-ink/[0.06] sm:h-[380px] lg:h-[460px]"
            overlay
            imgClassName="transition-transform duration-[1400ms] hover:scale-[1.04]"
          >
            <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/80">Le jour J</p>
                <p className="mt-1 text-[20px] font-medium leading-tight tracking-[-0.02em] text-white">Ce que vos invités voient.</p>
              </div>
              <span className="rounded-full bg-ink/60 px-3 py-1 text-[10px] font-medium text-white backdrop-blur">
                38 invités · 247 photos
              </span>
            </div>
          </Photo>

          <div className="absolute left-4 top-4 z-10 hidden depth-2 sm:block">
            <span className="inline-flex rounded-full bg-white/90 px-3 py-1.5 text-[10.5px] font-medium text-ink shadow-card backdrop-blur">
              <span className="mr-1.5 text-gold">●</span> Dépôt en 3 gestes
            </span>
          </div>
        </Tilt3D>
      </div>
    </section>
  );
}

function CollectorSection() {
  const features = [
    { icon: LinkIcon, title: 'Un lien, un mot de passe', text: 'Vos invités ouvrent l’album depuis n’importe quel téléphone.' },
    { icon: Upload, title: 'Dépôt en trois gestes', text: 'Ils choisissent leurs photos, elles sont compressées puis envoyées.' },
    { icon: Shield, title: 'Privé par défaut', text: 'Rien n’est public : seul le lien du collector donne accès.' },
  ];

  return (
    <section id="collector" className="bg-[#f7f7f5]">
      <div className={`${shell} grid items-start gap-10 py-16 sm:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:py-24`}>
        <div className="lg:sticky lg:top-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-ink/35">Le collector</p>
          <h2 className={`${h2} mt-4`}>
            Un seul endroit pour toutes les photos.
          </h2>
          <p className={`${lead} mt-5 max-w-[450px]`}>
            Vous créez le collector, vous partagez le lien sur le groupe WhatsApp de la famille, et chacun
            dépose ses photos. Pas de dossiers, pas de « envoie-moi ça sur mon téléphone », pas de photos perdues.
          </p>

          <ul className="mt-8 space-y-4">
            {features.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-3.5">
                <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-ink shadow-[0_10px_24px_-16px_rgba(0,0,0,0.4)]">
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[13.5px] font-semibold text-ink">{title}</p>
                  <p className="mt-0.5 text-[12.5px] leading-relaxed text-ink/50">{text}</p>
                </div>
              </li>
            ))}
          </ul>

          <Link to="/inscription" className="btn-ink mt-9 h-11 px-6 text-[12.5px]">
            Ouvrir mon collector <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <Tilt3D className="overflow-hidden rounded-[26px] border border-ink/[0.06] bg-white shadow-card" max={8} radius={22}>
          <div className="flex items-center justify-between border-b border-ink/[0.07] px-5 py-4">
            <div className="flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-[11px] font-semibold text-white">AL</span>
              <div>
                <p className="text-[12.5px] font-semibold leading-tight">Awa & Lamine</p>
                <p className="text-[11px] text-ink/45">smaalbum.app/awa-lamine</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-ink/[0.05] px-2.5 py-1 text-[10.5px] font-medium text-ink/65">
              <Users className="h-3 w-3" /> 38 invités
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 p-3">
            <Photo src="/images/ceremony.jpg" alt="Cérémonie de mariage" className="col-span-2 h-44 rounded-[16px]" />
            <Photo src="/images/bridesmaids.jpg" alt="Demoiselles d’honneur" className="h-44 rounded-[16px]" />
            <Photo src="/images/rings.jpg" alt="Alliances sur un textile bogolan" className="h-28 rounded-[16px]" />
            <div className="col-span-2 grid place-items-center rounded-[16px] border border-dashed border-ink/10 bg-[#fafafa]">
              <div className="text-center">
                <Upload className="mx-auto h-5 w-5 text-gold" />
                <p className="mt-2 text-[11.5px] font-medium text-ink/60">Déposez vos photos ici</p>
                <p className="text-[10.5px] text-ink/40">JPEG · PNG · jusqu’à 400 photos</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink/[0.07] px-5 py-4">
            <span className="text-[11.5px] text-ink/45">247 photos · 2,1 Go</span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eef3ec] px-2.5 py-1 text-[10.5px] font-semibold text-[#4c6b4f]">
              <Check className="h-3 w-3" /> Album actif
            </span>
          </div>
        </Tilt3D>
      </div>
    </section>
  );
}

function Gallery() {
  const shots = [
    { src: '/images/ceremony.jpg', label: 'La cérémonie', span: 'col-span-2 md:col-span-2', h: 'h-[210px] md:h-[340px]' },
    { src: '/images/couple.jpg', label: 'Les mariés', span: '', h: 'h-[210px] md:h-[340px]' },
    { src: '/images/bridesmaids.jpg', label: 'Les demoiselles', span: '', h: 'h-[210px] md:h-[340px]' },
    { src: '/images/rings.jpg', label: 'Les alliances', span: '', h: 'h-[160px] md:h-[200px]' },
    { src: '/images/guests.jpg', label: 'La fête', span: '', h: 'h-[160px] md:h-[200px]' },
    { src: '/images/table.jpg', label: 'La table', span: '', h: 'h-[160px] md:h-[200px]' },
  ];

  return (
    <section id="galerie" className="bg-white">
      <div className={`${shell} py-16 sm:py-20 lg:py-24`}>
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-ink/35">Les moments</p>
            <h2 className={`${h2} mt-4`}>
              Des moments, pas des fichiers.
            </h2>
          </div>
          <div className="max-w-[280px]">
            <p className="text-[12.5px] leading-relaxed text-ink/50">
              Cérémonie, préparatifs, danse, détails de table : chaque invité photographie une part de la
              journée. Le collector les rassemble.
            </p>
            <Link to="/inscription" className="mt-3 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-ink underline decoration-ink/20 underline-offset-4 hover:decoration-ink">
              Ouvrir mon collector <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="mt-9 grid grid-cols-2 gap-2.5 sm:gap-3 md:grid-cols-4">
          {shots.map((shot, index) => (
            <Photo
              key={shot.src}
              src={shot.src}
              alt={shot.label}
              className={`${shot.span} ${shot.h} rounded-[20px] border border-ink/[0.05]`}
              overlay
              imgClassName="transition-transform duration-[1600ms] ease-out hover:scale-[1.05]"
            >
              <div className="absolute inset-x-3 bottom-3 flex items-center justify-between">
                <span className="text-[10.5px] font-medium uppercase tracking-[0.14em] text-white/85">{shot.label}</span>
                <span className="text-[10px] text-white/50">{String(index + 1).padStart(2, '0')}</span>
              </div>
            </Photo>
          ))}

          <div className="flex h-[160px] flex-col justify-between rounded-[20px] border border-ink/[0.06] bg-[#f7f7f5] p-4 md:h-[200px]">
            <Heart className="h-4 w-4 text-gold" />
            <p className="text-[14.5px] font-medium leading-snug tracking-[-0.01em] text-ink">
              « Chaque invité a vu un moment que nous avons raté. »
            </p>
            <div className="flex items-center justify-between">
              <span className="text-[9.5px] uppercase tracking-[0.14em] text-ink/40">Awa & Lamine · Dakar</span>
              <Link to="/inscription" aria-label="Créer mon collector" className="grid h-7 w-7 place-items-center rounded-full bg-ink text-white">
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Steps() {
  const steps = [
    { n: '01', icon: Users, photo: '/images/rings.jpg', title: 'Créez votre compte', text: 'Nom, email, mot de passe. Vous êtes dans votre espace en une minute.' },
    { n: '02', icon: Calendar, photo: '/images/table.jpg', title: 'Décrivez le mariage', text: 'Les prénoms, la date, la ville. Puis le paiement de 5 000 FCFA qui ouvre le collector.' },
    { n: '03', icon: PhotoIcon, photo: '/images/bridesmaids.jpg', title: 'Partagez le lien', text: 'Vos invités déposent leurs photos. Vous les retrouvez toutes, en un seul album.' },
  ];

  return (
    <section id="comment" className="border-y border-ink/[0.06] bg-[#f7f7f5]">
      <div className={`${shell} py-16 sm:py-20 lg:py-24`}>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-ink/35">Comment ça marche</p>
            <h2 className={`${h2} mt-4 max-w-[560px]`}>
              Trois étapes, et le collector est ouvert.
            </h2>
          </div>
          <p className="max-w-[270px] text-[12.5px] leading-relaxed text-ink/50">
            Le paiement vient avant la création : c’est ce qui permet de garder l’album privé, sans publicité.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {steps.map(({ n, icon: Icon, photo, title, text }) => (
            <article key={n} className="group overflow-hidden rounded-[24px] border border-ink/[0.06] bg-white shadow-card transition-transform duration-300 hover:-translate-y-1">
              <Photo
                src={photo}
                alt=""
                className="h-[160px]"
                overlay
                imgClassName="transition-transform duration-[1400ms] group-hover:scale-[1.04]"
              >
                <span className="absolute left-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-ink backdrop-blur">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="absolute bottom-3 right-4 text-[26px] font-medium leading-none tracking-[-0.03em] text-white/70">{n}</span>
              </Photo>
              <div className="p-5">
                <h3 className="text-[15px] font-semibold">{title}</h3>
                <p className="mt-2 text-[12.5px] leading-relaxed text-ink/50">{text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Guarantees() {
  const items = [
    {
      icon: Shield,
      title: 'Album activé, ou remboursé',
      text: 'Si le collector ne s’ouvre pas, les 5 000 FCFA sont rendus. Sans discussion.',
    },
    {
      icon: Lock,
      title: 'Paiement par SasPay',
      text: 'Wave, Orange Money ou carte bancaire. Aucune donnée bancaire ne passe par SmaAlbum.',
    },
    {
      icon: null,
      title: hasDirectWhatsApp ? 'Un humain sur WhatsApp' : 'Un humain qui répond',
      text: 'Une question avant le jour J ? On répond le jour même, en français ou en wolof.',
    },
  ];

  return (
    <section className="bg-white">
      <div className={`${shell} grid gap-6 py-10 sm:grid-cols-3`}>
        {items.map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex gap-3.5">
            <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#f7f7f5] text-ink">
              {Icon ? <Icon className="h-4 w-4" /> : <WhatsAppGlyph className="h-4 w-4 text-[#1f7a4d]" />}
            </span>
            <div>
              <p className="text-[13px] font-semibold text-ink">{title}</p>
              <p className="mt-0.5 text-[11.5px] leading-relaxed text-ink/50">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="tarif" className="border-t border-ink/[0.06] bg-[#f7f7f5]">
      <div className={`${shell} grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-[1fr_0.95fr] lg:gap-14 lg:py-24`}>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-ink/35">Le tarif</p>
          <h2 className={`${h2} mt-4`}>
            Un mariage, un prix. Pas d’abonnement.
          </h2>
          <p className={`${lead} mt-5 max-w-[450px]`}>
            Vous payez 5 000 FCFA une fois, le jour où vous créez le collector. L’album reste en ligne et vos
            photos restent les vôtres, sans limite de durée ni frais cachés.
          </p>

          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            {['Jusqu’à 400 photos', 'Invités illimités', 'Album privé par lien', 'Photos en haute qualité'].map((line) => (
              <span key={line} className="inline-flex items-center gap-2 text-[12.5px] text-ink/60">
                <Check className="h-3.5 w-3.5 text-gold" /> {line}
              </span>
            ))}
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[26px] border border-ink/[0.06] bg-white p-7 shadow-card sm:p-8">
          <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-champagne/60 blur-2xl" />
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink/40">Collector mariage</p>
          <div className="mt-3 flex items-end gap-2">
            <span className="text-[52px] font-medium leading-none tracking-[-0.04em]">5 000</span>
            <span className="pb-2 text-[13px] font-medium text-ink/45">FCFA</span>
          </div>
          <p className="mt-1 text-[11.5px] text-ink/45">Paiement unique · par SasPay (Wave, Orange Money, carte)</p>

          <div className="mt-6 space-y-2.5 border-y border-ink/[0.07] py-5">
            {[
              'Collector privé avec lien dédié',
              'Dépôt des photos par les invités',
              'Jusqu’à 400 photos par mariage',
              'Vos photos restent téléchargeables',
            ].map((f) => (
              <p key={f} className="flex items-start gap-2 text-[12.5px] leading-snug text-ink/60">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" /> {f}
              </p>
            ))}
          </div>

          <Link to="/inscription" className="btn-ink mt-6 h-12 w-full text-[12.5px]">
            Créer mon collector <ArrowRight className="h-4 w-4" />
          </Link>
          <p className="mt-3 text-center text-[11px] text-ink/40">Le paiement se fait juste après avoir décrit le mariage.</p>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const items = [
    {
      q: 'Pourquoi payer avant de créer le collector ?',
      a: 'C’est ce qui permet de garder un album privé, sans publicité et sans revente de données. Les 5 000 FCFA couvrent le stockage de vos photos et la mise en ligne du collector.',
    },
    {
      q: 'Mes invités doivent-ils installer une application ?',
      a: 'Non. Ils reçoivent un lien, l’ouvrent dans leur navigateur, choisissent leurs photos et c’est tout. Aucun compte n’est demandé aux invités.',
    },
    {
      q: 'Qui peut voir les photos ?',
      a: 'Seulement les personnes qui ont le lien du collector. Les albums ne sont pas indexés et ne figurent dans aucun moteur de recherche.',
    },
    {
      q: 'Combien de photos puis-je garder ?',
      a: 'Jusqu’à 400 photos par collector. Chaque photo est compressée dans le navigateur pour rester nette tout en se téléchargeant vite.',
    },
    {
      q: 'Comment se passe le paiement ?',
      a: 'Le paiement est traité par SasPay (Wave, Orange Money ou carte bancaire). Dès qu’il est confirmé, le collector s’active et vous pouvez partager le lien.',
    },
  ];

  return (
    <section id="faq" className="border-t border-ink/[0.06] bg-white">
      <div className={`${shell} grid gap-10 py-16 sm:py-20 lg:grid-cols-[0.75fr_1.25fr] lg:py-24`}>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-ink/35">Questions</p>
          <h2 className={`${h2} mt-4`}>
            Ce que les mariés nous demandent.
          </h2>
          <p className="mt-4 max-w-[280px] text-[12.5px] leading-relaxed text-ink/50">
            Une autre question ? Écrivez-nous, nous répondons dans la journée.
          </p>
          <a href="mailto:bonjour@smaalbum.app" className="mt-4 inline-block text-[13px] font-medium text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink">
            bonjour@smaalbum.app
          </a>
        </div>

        <div className="divide-y divide-ink/[0.07] border-y border-ink/[0.07]">
          {items.map(({ q, a }) => (
            <details key={q} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[13.5px] font-medium text-ink">
                {q}
                <span className="text-gold transition-transform duration-200 group-open:rotate-45">＋</span>
              </summary>
              <p className="mt-2.5 max-w-[620px] text-[12.5px] leading-relaxed text-ink/50">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="bg-white">
      <div className={`${shell} pb-16 sm:pb-20`}>
        <div className="relative overflow-hidden rounded-[30px] bg-ink px-6 py-14 text-center sm:px-12 sm:py-20">
          <div className="pointer-events-none absolute -left-20 top-0 h-64 w-64 rounded-full bg-gold/20 blur-[80px]" />
          <div className="pointer-events-none absolute -right-16 bottom-0 h-64 w-64 rounded-full bg-champagne/10 blur-[80px]" />

          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-soft">Prêts pour le jour J</p>
          <h2 className="relative mx-auto mt-4 max-w-[580px] text-[32px] font-medium leading-[1.06] tracking-[-0.035em] text-white sm:text-[46px]">
            Un lien suffit pour que rien ne se perde.
          </h2>
          <p className="relative mx-auto mt-5 max-w-[400px] text-[13px] leading-relaxed text-white/60">
            Créez votre collector aujourd’hui, partagez-le le jour du mariage, retrouvez tout le lendemain.
          </p>
          <div className="relative mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link to="/inscription" className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-7 text-[12.5px] font-semibold text-ink transition-colors hover:bg-white/90 active:scale-[0.98]">
              Créer mon collector <ArrowRight className="h-4 w-4" />
            </Link>
            {hasDirectWhatsApp ? (
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/20 px-6 text-[12.5px] font-semibold text-white transition-colors hover:bg-white/10"
              >
                <WhatsAppGlyph className="h-4 w-4 text-[#25D366]" /> Écrire sur WhatsApp
              </a>
            ) : (
              <Link to="/connexion" className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/20 px-6 text-[12.5px] font-semibold text-white transition-colors hover:bg-white/10">
                J’ai déjà un compte
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function LandingPage() {
  return (
    <main className="w-full bg-white">
      <Hero />
      <Marquee />
      <Overview />
      <Gallery />
      <CollectorSection />
      <Steps />
      <Guarantees />
      <Pricing />
      <Faq />
      <FinalCta />
      <Footer />
    </main>
  );
}
