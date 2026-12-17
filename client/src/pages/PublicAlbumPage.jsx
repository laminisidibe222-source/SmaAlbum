import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Logo } from '../components/Logo';
import { Footer } from '../components/Footer';
import { Alert, Spinner } from '../components/ui';
import { Download, Heart, Lock } from '../components/Icons';
import { api } from '../lib/api';

const dateLabel = (value) =>
  value ? new Date(value).toLocaleDateString('fr-FR', { day: '2-digit', month: 'long', year: 'numeric' }) : null;

export default function PublicAlbumPage() {
  const { slug } = useParams();
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    let alive = true;
    api
      .publicAlbum(slug)
      .then((payload) => alive && setData(payload))
      .catch((err) => alive && setError(err.message));
    return () => {
      alive = false;
    };
  }, [slug]);

  return (
    <div className="min-h-dvh bg-ivory">
      <header className="border-b border-line/80">
        <div className="mx-auto flex h-[66px] max-w-[1120px] items-center justify-between px-5 sm:px-8">
          <Logo />
          <Link to="/" className="btn-ghost h-9 px-4 text-[12px]">
            Créer mon collector
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-[1120px] px-5 py-12 sm:px-8">
        {!data && !error && (
          <div className="flex items-center justify-center gap-2 py-24 text-[13px] text-muted">
            <Spinner /> Ouverture de l’album…
          </div>
        )}

        {error && (
          <div className="mx-auto max-w-[460px] py-16 text-center">
            <Alert>{error}</Alert>
            <p className="mt-4 text-[12.5px] text-muted">
              Le lien est peut-être incomplet, ou l’album n’a pas encore été activé.
            </p>
          </div>
        )}

        {data && (
          <>
            <div className="text-center">
              <p className="eyebrow">Album de mariage</p>
              {data.demo && (
                <p className="mx-auto mt-3 inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-[#fbf4e9] px-3 py-1 text-[11px] font-medium text-[#7d6134]">
                  Album de démonstration — photos d’exemple
                </p>
              )}
              <h1 className="display mx-auto mt-3 max-w-[620px] text-[34px] leading-[1.05] sm:text-[46px]">
                {data.collector.coupleNames || data.collector.title}
              </h1>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[12px] text-muted">
                {data.collector.eventDate && <span>{dateLabel(data.collector.eventDate)}</span>}
                {data.collector.location && <span>{data.collector.location}</span>}
                <span className="inline-flex items-center gap-1">
                  <Lock className="h-3 w-3" /> Privé
                </span>
              </div>
              {data.collector.note && (
                <p className="mx-auto mt-4 max-w-[420px] text-[12.5px] italic leading-relaxed text-ink-soft">« {data.collector.note} »</p>
              )}
            </div>

            <div className="mt-10 flex items-center justify-between border-y border-line/70 py-3">
              <p className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-muted">
                {data.photos.length} photo{data.photos.length === 1 ? '' : 's'}
              </p>
              <p className="inline-flex items-center gap-1.5 text-[11.5px] text-muted">
                <Heart className="h-3.5 w-3.5 text-gold" /> Ajoutées par les invités
              </p>
            </div>

            {data.photos.length === 0 ? (
              <div className="mt-12 rounded-[22px] border border-dashed border-line bg-paper/60 py-16 text-center">
                <p className="text-[13.5px] font-medium">Les photos arrivent bientôt.</p>
                <p className="mt-1 text-[12px] text-muted">Cet album attend ses premiers clichés.</p>
              </div>
            ) : (
              <div className="mt-5 columns-2 gap-2.5 sm:columns-3 [&>*]:mb-2.5">
                {data.photos.map((photo, index) => (
                  <div key={photo.id} className="group relative break-inside-avoid overflow-hidden rounded-xl bg-blush">
                    <img
                      src={photo.data}
                      alt={`Photo ${index + 1} de l’album`}
                      className="w-full cursor-zoom-in object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                      loading="lazy"
                    />
                    <button
                      type="button"
                      onClick={() => setLightbox(photo)}
                      className="absolute inset-0 grid place-items-center bg-ink/0 opacity-0 transition-all group-hover:bg-ink/20 group-hover:opacity-100"
                      aria-label="Agrandir la photo"
                    >
                      <span className="rounded-full bg-ivory/90 px-3 py-1.5 text-[10.5px] font-semibold text-ink">
                        <Download className="mr-1 inline h-3 w-3" /> Voir
                      </span>
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-14 rounded-[24px] bg-ink px-6 py-10 text-center">
              <p className="eyebrow text-gold-soft">Votre mariage aussi</p>
              <h2 className="display mx-auto mt-3 max-w-[420px] text-[26px] leading-tight text-ivory">
                Un collector pour vos photos, en 5 minutes.
              </h2>
              <Link to="/inscription" className="btn-gold mt-6 px-6 py-3">
                Créer mon collector
              </Link>
            </div>
          </>
        )}
      </main>

      <Footer />

      {lightbox && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-ink/92 p-4" onClick={() => setLightbox(null)}>
          <img src={lightbox.data} alt="" className="max-h-[88vh] max-w-full rounded-lg object-contain" />
          <a
            href={lightbox.data}
            download={`smaalbum-${lightbox.id}.jpg`}
            onClick={(e) => e.stopPropagation()}
            className="absolute bottom-6 inline-flex items-center gap-2 rounded-full bg-ivory px-4 py-2 text-[12px] font-semibold text-ink"
          >
            <Download className="h-3.5 w-3.5" /> Télécharger
          </a>
        </div>
      )}
    </div>
  );
}
