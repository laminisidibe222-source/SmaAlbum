import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Nav } from '../components/Nav';
import { Footer } from '../components/Footer';
import { Photo } from '../components/Photo';
import { Tilt3D } from '../components/Tilt3D';
import { WhatsAppGlyph } from '../components/WhatsAppButton';
import { whatsappUrl, hasDirectWhatsApp } from '../lib/contact';
import { ArrowRight, Calendar, Check, Heart, Link as LinkIcon, Lock, Photo as PhotoIcon, Shield, Upload, Users } from '../components/Icons';

const marquee = [
  'Un lien pour tous les invités',
  'Photos en pleine résolution',
  'Privé par défaut',
  'Prêt en 5 minutes',
  'Une seule fois 5 000 FCFA',
  'Sans application',
];

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute -right-40 top-24 h-[380px] w-[380px] rounded-full bg-champagne/70 blur-[90px]" />
      <div className="mx-auto grid max-w-[1180px] items-center gap-12 px-5 pb-16 pt-14 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pb-24 lg:pt-20">
        <div className="animate-fade-up">
          <p className="pill border-gold/25 bg-[#fbf4e9] text-[#84683b]">
            <Heart className="h-3.5 w-3.5" /> Le collector photo des mariages
          </p>

          <h1 className="display mt-6 text-[42px] leading-[0.98] tracking-[-0.03em] sm:text-[60px] lg:text-[66px]">
            Toutes les photos
            <br />
            de votre mariage,
            <br />
            <em className="italic text-gold">réunies.</em>
          </h1>

          <p className="mt-6 max-w-[430px] text-[14.5px] leading-relaxed text-ink-soft">
            Au lieu de courir après chaque invité, vous ouvrez un collector : un lien, un mot de passe, et
            chaque photo prise pendant la journée arrive au même endroit. Payez une fois, l’album existe.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link to="/inscription" className="btn-ink px-8 py-4 text-[13.5px]">
              Créer mon collector <ArrowRight className="h-4 w-4" />
            </Link>
            <a href="#comment" className="text-[12.5px] font-medium text-ink-soft underline decoration-line decoration-1 underline-offset-[6px] transition-colors hover:text-ink hover:decoration-gold">
              Voir comment ça marche
            </a>
            <Link to="/demo" className="text-[12.5px] font-semibold text-terra underline decoration-terra/30 decoration-1 underline-offset-[6px] transition-colors hover:decoration-terra">
              Voir un collector terminé
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-[11px] text-muted">
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-gold" /> 5 000 FCFA · une seule fois
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-gold" /> Sans application à installer
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-gold" /> Privé
            </span>
            {hasDirectWhatsApp && (
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[#1f7a4d] underline decoration-[#1f7a4d]/30 underline-offset-4 transition-colors hover:decoration-[#1f7a4d]"
              >
                <WhatsAppGlyph className="h-3.5 w-3.5" /> Poser une question
              </a>
            )}
          </div>
        </div>

        <Tilt3D className="relative animate-fade-up [animation-delay:120ms]" max={12}>
          <div className="relative rounded-[26px] border border-line/80 bg-paper p-2 shadow-lift">
            <Photo
              src="/images/hero.jpg"
              alt="Mariés sénégalais dans une cour fleurie, lumière de fin de journée"
              className="h-[340px] rounded-[20px] sm:h-[430px] lg:h-[480px]"
              imgClassName="transition-transform duration-[1400ms] hover:scale-[1.03]"
              priority
            />
          </div>

          <span className="absolute left-3 top-3 z-10 depth-2">
            <span className="float-soft inline-flex items-center gap-1.5 rounded-full bg-paper/95 px-3 py-1.5 text-[10.5px] font-medium text-ink-soft shadow-card backdrop-blur">
              <span className="text-gold">●</span> 247 photos déposées ce jour-là
            </span>
          </span>

          <div className="absolute -bottom-5 -right-1 z-10 depth-3 sm:-right-4">
            <div className="float-soft w-[196px] rounded-[16px] border border-line bg-paper p-3 shadow-lift">
              <div className="flex items-center justify-between">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">Collector</p>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#eef3ec] px-2 py-0.5 text-[9.5px] font-semibold uppercase tracking-wide text-[#4c6b4f]">
                  <Lock className="h-2.5 w-2.5" /> privé
                </span>
              </div>
              <p className="display mt-2 text-[17px] leading-tight">Awa & Lamine</p>
              <p className="mt-0.5 text-[11px] text-muted">20 décembre · Dakar</p>
              <div className="mt-3 grid grid-cols-3 gap-1.5">
                {['/images/table.jpg', '/images/guests.jpg', '/images/auth.jpg'].map((src) => (
                  <Photo key={src} src={src} className="h-11 rounded-md" />
                ))}
              </div>
            </div>
          </div>
        </Tilt3D>
      </div>
    </section>
  );
}

