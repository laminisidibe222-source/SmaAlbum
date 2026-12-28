import { Link } from 'react-router-dom';
import { Footer } from '../components/Footer';
import { Logo } from '../components/Logo';
import { Photo } from '../components/Photo';
import { Tilt3D } from '../components/Tilt3D';
import { WhatsAppGlyph } from '../components/WhatsAppButton';
import { whatsappUrl, hasDirectWhatsApp } from '../lib/contact';
import { ArrowRight, Calendar, Check, Heart, Link as LinkIcon, Lock, Photo as PhotoIcon, Plus, Shield, Sparkle, Upload, Users } from '../components/Icons';

const marquee = [
  'Un lien pour tous les invités',
  'Photos en pleine résolution',
  'Privé par défaut',
  'Prêt en 5 minutes',
  'Une seule fois 5 000 FCFA',
  'Sans application',
];

const heroFaces = ['/images/couple.jpg', '/images/bridesmaids.jpg', '/images/guests.jpg'];

// Pinterest-style waterfall grid: array of image entries with width/height ratios
const mosaicImages = [
  { src: '/images/ceremony.jpg', alt: 'Cérémonie civile', w: 3, h: 2 },
  { src: '/images/guests.jpg', alt: 'Les invités', w: 3, h: 4 },
  { src: '/images/couple.jpg', alt: 'Les mariés', w: 3, h: 2 },
  { src: '/images/table.jpg', alt: 'Décor de table', w: 4, h: 3 },
  { src: '/images/bridesmaids.jpg', alt: 'Les demoiselles d’honneur', w: 2, h: 3 },
  { src: '/images/hero.jpg', alt: 'Entrée des mariés', w: 3, h: 2 },
  { src: '/images/rings.jpg', alt: 'Les alliances', w: 4, h: 3 },
];

const panel =
  'relative overflow-hidden rounded-[26px] bg-paper shadow-[0_50px_120px_-50px_rgba(0,0,0,0.85)] sm:rounded-[34px]';

