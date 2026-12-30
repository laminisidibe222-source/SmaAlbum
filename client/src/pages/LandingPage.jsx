import { Link } from 'react-router-dom';
import { Footer } from '../components/Footer';
import { Logo } from '../components/Logo';
import { Photo } from '../components/Photo';
import { Tilt3D } from '../components/Tilt3D';
import { WhatsAppGlyph } from '../components/WhatsAppButton';
import { whatsappUrl, hasDirectWhatsApp } from '../lib/contact';
import { ArrowRight, Calendar, Check, Heart, Link as LinkIcon, Lock, Photo as PhotoIcon, Plus, Sparkle, Upload, Users, Shield } from '../components/Icons';

const marquee = [
  'Un lien pour tous les invités',
  'Photos en pleine résolution',
  'Privé par défaut',
  'Prêt en 5 minutes',
  'Une seule fois 5 000 FCFA',
  'Sans application',
];

const navLinks = [
  { href: '#apercu', label: 'Le collector', meta: 'Un lien partagé' },
  { href: '#comment', label: 'Comment ça marche', meta: 'En 3 étapes' },
  { href: '#tarif', label: 'Le tarif', meta: '5 000 FCFA' },
  { href: '#faq', label: 'Questions', meta: 'On répond' },
];

function Header() {
  return (
    <header className="lp-header">
      <Logo />

      <nav className="lp-nav-pill" aria-label="Navigation principale">
        {navLinks.map((l) => (
          <a key={l.href} href={l.href} className="lp-nav-cell">
            <span className="lp-nav-label">{l.label}</span>
            <span className="lp-nav-meta">{l.meta}</span>
          </a>
        ))}
        <Link to="/inscription" className="lp-nav-go" aria-label="Créer mon collector">
          <ArrowRight />
        </Link>
      </nav>

      <div className="lp-header-actions">
        <Link to="/demo" className="lp-icon-btn" aria-label="Voir un collector terminé">
          <Sparkle />
        </Link>
        <Link to="/connexion" className="lp-link-ghost hidden sm:inline">
          Se connecter
        </Link>
        <Link to="/inscription" className="lp-btn lp-btn-solid lp-btn-sm">
          Créer mon collector
        </Link>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="lp-hero">
      <div className="lp-hero-grid">
        <div className="lp-hero-copy">
          <p className="lp-kicker">Le collector photo des mariages</p>

          <h1 className="lp-title mt-5">
            Un seul lien
            <br />
            <span className="hl">pour toutes</span>
            <br />
            leurs photos
          </h1>

          <p className="lp-hero-sub">
            Chaque invité dépose ses photos dans un même album privé, en pleine résolution — sans
            application à installer.
          </p>

          <div className="lp-hero-cta">
            <Link to="/inscription" className="lp-btn lp-btn-solid">
              Créer mon collector <ArrowRight />
            </Link>
            <Link to="/demo" className="lp-btn lp-btn-ghost">
              Voir la démo
            </Link>
          </div>

          <p className="lp-hero-checks">
            <span>
              <Check className="text-[#f66f4d]" /> Une seule fois 5 000 FCFA
            </span>
            <span>
              <Lock className="text-[#f66f4d]" /> Privé par défaut
            </span>
            {hasDirectWhatsApp && (
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 underline decoration-[#2d3134]/20 underline-offset-4 hover:text-[#2d3134]"
              >
                <WhatsAppGlyph className="h-3 w-3" /> Poser une question
              </a>
            )}
          </p>

          <div className="lp-hero-note">
            <a href="#apercu" className="lp-round-down" aria-label="Descendre vers le collector">
              <ArrowRight style={{ transform: 'rotate(90deg)' }} />
            </a>
            <div>
              <p className="lp-note-title">Le collector</p>
              <p className="lp-note-text">
                Un lien privé, prêt en cinq minutes, toutes les photos de vos invités au même endroit.
              </p>
            </div>
          </div>
        </div>

        <div className="lp-hero-art">
          <span className="lp-sun" aria-hidden="true" />
          <Photo
            src="/images/couple.jpg"
            alt="Les mariés le jour de la cérémonie"
            className="lp-hero-photo"
            priority
          />
          <span className="lp-hero-chip lp-hero-chip--one">+500 collectors</span>
          <span className="lp-hero-chip lp-hero-chip--two">4,8/5 · 120 mariages</span>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  return (
    <section className="lp-marquee" aria-hidden="true">
      <div className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_6%,black_94%,transparent)]">
        <div className="lp-marquee-row animate-marquee">
          {[...marquee, ...marquee].map((item, i) => (
            <span key={`${item}-${i}`}>
              {item}
              <span className="lp-marquee-dot">✳</span>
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
    <section id="apercu" className="lp-section">
      <div className="lp-split lp-split--wide">
        <div>
          <p className="lp-kicker mb-4">Ce que fait SmaAlbum</p>
          <h2 className="lp-h2">
            Un collector photo,
            <br />
            <span className="hl">pas un dossier</span> partagé.
          </h2>
          <p className="lp-lead mt-5 max-w-[440px]">
            Au mariage, les photos finissent sur dix téléphones différents. SmaAlbum leur donne une seule
            adresse : un collector privé où chacun dépose ce qu’il a pris, et où vous retrouvez tout.
          </p>

          <div className="lp-pillars">
            {pillars.map((p) => (
              <div key={p.step} className="lp-pillar">
                <span className="lp-pillar-num">{p.step}</span>
                <div>
                  <p className="lp-pillar-title">{p.title}</p>
                  <p className="lp-pillar-text">{p.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            {['Album privé', 'Invités sans compte', '5 000 FCFA une fois'].map((tag) => (
              <span key={tag} className="lp-chip-soft">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <Tilt3D className="relative" max={9} radius={26}>
          <div className="lp-card p-3">
            <Photo
              src="/images/guests.jpg"
              alt="Invités sénégalais en boubous colorés pendant la réception"
              className="h-[300px] rounded-[20px] sm:h-[360px] lg:h-[420px]"
              overlay
              imgClassName="transition-transform duration-[1400ms] hover:scale-[1.04]"
            >
              <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/80">
                    Le jour J
                  </p>
                  <p className="mt-1 text-[19px] font-extrabold leading-tight tracking-[-0.02em] text-white">
                    Ce que vos invités voient.
                  </p>
                </div>
                <span className="rounded-full bg-[#2d3134]/70 px-3 py-1 text-[10px] font-semibold text-white backdrop-blur">
                  38 invités · 247 photos
                </span>
              </div>
            </Photo>
          </div>

          <div className="absolute -top-3 left-4 z-10 hidden sm:block">
            <span className="lp-chip">● Dépôt en 3 gestes</span>
          </div>
        </Tilt3D>
      </div>
    </section>
  );
}

function Gallery() {
  const shots = [
    { src: '/images/ceremony.jpg', label: 'La cérémonie', span: 'col-span-2', h: 'h-[200px] md:h-[300px]' },
    { src: '/images/couple.jpg', label: 'Les mariés', span: '', h: 'h-[200px] md:h-[300px]' },
    { src: '/images/bridesmaids.jpg', label: 'Les demoiselles', span: '', h: 'h-[200px] md:h-[300px]' },
    { src: '/images/rings.jpg', label: 'Les alliances', span: '', h: 'h-[150px] md:h-[180px]' },
    { src: '/images/guests.jpg', label: 'La fête', span: '', h: 'h-[150px] md:h-[180px]' },
    { src: '/images/table.jpg', label: 'La table', span: '', h: 'h-[150px] md:h-[180px]' },
  ];

  return (
    <section id="galerie" className="lp-section">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="lp-kicker mb-4">Les moments</p>
          <h2 className="lp-h2 max-w-[540px]">
            Des moments,
            <br />
            <span className="hl">pas des fichiers</span>.
          </h2>
        </div>
        <div className="max-w-[260px]">
          <p className="lp-lead">
            Cérémonie, préparatifs, danse, détails de table : chaque invité photographie une part de la
            journée. Le collector les rassemble.
          </p>
          <Link to="/inscription" className="lp-link mt-3">
            Ouvrir mon collector <ArrowRight />
          </Link>
        </div>
      </div>

      <div className="lp-mosaic">
        {shots.map((shot, index) => (
          <Photo
            key={shot.src}
            src={shot.src}
            alt={shot.label}
            className={`${shot.span} ${shot.h} rounded-[20px]`}
            overlay
            imgClassName="transition-transform duration-[1600ms] ease-out hover:scale-[1.05]"
          >
            <div className="absolute inset-x-3 bottom-3 flex items-center justify-between">
              <span className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-white/85">
                {shot.label}
              </span>
              <span className="text-[10px] text-white/50">{String(index + 1).padStart(2, '0')}</span>
            </div>
          </Photo>
        ))}

        <div className="flex h-[150px] flex-col justify-between rounded-[20px] bg-[#ffd279] p-4 md:h-[180px]">
          <Heart className="h-4 w-4" />
          <p className="text-[13.5px] font-bold leading-snug text-[#2d3134]">
            « Chaque invité a vu un moment que nous avons raté. »
          </p>
          <div className="flex items-center justify-between">
            <span className="text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#2d3134]/60">
              Awa & Lamine · Dakar
            </span>
            <Link
              to="/inscription"
              aria-label="Créer mon collector"
              className="grid h-7 w-7 place-items-center rounded-full bg-[#2d3134] text-[#faf8ed]"
            >
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function CollectorSection() {
  return (
    <section id="collector" className="lp-section">
      <div className="lp-split">
        <div>
          <p className="lp-kicker mb-4">Le collector</p>
          <h2 className="lp-h2">
            Un seul endroit pour
            <br />
            <span className="hl">toutes les photos</span>.
          </h2>
          <p className="lp-lead mt-5 max-w-[420px]">
            Vous créez le collector, vous partagez le lien sur le groupe WhatsApp de la famille, et chacun
            dépose ses photos. Pas de dossiers, pas de « envoie-moi ça sur mon téléphone », pas de photos perdues.
          </p>

          <ul className="mt-8 space-y-5">
            {[
              { icon: LinkIcon, title: 'Un lien, un mot de passe', text: 'Vos invités ouvrent l’album depuis n’importe quel téléphone.' },
              { icon: Upload, title: 'Dépôt en trois gestes', text: 'Ils choisissent leurs photos, elles sont compressées puis envoyées.' },
              { icon: Shield, title: 'Privé par défaut', text: 'Rien n’est public : seul le lien du collector donne accès.' },
            ].map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-3.5">
                <span className="lp-icon-badge">
                  <Icon />
                </span>
                <div>
                  <p className="text-[13.5px] font-bold text-[#2d3134]">{title}</p>
                  <p className="lp-pillar-text mt-0.5">{text}</p>
                </div>
              </li>
            ))}
          </ul>

          <Link to="/inscription" className="lp-btn lp-btn-solid mt-8">
            Ouvrir mon collector <ArrowRight />
          </Link>
        </div>

        <Tilt3D className="lp-card" max={8} radius={26}>
          <div className="flex items-center justify-between border-b border-[#e9e5d8] px-5 py-4">
            <div className="flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-[#2d3134] text-[11px] font-bold text-[#faf8ed]">
                AL
              </span>
              <div>
                <p className="text-[12.5px] font-bold leading-tight">Awa & Lamine</p>
                <p className="text-[11px] text-[#9aa4a9]">smaalbum.app/awa-lamine</p>
              </div>
            </div>
            <span className="lp-chip">
              <Users className="h-3 w-3" /> 38 invités
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 p-3">
            <Photo src="/images/ceremony.jpg" alt="Cérémonie de mariage" className="col-span-2 h-44 rounded-2xl" />
            <Photo src="/images/bridesmaids.jpg" alt="Demoiselles d’honneur" className="h-44 rounded-2xl" />
            <Photo src="/images/rings.jpg" alt="Alliances sur un textile bogolan" className="h-28 rounded-2xl" />
            <div className="col-span-2 grid place-items-center rounded-2xl border border-dashed border-[#e9e5d8] bg-[#faf8ed]">
              <div className="text-center">
                <PhotoIcon className="mx-auto h-5 w-5 text-[#f66f4d]" />
                <p className="mt-2 text-[11.5px] font-semibold text-[#2d3134]">Déposez vos photos ici</p>
                <p className="text-[10.5px] text-[#9aa4a9]">JPEG · PNG · jusqu’à 400 photos</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#e9e5d8] px-5 py-4">
            <span className="text-[11.5px] text-[#9aa4a9]">247 photos · 2,1 Go</span>
            <span className="lp-chip">
              <Check className="h-3 w-3" /> Album actif
            </span>
          </div>
        </Tilt3D>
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
    <section id="comment" className="lp-section">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <p className="lp-kicker mb-4">Comment ça marche</p>
          <h2 className="lp-h2 max-w-[520px]">Trois étapes, et le collector est ouvert.</h2>
        </div>
        <p className="lp-lead max-w-[250px]">
          Le paiement vient avant la création : c’est ce qui permet de garder l’album privé, sans publicité.
        </p>
      </div>

      <div className="lp-steps">
        {steps.map(({ n, icon: Icon, photo, title, text }) => (
          <article key={n} className="lp-card group p-3 transition-transform duration-300 hover:-translate-y-1">
            <Photo
              src={photo}
              alt=""
              className="h-[150px] rounded-[20px]"
              overlay
              imgClassName="transition-transform duration-[1400ms] group-hover:scale-[1.04]"
            >
              <span className="absolute left-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-[#ffd279] text-[#2d3134]">
                <Icon className="h-4 w-4" />
              </span>
              <span className="absolute bottom-3 right-4 text-[24px] font-extrabold leading-none text-white/70">
                {n}
              </span>
            </Photo>
            <div className="p-4">
              <h3 className="text-[15px] font-bold text-[#2d3134]">{title}</h3>
              <p className="lp-pillar-text mt-2">{text}</p>
            </div>
          </article>
        ))}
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
    <section className="lp-section">
      <div className="lp-guarantees">
        {items.map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex gap-3.5">
            <span className="lp-icon-badge">{Icon ? <Icon /> : <WhatsAppGlyph className="h-4 w-4" />}</span>
            <div>
              <p className="text-[13px] font-bold text-[#2d3134]">{title}</p>
              <p className="lp-pillar-text mt-0.5">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="tarif" className="lp-section">
      <div className="lp-split">
        <div>
          <p className="lp-kicker mb-4">Le tarif</p>
          <h2 className="lp-h2">
            Un mariage, un prix.
            <br />
            <span className="hl">Pas d’abonnement</span>.
          </h2>
          <p className="lp-lead mt-5 max-w-[420px]">
            Vous payez 5 000 FCFA une fois, le jour où vous créez le collector. L’album reste en ligne et vos
            photos restent les vôtres, sans limite de durée ni frais cachés.
          </p>

          <div className="mt-6 flex flex-wrap gap-2.5">
            {['Jusqu’à 400 photos', 'Invités illimités', 'Album privé par lien', 'Photos en haute qualité'].map((line) => (
              <span key={line} className="lp-chip-soft">
                {line}
              </span>
            ))}
          </div>
        </div>

        <div className="lp-price-card">
          <p className="lp-price-label">Collector mariage</p>
          <div className="lp-price-amount">
            5 000 <small>FCFA</small>
          </div>
          <p className="mt-2 text-[11.5px] text-[#faf8ed]/50">
            Paiement unique · par SasPay (Wave, Orange Money, carte)
          </p>

          <div className="lp-price-list">
            {[
              'Collector privé avec lien dédié',
              'Dépôt des photos par les invités',
              'Jusqu’à 400 photos par mariage',
              'Vos photos restent téléchargeables',
            ].map((f) => (
              <p key={f}>
                <Check /> {f}
              </p>
            ))}
          </div>

          <Link to="/inscription" className="lp-btn lp-btn-solid w-full">
            Créer mon collector <ArrowRight />
          </Link>
          <p className="mt-3 text-center text-[11px] text-[#faf8ed]/50">
            Le paiement se fait juste après avoir décrit le mariage.
          </p>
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
    <section id="faq" className="lp-section">
      <div className="lp-split">
        <div>
          <p className="lp-kicker mb-4">Questions</p>
          <h2 className="lp-h2">
            Ce que les mariés
            <br />
            nous demandent.
          </h2>
          <p className="lp-lead mt-4 max-w-[280px]">
            Une autre question ? Écrivez-nous, nous répondons dans la journée.
          </p>
          <a href="mailto:bonjour@smaalbum.app" className="lp-link mt-4">
            bonjour@smaalbum.app
          </a>
        </div>

        <div className="lp-faq">
          {items.map(({ q, a }) => (
            <details key={q}>
              <summary>
                {q}
                <span className="lp-faq-plus">＋</span>
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="lp-final">
      <p className="lp-kicker">Prêts pour le jour J</p>
      <h2 className="lp-h2 mx-auto mt-4 max-w-[560px] text-center">
        Un lien suffit pour que
        <br />
        <span className="hl">rien ne se perde</span>.
      </h2>
      <p className="lp-lead mx-auto mt-5 max-w-[400px]">
        Créez votre collector aujourd’hui, partagez-le le jour du mariage, retrouvez tout le lendemain.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link to="/inscription" className="lp-btn lp-btn-solid">
          Créer mon collector <ArrowRight />
        </Link>
        {hasDirectWhatsApp ? (
          <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="lp-btn lp-btn-ghost">
            <WhatsAppGlyph className="h-4 w-4" /> Écrire sur WhatsApp
          </a>
        ) : (
          <Link to="/connexion" className="lp-btn lp-btn-ghost">
            J’ai déjà un compte
          </Link>
        )}
      </div>
    </section>
  );
}

export default function LandingPage() {
  return (
    <main className="lp-stage">
      <div className="lp-sheet">
        <Header />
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
      </div>
    </main>
  );
}
