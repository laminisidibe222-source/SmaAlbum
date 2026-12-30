import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Logo } from '../components/Logo';
import { Footer } from '../components/Footer';
import { Alert, Spinner } from '../components/ui';
import { ArrowRight, Download, Heart, Lock } from '../components/Icons';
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
    <div className="lp-stage min-h-dvh">
      <div className="lp-sheet">
        <header className="lp-header">
          <Logo />
          <span aria-hidden="true" />
          <div className="lp-header-actions">
            <Link to="/inscription" className="lp-btn lp-btn-solid lp-btn-sm">
              Créer mon collector
            </Link>
          </div>
        </header>

        <main className="px-[clamp(18px,3.2vw,62px)] pb-[clamp(30px,4vw,60px)]">
          {!data && !error && (
            <div className="flex items-center justify-center gap-2 py-24 text-[13px] text-[#767f85]">
              <Spinner /> Ouverture de l’album…
            </div>
          )}

          {error && (
            <div className="mx-auto max-w-[460px] py-16 text-center">
              <Alert>{error}</Alert>
              <p className="mt-4 text-[12.5px] text-[#767f85]">
                Le lien est peut-être incomplet, ou l’album n’a pas encore été activé.
              </p>
            </div>
          )}

          {data && (
            <>
              <div className="text-center">
                <p className="lp-kicker">Album de mariage</p>
                {data.demo && (
                  <p className="lp-chip mt-3">
                    Album de démonstration — photos d’exemple
                  </p>
                )}
                <h1 className="lp-title mx-auto mt-4 max-w-[680px]">
                  {data.collector.coupleNames || data.collector.title}
                </h1>
                <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[12px] text-[#9aa4a9]">
                  {data.collector.eventDate && <span>{dateLabel(data.collector.eventDate)}</span>}
                  {data.collector.location && <span>{data.collector.location}</span>}
                  <span className="inline-flex items-center gap-1">
                    <Lock className="h-3 w-3" /> Privé
                  </span>
                </div>
                {data.collector.note && (
                  <p className="mx-auto mt-4 max-w-[440px] text-[12.5px] italic leading-relaxed text-[#767f85]">
                    « {data.collector.note} »
                  </p>
                )}
              </div>

              <div className="mt-10 flex items-center justify-between border-y border-[#e9e5d8] py-3">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#2d3134]">
                  {data.photos.length} photo{data.photos.length === 1 ? '' : 's'}
                </p>
                <p className="inline-flex items-center gap-1.5 text-[11.5px] text-[#767f85]">
                  <Heart className="h-3.5 w-3.5 text-[#f66f4d]" /> Ajoutées par les invités
                </p>
              </div>

              {data.photos.length === 0 ? (
                <div className="mt-12 rounded-[22px] border border-dashed border-[#e9e5d8] bg-white/60 py-16 text-center">
                  <p className="text-[13.5px] font-bold text-[#2d3134]">Les photos arrivent bientôt.</p>
                  <p className="mt-1 text-[12px] text-[#9aa4a9]">Cet album attend ses premiers clichés.</p>
                </div>
              ) : (
                <div className="mt-5 columns-2 gap-2.5 sm:columns-3 [&>*]:mb-2.5">
                  {data.photos.map((photo, index) => (
                    <div key={photo.id} className="group relative break-inside-avoid overflow-hidden rounded-[18px] bg-[#e9e5d8]">
                      <img
                        src={photo.data}
                        alt={`Photo ${index + 1} de l’album`}
                        className="w-full cursor-zoom-in object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                        loading="lazy"
                      />
                      <button
                        type="button"
                        onClick={() => setLightbox(photo)}
                        className="absolute inset-0 grid place-items-center bg-[#2d3134]/0 opacity-0 transition-all group-hover:bg-[#2d3134]/25 group-hover:opacity-100"
                        aria-label="Agrandir la photo"
                      >
                        <span className="rounded-full bg-[#faf8ed]/95 px-3 py-1.5 text-[10.5px] font-bold text-[#2d3134]">
                          <Download className="mr-1 inline h-3 w-3" /> Voir
                        </span>
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <div className="lp-price-card mt-14 text-center">
                <p className="lp-price-label">Votre mariage aussi</p>
                <h2 className="lp-h2 mx-auto mt-3 max-w-[440px] text-[#faf8ed]">
                  Un collector pour vos photos, en 5 minutes.
                </h2>
                <div className="mt-7 flex justify-center">
                  <Link to="/inscription" className="lp-btn lp-btn-solid">
                    Créer mon collector <ArrowRight />
                  </Link>
                </div>
              </div>
            </>
          )}
        </main>

        <Footer />
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-[#2d3134]/92 p-4"
          onClick={() => setLightbox(null)}
        >
          <img src={lightbox.data} alt="" className="max-h-[88vh] max-w-full rounded-2xl object-contain" />
          <a
            href={lightbox.data}
            download={`smaalbum-${lightbox.id}.jpg`}
            onClick={(e) => e.stopPropagation()}
            className="lp-btn lp-btn-light absolute bottom-6"
          >
            <Download className="h-3.5 w-3.5" /> Télécharger
          </a>
        </div>
      )}
    </div>
  );
}
