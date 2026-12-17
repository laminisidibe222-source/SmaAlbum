import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { DemoTour } from '../components/DemoTour';
import { Alert, Spinner } from '../components/ui';
import { ArrowRight, Calendar, Check, Lock, Photo as PhotoIcon, Plus, Upload } from '../components/Icons';
import { api, PRICE_FCFA } from '../lib/api';
import { Photo } from '../components/Photo';
import { useAuth } from '../context/AuthContext';

const money = (value) => new Intl.NumberFormat('fr-FR').format(value).replace(/\u202f/g, ' ');

const formatDate = (value) =>
  value
    ? new Date(value).toLocaleDateString('fr-FR', { day: '2-digit', month: 'long', year: 'numeric' })
    : null;

function AlbumCard({ album }) {
  const active = album.status === 'paid';
  const cover = album.cover || null;

  return (
    <Link
      to={`/collecteur/${album.id}`}
      className="group overflow-hidden rounded-[22px] border border-line bg-paper shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift"
    >
      <div className="relative h-[168px] overflow-hidden bg-blush">
        {cover ? (
          <img src={cover} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" loading="lazy" />
        ) : (
          <div className="grid h-full place-items-center">
            <PhotoIcon className="h-7 w-7 text-gold/60" />
          </div>
        )}
        <span
          className={`absolute left-3 top-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide ${
            active ? 'bg-[#eef3ec] text-[#4c6b4f]' : 'bg-[#fbf1e6] text-[#8a6234]'
          }`}
        >
          {active ? <Check className="h-3 w-3" /> : <Lock className="h-3 w-3" />}
          {active ? 'Actif' : 'À régler'}
        </span>
      </div>

      <div className="p-4">
        <p className="display text-[18px] leading-tight">{album.title}</p>
        <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11.5px] text-muted">
          {album.eventDate && (
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3 w-3" /> {formatDate(album.eventDate)}
            </span>
          )}
          <span>{album.photoCount} photo{album.photoCount === 1 ? '' : 's'}</span>
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-line/70 pt-3 text-[11.5px] font-medium">
          <span className="text-ink-soft">{active ? 'Partager le lien' : `Payer ${money(album.amount)} FCFA`}</span>
          <ArrowRight className="h-3.5 w-3.5 text-gold transition-transform group-hover:translate-x-0.5" />
        </div>
      </div>
    </Link>
  );
}

export default function DashboardPage() {
  const { user } = useAuth();
  const [albums, setAlbums] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let alive = true;
    api
      .collectors()
      .then(({ collectors }) => alive && setAlbums(collectors))
      .catch((err) => alive && setError(err.message));
    return () => {
      alive = false;
    };
  }, []);

  const totalPhotos = albums?.reduce((sum, a) => sum + a.photoCount, 0) ?? 0;
  const active = albums?.filter((a) => a.status === 'paid').length ?? 0;
  const firstName = (user?.name || '').split(' ')[0] || '';

  return (
    <AppShell>
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="eyebrow">Mon espace</p>
          <h1 className="display mt-2 text-[32px] leading-tight sm:text-[38px]">
            {firstName ? `Bonjour ${firstName}.` : 'Bonjour.'}
          </h1>
          <p className="mt-1.5 text-[13px] text-muted">
            {albums === null
              ? 'Chargement de vos collecteurs…'
              : albums.length
                ? `${albums.length} collector${albums.length === 1 ? '' : 's'} · ${totalPhotos} photo${totalPhotos === 1 ? '' : 's'} au total`
                : 'Votre premier collector commence ici.'}
          </p>
        </div>
        {user?.isDemo ? (
          <Link to="/inscription" className="btn-ink self-start sm:self-auto">
            <Plus className="h-4 w-4" /> Créer mon collector
          </Link>
        ) : (
          <Link to="/nouveau" className="btn-ink self-start sm:self-auto">
            <Plus className="h-4 w-4" /> Nouveau mariage
          </Link>
        )}
      </div>

      {user?.isDemo && <DemoTour done={albums?.find((a) => a.status === 'paid')} />}

      {error && <div className="mt-6"><Alert>{error}</Alert></div>}

      {albums === null && !error && (
        <div className="mt-16 flex items-center justify-center gap-2 text-[13px] text-muted">
          <Spinner /> Chargement…
        </div>
      )}

      {albums && albums.length > 0 && (
        <>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {[
              { label: 'Collectors', value: albums.length, hint: 'créés' },
              { label: 'Actifs', value: active, hint: 'payés et ouverts' },
              { label: 'Photos', value: totalPhotos, hint: `max 400 par album` },
            ].map((stat) => (
              <div key={stat.label} className="rounded-[18px] border border-line bg-paper/70 px-4 py-3.5">
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-muted">{stat.label}</p>
                <p className="display mt-1 text-[26px] leading-none">{stat.value}</p>
                <p className="mt-1 text-[11px] text-muted">{stat.hint}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {albums.map((album) => (
              <AlbumCard key={album.id} album={album} />
            ))}

            <Link
              to={user?.isDemo ? '/inscription' : '/nouveau'}
              className="grid min-h-[240px] place-items-center rounded-[22px] border border-dashed border-gold/40 bg-blush/40 p-6 text-center transition-colors hover:bg-blush/70"
            >
              <div>
                <span className="mx-auto grid h-10 w-10 place-items-center rounded-full bg-paper text-gold shadow-card">
                  <Plus className="h-4 w-4" />
                </span>
                <p className="mt-3 text-[13.5px] font-semibold">{user?.isDemo ? 'Créer le vôtre' : 'Un autre mariage ?'}</p>
                <p className="mt-1 text-[11.5px] text-muted">{money(PRICE_FCFA)} FCFA · collector privé</p>
              </div>
            </Link>
          </div>
        </>
      )}

      {albums && albums.length === 0 && (
        <div className="mt-10 overflow-hidden rounded-[26px] border border-line bg-paper shadow-card">
          <div className="grid gap-0 md:grid-cols-[1fr_0.9fr]">
            <div className="p-7 sm:p-9">
              <p className="pill border-gold/25 bg-[#fbf4e9] text-[#84683b]">
                <Upload className="h-3.5 w-3.5" /> Prêt en 5 minutes
              </p>
              <h2 className="display mt-4 text-[26px] leading-tight">Créez le collector de votre mariage.</h2>
              <p className="mt-2.5 max-w-[330px] text-[12.5px] leading-relaxed text-muted">
                Donnez-lui un nom, une date, puis réglez {money(PRICE_FCFA)} FCFA. Vous recevez un lien à partager
                avec vos invités — ils déposent leurs photos, vous les retrouvez toutes ici.
              </p>
              <Link to="/nouveau" className="btn-ink mt-6">
                Créer mon collector <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="relative hidden min-h-[260px] md:block">
              <Photo src="/images/table.jpg" alt="Détail de table de mariage" className="absolute inset-0 h-full w-full" overlay />
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}