function Hero() {
  return (
    <section className="sc-hero-card relative overflow-hidden rounded-[26px] sm:rounded-[34px]">
      <div className="pointer-events-none absolute -left-24 top-10 h-[420px] w-[420px] rounded-full bg-champagne/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-[380px] w-[380px] rounded-full bg-gold/15 blur-[120px]" />
      <div className="relative">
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
              to="/demo"
              aria-label="Voir un collector terminé"
              className="grid h-10 w-10 place-items-center rounded-full text-ink transition-colors hover:bg-ink/[0.06]"
            >
              <Sparkle className="h-[17px] w-[17px]" />
            </Link>
            <Link
              to="/connexion"
              className="inline-flex h-10 items-center rounded-full border border-ink/70 px-5 text-[12.5px] font-semibold text-ink transition-colors hover:bg-ink hover:text-ivory sm:px-6"
            >
              Se connecter
            </Link>
          </div>
        </header>

        <div className="relative px-5 pt-10 text-center sm:px-8 sm:pt-14 lg:pt-16">
          <a href="#galerie" className="hero-badge" aria-label="Découvrir les collections en images">
            <svg viewBox="0 0 120 120" aria-hidden="true" className="hero-badge-ring">
              <defs>
                <path id="hero-badge-path" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" />
              </defs>
              <text className="hero-badge-text">
                <textPath href="#hero-badge-path" startOffset="0">
                  Découvrez nos collectors ·
                </textPath>
              </text>
            </svg>
            <span className="hero-badge-play">
              <svg viewBox="0 0 24 24" className="h-3 w-3" aria-hidden="true">
                <path d="M9 6.5 18 12l-9 5.5z" fill="currentColor" />
              </svg>
            </span>
          </a>

          <div className="hero-faces" aria-hidden="true">
            {heroFaces.map((src) => (
              <span key={src} className="hero-face" style={{ backgroundImage: `url(${src})` }} />
            ))}
            <span className="hero-face hero-face--more">
              <Plus className="h-3.5 w-3.5" />
            </span>
          </div>

          <h1 className="sc-hero-title mx-auto max-w-[22ch] text-[32px] font-semibold leading-[1.04] tracking-[-0.04em] sm:text-[46px] lg:text-[62px]">
            Un endroit pour réunir vos plus beaux souvenirs.
          </h1>
        </div>

        <div className="relative mt-10 sm:mt-12 lg:mt-14">
          <div className="pinterest-grid" role="grid" aria-label="Galerie de photos du collector">
            {mosaicImages.map((img, i) => (
              <div
                key={i}
                className="pinterest-tile"
                style={{ width: `${img.w * 100}px`, aspectRatio: `${img.w / img.h}` }}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
          <div className="flex justify-center px-5 lg:hidden">
            <a href="#galerie" className="mosaic-cta mosaic-cta--solo">
              Explorer les collections
              <ArrowRight className="h-3.5 w-3.5 -rotate-45" />
            </a>
          </div>
        </div>

        <div className="relative z-10 mx-auto max-w-[560px] px-5 pb-6 pt-6 text-center sm:pb-8">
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

        <div className="hero-quote relative">
          <div>
            <span aria-hidden="true" className="display block text-[54px] leading-[0.6] text-ink/15">
              &ldquo;
            </span>
            <blockquote className="mt-4 max-w-[420px] text-[13.5px] leading-relaxed text-ink/70">
              « Chaque invité a photographié un moment que nous avions raté. Le lendemain matin, tout était
              déjà dans l’album. »
            </blockquote>
            <p className="display mt-5 text-[24px] italic text-gold">Awa &amp; Lamine</p>
          </div>

          <a href="#comment" className="group flex items-start justify-between gap-6">
            <div>
              <div className="flex items-baseline gap-3">
                <span className="display text-[46px] leading-none">01</span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                  La journée
                </span>
              </div>
              <p className="display mt-3 max-w-[330px] text-[24px] leading-[1.15] sm:text-[28px]">
                Tout se joue en un seul lien, partagé le jour J.
              </p>
            </div>
            <ArrowRight className="mt-2 h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  return (
    <section className={`${panel} py-4`}>
      <div className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_6%,black_94%,transparent)]">
        <div className="flex shrink-0 animate-marquee items-center gap-10 pr-10">
          {[...marquee, ...marquee].map((item, i) => (
            <span key={`${item}-${i}`} className="flex items-center gap-10 whitespace-nowrap text-[11px] uppercase tracking-[0.18em] text-ink-soft">
              {item}
              <span className="text-gold">✳</span>
            </span>
          ))}
        </div>
      </div>
    </section>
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
    <section id="apercu" className={`${panel} text-ink`}>
      <div className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-champagne/60 blur-[90px]" />
      <div className="relative grid gap-12 px-5 py-16 sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-14 lg:py-20">
        <div>
          <p className="eyebrow">Ce que fait SmaAlbum</p>
          <h2 className="display mt-3 max-w-[520px] text-[30px] leading-[1.08] sm:text-[40px]">
            Un collector photo,
            <br />
            <em className="italic text-gold">pas un dossier partagé.</em>
          </h2>
          <p className="mt-4 max-w-[440px] text-[13.5px] leading-relaxed text-ink/60">
            Au mariage, les photos finissent sur dix téléphones différents. SmaAlbum leur donne une seule
            adresse : un collector privé où chacun dépose ce qu’il a pris, et où vous retrouvez tout.
          </p>

          <div className="mt-8 space-y-0 divide-y divide-line border-y border-line">
            {pillars.map((p) => (
              <div key={p.step} className="flex items-baseline gap-4 py-4">
                <span className="display text-[16px] text-gold">{p.step}</span>
                <div>
                  <p className="text-[13.5px] font-semibold text-ink">{p.title}</p>
                  <p className="mt-0.5 text-[12px] leading-relaxed text-muted">{p.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] uppercase tracking-[0.16em] text-muted">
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
            className="h-[300px] rounded-[24px] border border-line sm:h-[360px] lg:h-[420px]"
            overlay
            imgClassName="transition-transform duration-[1400ms] hover:scale-[1.04]"
          >
            <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ivory/80">Le jour J</p>
                <p className="display mt-1 text-[20px] leading-tight text-ivory">Ce que vos invités voient.</p>
              </div>
              <span className="rounded-full bg-ink/60 px-3 py-1 text-[10px] font-medium text-ivory backdrop-blur">
                38 invités · 247 photos
              </span>
            </div>
          </Photo>

          <div className="absolute left-4 top-4 z-10 hidden depth-2 sm:block">
            <span className="inline-flex rounded-full border border-ivory/15 bg-ink/80 px-3 py-1.5 text-[10.5px] font-medium text-ivory backdrop-blur">
              <span className="mr-1.5 text-gold-soft">●</span> Dépôt en 3 gestes
            </span>
          </div>
        </Tilt3D>
      </div>
    </section>
  );
}

function CollectorSection() {
  return (
    <section id="collector" className={`${panel} px-5 py-16 sm:px-10 lg:px-14 lg:py-24`}>
      <div className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="lg:sticky lg:top-28">
          <p className="eyebrow">Le collector</p>
          <h2 className="display mt-3 text-[32px] leading-[1.08] sm:text-[42px]">
            Un seul endroit pour
            <br />
            <em className="italic text-gold">toutes les photos.</em>
          </h2>
          <p className="mt-5 max-w-[420px] text-[14px] leading-relaxed text-ink-soft">
            Vous créez le collector, vous partagez le lien sur le groupe WhatsApp de la famille, et chacun
            dépose ses photos. Pas de dossiers, pas de « envoie-moi ça sur mon téléphone », pas de photos perdues.
          </p>

          <ul className="mt-8 space-y-4">
            {[
              { icon: LinkIcon, title: 'Un lien, un mot de passe', text: 'Vos invités ouvrent l’album depuis n’importe quel téléphone.' },
              { icon: Upload, title: 'Dépôt en trois gestes', text: 'Ils choisissent leurs photos, elles sont compressées puis envoyées.' },
              { icon: Shield, title: 'Privé par défaut', text: 'Rien n’est public : seul le lien du collector donne accès.' },
            ].map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-3.5">
                <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line bg-paper text-gold">
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[13.5px] font-semibold text-ink">{title}</p>
                  <p className="mt-0.5 text-[12.5px] leading-relaxed text-muted">{text}</p>
                </div>
              </li>
            ))}
          </ul>

          <Link to="/inscription" className="btn-ink mt-9">
            Ouvrir mon collector <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <Tilt3D className="card overflow-hidden" max={8} radius={22}>
          <div className="flex items-center justify-between border-b border-line/80 px-5 py-4">
            <div className="flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-[11px] font-semibold text-ivory">AL</span>
              <div>
                <p className="text-[12.5px] font-semibold leading-tight">Awa & Lamine</p>
                <p className="text-[11px] text-muted">smaalbum.app/awa-lamine</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full border border-line px-2.5 py-1 text-[10.5px] font-medium text-ink-soft">
              <Users className="h-3 w-3" /> 38 invités
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 p-3">
            <Photo src="/images/ceremony.jpg" alt="Cérémonie de mariage" className="col-span-2 h-44 rounded-xl" />
            <Photo src="/images/bridesmaids.jpg" alt="Demoiselles d’honneur" className="h-44 rounded-xl" />
            <Photo src="/images/rings.jpg" alt="Alliances sur un textile bogolan" className="h-28 rounded-xl" />
            <div className="col-span-2 grid place-items-center rounded-xl border border-dashed border-line bg-blush/50">
              <div className="text-center">
                <Photo className="mx-auto h-5 w-5 text-gold" />
                <p className="mt-2 text-[11.5px] font-medium text-ink-soft">Déposez vos photos ici</p>
                <p className="text-[10.5px] text-muted">JPEG · PNG · jusqu’à 400 photos</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line/80 px-5 py-4">
            <span className="text-[11.5px] text-muted">247 photos · 2,1 Go</span>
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
    { src: '/images/ceremony.jpg', label: 'La cérémonie', span: 'col-span-2 md:col-span-2', h: 'h-[210px] md:h-[320px]' },
    { src: '/images/couple.jpg', label: 'Les mariés', span: '', h: 'h-[210px] md:h-[320px]' },
    { src: '/images/bridesmaids.jpg', label: 'Les demoiselles', span: '', h: 'h-[210px] md:h-[320px]' },
    { src: '/images/rings.jpg', label: 'Les alliances', span: '', h: 'h-[160px] md:h-[190px]' },
    { src: '/images/guests.jpg', label: 'La fête', span: '', h: 'h-[160px] md:h-[190px]' },
    { src: '/images/table.jpg', label: 'La table', span: '', h: 'h-[160px] md:h-[190px]' },
  ];

  return (
    <section id="galerie" className={`${panel} px-5 py-16 sm:px-10 lg:px-14 lg:py-20`}>
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="eyebrow">Les moments</p>
          <h2 className="display mt-3 max-w-[540px] text-[30px] leading-[1.08] sm:text-[40px]">
            Des moments,
            <br />
            <em className="italic text-gold">pas des fichiers.</em>
          </h2>
        </div>
        <div className="max-w-[260px]">
          <p className="text-[12.5px] leading-relaxed text-muted">
            Cérémonie, préparatifs, danse, détails de table : chaque invité photographie une part de la
            journée. Le collector les rassemble.
          </p>
          <Link to="/inscription" className="link mt-3 inline-flex items-center gap-1.5 text-[12.5px]">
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
            className={`${shot.span} ${shot.h} rounded-[18px] border border-line/70`}
            overlay
            imgClassName="transition-transform duration-[1600ms] ease-out hover:scale-[1.05]"
          >
            <div className="absolute inset-x-3 bottom-3 flex items-center justify-between">
              <span className="text-[10.5px] font-medium uppercase tracking-[0.14em] text-ivory/85">{shot.label}</span>
              <span className="text-[10px] text-ivory/50">{String(index + 1).padStart(2, '0')}</span>
            </div>
          </Photo>
        ))}

        <div className="flex h-[160px] flex-col justify-between rounded-[18px] border border-line bg-blush/70 p-4 md:h-[190px]">
          <Heart className="h-4 w-4 text-gold" />
          <p className="display text-[14.5px] leading-snug text-ink">
            « Chaque invité a vu un moment que nous avons raté. »
          </p>
          <div className="flex items-center justify-between">
            <span className="text-[9.5px] uppercase tracking-[0.14em] text-muted">Awa & Lamine · Dakar</span>
            <Link to="/inscription" aria-label="Créer mon collector" className="grid h-7 w-7 place-items-center rounded-full bg-ink text-ivory">
              <ArrowRight className="h-3 w-3" />
            </Link>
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
    <section id="comment" className={panel}>
      <div className="relative px-5 py-16 sm:px-10 lg:px-14 lg:py-24">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">Comment ça marche</p>
            <h2 className="display mt-3 max-w-[520px] text-[30px] leading-[1.1] sm:text-[40px]">
              Trois étapes, et le collector est ouvert.
            </h2>
          </div>
          <p className="max-w-[250px] text-[12.5px] leading-relaxed text-muted">
            Le paiement vient avant la création : c’est ce qui permet de garder l’album privé, sans publicité.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {steps.map(({ n, icon: Icon, photo, title, text }) => (
            <article key={n} className="group card overflow-hidden p-0 transition-transform duration-300 hover:-translate-y-1">
              <Photo
                src={photo}
                alt=""
                className="h-[150px]"
                overlay
                imgClassName="transition-transform duration-[1400ms] group-hover:scale-[1.04]"
              >
                <span className="absolute left-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-ivory/90 text-gold backdrop-blur">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="display absolute bottom-3 right-4 text-[26px] leading-none text-ivory/70">{n}</span>
              </Photo>
              <div className="p-5">
                <h3 className="text-[15px] font-semibold">{title}</h3>
                <p className="mt-2 text-[12.5px] leading-relaxed text-muted">{text}</p>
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
    <section className={panel}>
      <div className="relative grid gap-6 px-5 py-10 sm:grid-cols-3 sm:px-10 lg:px-14">
        {items.map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex gap-3.5">
            <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line bg-paper text-gold">
              {Icon ? <Icon className="h-4 w-4" /> : <WhatsAppGlyph className="h-4 w-4 text-[#1f7a4d]" />}
            </span>
            <div>
              <p className="text-[13px] font-semibold text-ink">{title}</p>
              <p className="mt-0.5 text-[11.5px] leading-relaxed text-muted">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="tarif" className={`${panel} px-5 py-16 sm:px-10 lg:px-14 lg:py-24`}>
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_0.95fr] lg:gap-16">
        <div>
          <p className="eyebrow">Le tarif</p>
          <h2 className="display mt-3 text-[32px] leading-[1.08] sm:text-[42px]">
            Un mariage, un prix.
            <br />
            <em className="italic text-gold">Pas d’abonnement.</em>
          </h2>
          <p className="mt-5 max-w-[420px] text-[14px] leading-relaxed text-ink-soft">
            Vous payez 5 000 FCFA une fois, le jour où vous créez le collector. L’album reste en ligne et vos
            photos restent les vôtres, sans limite de durée ni frais cachés.
          </p>

          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            {['Jusqu’à 400 photos', 'Invités illimités', 'Album privé par lien', 'Photos en haute qualité'].map((line) => (
              <span key={line} className="inline-flex items-center gap-2 text-[12.5px] text-ink-soft">
                <Check className="h-3.5 w-3.5 text-gold" /> {line}
              </span>
            ))}
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[26px] bg-ink p-7 text-ivory sm:p-8">
          <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-gold/25 blur-2xl" />
          <p className="relative text-[11px] font-semibold uppercase tracking-[0.2em] text-ivory/50">Collector mariage</p>
          <div className="relative mt-3 flex items-end gap-2">
            <span className="display text-[52px] leading-none">5 000</span>
            <span className="pb-2 text-[13px] font-medium text-ivory/60">FCFA</span>
          </div>
          <p className="relative mt-1 text-[11.5px] text-ivory/50">Paiement unique · par SasPay (Wave, Orange Money, carte)</p>

          <div className="relative mt-6 space-y-2.5 border-y border-ivory/12 py-5">
            {[
              'Collector privé avec lien dédié',
              'Dépôt des photos par les invités',
              'Jusqu’à 400 photos par mariage',
              'Vos photos restent téléchargeables',
            ].map((f) => (
              <p key={f} className="flex items-start gap-2 text-[12.5px] leading-snug text-ivory/75">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-soft" /> {f}
              </p>
            ))}
          </div>

          <Link to="/inscription" className="btn-gold relative mt-6 w-full py-3.5">
            Créer mon collector <ArrowRight className="h-4 w-4" />
          </Link>
          <p className="relative mt-3 text-center text-[11px] text-ivory/50">Le paiement se fait juste après avoir décrit le mariage.</p>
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
    <section id="faq" className={panel}>
      <div className="relative grid gap-10 px-5 py-16 sm:px-10 lg:grid-cols-[0.75fr_1.25fr] lg:px-14 lg:py-24">
        <div>
          <p className="eyebrow">Questions</p>
          <h2 className="display mt-3 text-[30px] leading-[1.1] sm:text-[38px]">
            Ce que les mariés
            <br />
            nous demandent.
          </h2>
          <p className="mt-4 max-w-[280px] text-[12.5px] leading-relaxed text-muted">
            Une autre question ? Écrivez-nous, nous répondons dans la journée.
          </p>
          <a href="mailto:bonjour@smaalbum.app" className="link mt-4 inline-block text-[13px]">
            bonjour@smaalbum.app
          </a>
        </div>

        <div className="divide-y divide-line/80 border-y border-line/80">
          {items.map(({ q, a }) => (
            <details key={q} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[13.5px] font-medium text-ink">
                {q}
                <span className="text-gold transition-transform duration-200 group-open:rotate-45">＋</span>
              </summary>
              <p className="mt-2.5 max-w-[560px] text-[12.5px] leading-relaxed text-muted">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className={`${panel} px-5 py-16 text-center sm:px-10 sm:py-20 lg:px-14`}>
      <div className="pointer-events-none absolute -left-20 top-0 h-64 w-64 rounded-full bg-champagne/60 blur-[80px]" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-64 w-64 rounded-full bg-gold/10 blur-[80px]" />

      <p className="eyebrow relative">Prêts pour le jour J</p>
      <h2 className="display relative mx-auto mt-4 max-w-[560px] text-[32px] leading-[1.06] text-ink sm:text-[46px]">
        Un lien suffit pour que
        <br />
        rien ne se perde.
      </h2>
      <p className="relative mx-auto mt-5 max-w-[400px] text-[13px] leading-relaxed text-ink/60">
        Créez votre collector aujourd’hui, partagez-le le jour du mariage, retrouvez tout le lendemain.
      </p>
      <div className="relative mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link to="/inscription" className="btn-ink px-7 py-3.5">
          Créer mon collector <ArrowRight className="h-4 w-4" />
        </Link>
        {hasDirectWhatsApp ? (
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noreferrer"
            className="btn inline-flex border border-line bg-paper/70 px-6 py-3.5 text-ink hover:bg-paper"
          >
            <WhatsAppGlyph className="h-4 w-4 text-[#25D366]" /> Écrire sur WhatsApp
          </a>
        ) : (
          <Link to="/connexion" className="btn inline-flex border border-line bg-paper/70 px-6 py-3.5 text-ink hover:bg-paper">
            J’ai déjà un compte
          </Link>
        )}
      </div>
    </section>
  );
}

export default function LandingPage() {
  return (
    <main className="relative min-h-screen bg-[#4a4a48] pb-10 sm:pb-14">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_0%,#5a5a57_0%,#3f3f3d_55%,#2b2b29_100%)]" />
      <div className="relative mx-auto flex w-full max-w-[1280px] flex-col gap-3 px-3 pt-6 sm:gap-5 sm:px-6 sm:pt-8 lg:px-10 lg:pt-10">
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
        <div className={`${panel} overflow-hidden`}>
          <Footer />
        </div>
      </div>
    </main>
  );
}