function Marquee() {
  return (
    <div className="border-y border-line/80 bg-[#f4efe6] py-4">
      <div className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
        <div className="flex shrink-0 animate-marquee items-center gap-10 pr-10">
          {[...marquee, ...marquee].map((item, i) => (
            <span key={`${item}-${i}`} className="flex items-center gap-10 whitespace-nowrap text-[11px] uppercase tracking-[0.18em] text-ink-soft">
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
    <section id="apercu" className="relative overflow-hidden bg-ink text-ivory">
      <div className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-gold/15 blur-[90px]" />
      <div className="mx-auto grid max-w-[1180px] gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-16">
        <div>
          <p className="eyebrow text-gold-soft">Ce que fait SmaAlbum</p>
          <h2 className="display mt-3 max-w-[520px] text-[30px] leading-[1.08] sm:text-[40px]">
            Un collector photo,
            <br />
            <em className="italic text-gold-soft">pas un dossier partagé.</em>
          </h2>
          <p className="mt-4 max-w-[440px] text-[13.5px] leading-relaxed text-ivory/65">
            Au mariage, les photos finissent sur dix téléphones différents. SmaAlbum leur donne une seule
            adresse : un collector privé où chacun dépose ce qu’il a pris, et où vous retrouvez tout.
          </p>

          <div className="mt-8 space-y-0 divide-y divide-ivory/10 border-y border-ivory/10">
            {pillars.map((p) => (
              <div key={p.step} className="flex items-baseline gap-4 py-4">
                <span className="display text-[16px] text-gold-soft">{p.step}</span>
                <div>
                  <p className="text-[13.5px] font-semibold text-ivory">{p.title}</p>
                  <p className="mt-0.5 text-[12px] leading-relaxed text-ivory/55">{p.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] uppercase tracking-[0.16em] text-ivory/45">
            <span>Album privé</span>
            <span className="text-gold-soft">·</span>
            <span>Invités sans compte</span>
            <span className="text-gold-soft">·</span>
            <span>5 000 FCFA une fois</span>
          </div>
        </div>

        <Tilt3D className="relative" max={9} radius={24}>
          <Photo
            src="/images/guests.jpg"
            alt="Invités sénégalais en boubous colorés pendant la réception"
            className="h-[300px] rounded-[24px] border border-ivory/10 sm:h-[360px] lg:h-[420px]"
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
    <section id="collector" className="mx-auto max-w-[1180px] px-5 py-20 sm:px-8 lg:py-28">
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
    <section id="galerie" className="mx-auto max-w-[1180px] px-5 py-16 sm:px-8 lg:py-20">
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
    <section id="comment" className="border-y border-line/80 bg-[#f4efe6]">
      <div className="mx-auto max-w-[1180px] px-5 py-20 sm:px-8 lg:py-24">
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
    <section className="border-y border-line/80 bg-[#f4efe6]">
      <div className="mx-auto grid max-w-[1180px] gap-6 px-5 py-10 sm:grid-cols-3 sm:px-8">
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
    <section id="tarif" className="mx-auto max-w-[1180px] px-5 py-20 sm:px-8 lg:py-28">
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

        <div className="card relative overflow-hidden p-7 sm:p-8">
          <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-champagne/60 blur-2xl" />
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">Collector mariage</p>
          <div className="mt-3 flex items-end gap-2">
            <span className="display text-[52px] leading-none">5 000</span>
            <span className="pb-2 text-[13px] font-medium text-muted">FCFA</span>
          </div>
          <p className="mt-1 text-[11.5px] text-muted">Paiement unique · par SasPay (Wave, Orange Money, carte)</p>

          <div className="mt-6 space-y-2.5 border-y border-line/80 py-5">
            {[
              'Collector privé avec lien dédié',
              'Dépôt des photos par les invités',
              'Jusqu’à 400 photos par mariage',
              'Vos photos restent téléchargeables',
            ].map((f) => (
              <p key={f} className="flex items-start gap-2 text-[12.5px] leading-snug text-ink-soft">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" /> {f}
              </p>
            ))}
          </div>

          <Link to="/inscription" className="btn-ink mt-6 w-full py-3.5">
            Créer mon collector <ArrowRight className="h-4 w-4" />
          </Link>
          <p className="mt-3 text-center text-[11px] text-muted">Le paiement se fait juste après avoir décrit le mariage.</p>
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
    <section id="faq" className="border-t border-line/80 bg-[#f4efe6]">
      <div className="mx-auto grid max-w-[1180px] gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[0.75fr_1.25fr] lg:py-24">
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
    <section className="mx-auto max-w-[1180px] px-5 py-20 sm:px-8">
      <div className="relative overflow-hidden rounded-[28px] bg-ink px-6 py-14 text-center sm:px-12 sm:py-20">
        <div className="pointer-events-none absolute -left-20 top-0 h-64 w-64 rounded-full bg-gold/20 blur-[80px]" />
        <div className="pointer-events-none absolute -right-16 bottom-0 h-64 w-64 rounded-full bg-champagne/10 blur-[80px]" />

        <p className="eyebrow text-gold-soft">Prêts pour le jour J</p>
        <h2 className="display relative mx-auto mt-4 max-w-[560px] text-[32px] leading-[1.06] text-ivory sm:text-[46px]">
          Un lien suffit pour que
          <br />
          rien ne se perde.
        </h2>
        <p className="relative mx-auto mt-5 max-w-[400px] text-[13px] leading-relaxed text-ivory/60">
          Créez votre collector aujourd’hui, partagez-le le jour du mariage, retrouvez tout le lendemain.
        </p>
        <div className="relative mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link to="/inscription" className="btn-gold px-7 py-3.5">
            Créer mon collector <ArrowRight className="h-4 w-4" />
          </Link>
          {hasDirectWhatsApp ? (
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noreferrer"
              className="btn inline-flex border border-ivory/20 px-6 py-3.5 text-ivory hover:bg-ivory/10"
            >
              <WhatsAppGlyph className="h-4 w-4 text-[#25D366]" /> Écrire sur WhatsApp
            </a>
          ) : (
            <Link to="/connexion" className="btn inline-flex border border-ivory/20 px-6 py-3.5 text-ivory hover:bg-ivory/10">
              J’ai déjà un compte
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

export default function LandingPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div className={mounted ? 'opacity-100 transition-opacity duration-300' : 'opacity-0'}>
      <Nav />
      <main>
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
      </main>
      <Footer />
    </div>
  );
}
