import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { Alert, Spinner } from '../components/ui';
import { Uploader } from '../components/Uploader';
import { ArrowLeft, ArrowRight, Calendar, Check, Copy, Link as LinkIcon, Lock, Pin, Shield, Trash } from '../components/Icons';
import { api } from '../lib/api';
import { useAuth } from '../context/AuthContext';

const money = (value) => new Intl.NumberFormat('fr-FR').format(value).replace(/\u202f/g, ' ');
const dateLabel = (value) =>
  value ? new Date(value).toLocaleDateString('fr-FR', { day: '2-digit', month: 'long', year: 'numeric' }) : null;

function Paywall({ album, onPaid, readOnly = false }) {
  const [busy, setBusy] = useState(false);
  const [demo, setDemo] = useState(false);
  const [error, setError] = useState('');

  const pay = async () => {
    setError('');
    setBusy(true);
    try {
      const result = await api.pay(album.id);
      if (result.url) {
        window.location.href = result.url;
        return;
      }
      setDemo(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const activateDemo = async () => {
    setBusy(true);
    setError('');
    try {
      await api.demoPay(album.id);
      onPaid();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto max-w-[560px]">
      <div className="card overflow-hidden">
        <div className="border-b border-line/80 bg-blush/50 px-6 py-5">
          <p className="inline-flex items-center gap-1.5 rounded-full bg-paper px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-wide text-[#8a6234]">
            <Lock className="h-3 w-3" /> Collector en attente
          </p>
          <h2 className="display mt-3 text-[24px] leading-tight">{album.title}</h2>
          <p className="mt-1 text-[12.5px] text-ink-soft/80">Le collector s’ouvre dès que le paiement est confirmé.</p>
        </div>

        <div className="px-6 py-6">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-muted">Paiement unique</p>
              <p className="display mt-1 text-[38px] leading-none">{money(album.amount)} <span className="text-[13px] font-sans font-medium text-muted">FCFA</span></p>
            </div>
            <span className="pill"><Shield className="h-3.5 w-3.5 text-gold" /> Via SasPay</span>
          </div>

          <div className="mt-5 space-y-2 border-y border-line/70 py-4">
            {[
              'Collector privé avec lien dédié',
              'Vos invités déposent leurs photos',
              'Jusqu’à 400 photos',
              'Aucun abonnement',
            ].map((line) => (
              <p key={line} className="flex items-center gap-2 text-[12px] text-ink-soft">
                <Check className="h-3.5 w-3.5 text-gold" /> {line}
              </p>
            ))}
          </div>

          {error && <div className="mt-4"><Alert>{error}</Alert></div>}

          {readOnly ? (
            <div className="mt-5 rounded-xl border border-[#ffd279] bg-[#fff6e2] p-4">
              <p className="text-[12px] font-semibold text-[#8a6234]">Compte de démonstration</p>
              <p className="mt-1 text-[11.5px] leading-relaxed text-[#8a6234]/90">
                Le paiement est désactivé ici. Sur votre compte, SasPay ouvre Wave, Orange Money ou carte
                bancaire, et l’album s’active dès la confirmation.
              </p>
              <Link to="/inscription" className="btn-ink mt-3 w-full py-3">
                Créer mon collector <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : !demo ? (
            <button type="button" onClick={pay} disabled={busy} className="btn-gold mt-5 w-full py-3.5">
              {busy ? <Spinner /> : null}
              {busy ? 'Ouverture du paiement…' : `Payer ${money(album.amount)} FCFA`}
              {!busy && <ArrowRight className="h-4 w-4" />}
            </button>
          ) : (
            <div className="mt-5 rounded-xl border border-[#ffd279] bg-[#fff6e2] p-4">
              <p className="text-[12px] font-semibold text-[#8a6234]">Mode démonstration</p>
              <p className="mt-1 text-[11.5px] leading-relaxed text-[#8a6234]/90">
                SasPay n’est pas encore configuré sur cette installation : la clé API manque. En attendant,
                activez le collector pour tester tout le parcours (dépôt, lien, album public).
              </p>
              <button type="button" onClick={activateDemo} disabled={busy} className="btn-ink mt-3 w-full py-3">
                {busy ? <Spinner /> : null} Activer sans paiement (démo)
              </button>
            </div>
          )}

          <p className="mt-3 text-center text-[11px] text-muted">Wave · Orange Money · carte bancaire</p>
        </div>
      </div>
    </div>
  );
}

export default function CollectorPage() {
  const { user } = useAuth();
  const isDemo = !!user?.isDemo;
  const { id } = useParams();
  const navigate = useNavigate();
  const [album, setAlbum] = useState(null);
  const [photos, setPhotos] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [lightbox, setLightbox] = useState(null);

  const load = useCallback(async () => {
    try {
      const data = await api.collector(id);
      setAlbum(data.collector);
      setPhotos(data.photos);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    load();
  }, [load]);

  const publicUrl = album ? `${window.location.origin}/album/${album.slug}` : '';

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(publicUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setError('Copie impossible — sélectionnez le lien à la main.');
    }
  };

  const removePhoto = async (photoId) => {
    const previous = photos;
    setPhotos((list) => list.filter((p) => p.id !== photoId));
    try {
      await api.deletePhoto(id, photoId);
    } catch (err) {
      setPhotos(previous);
      setError(err.message);
    }
  };

  if (loading) {
    return (
      <AppShell>
        <div className="flex items-center justify-center gap-2 py-24 text-[13px] text-muted">
          <Spinner /> Chargement du collector…
        </div>
      </AppShell>
    );
  }

  if (error && !album) {
    return (
      <AppShell>
        <div className="mx-auto max-w-[520px] py-16 text-center">
          <Alert>{error}</Alert>
          <button type="button" onClick={() => navigate('/tableau-de-bord')} className="btn-ghost mt-5">
            Retour à mes collecteurs
          </button>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell wide>
      <Link to="/tableau-de-bord" className="inline-flex items-center gap-1.5 text-[12px] font-medium text-muted hover:text-ink">
        <ArrowLeft className="h-3.5 w-3.5" /> Mes collecteurs
      </Link>

      {album.status !== 'paid' ? (
        <div className="mt-6">
          <Paywall album={album} onPaid={load} readOnly={isDemo} />
        </div>
      ) : (
        <>
          <div className="mt-4 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <h1 className="display text-[32px] leading-tight sm:text-[38px]">{album.title}</h1>
              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12px] text-muted">
                {album.eventDate && (
                  <span className="inline-flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" /> {dateLabel(album.eventDate)}</span>
                )}
                {album.location && (
                  <span className="inline-flex items-center gap-1.5"><Pin className="h-3.5 w-3.5" /> {album.location}</span>
                )}
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eef3ec] px-2 py-0.5 font-semibold text-[#4c6b4f]">
                  <Check className="h-3 w-3" /> Album actif
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <a href={publicUrl} target="_blank" rel="noreferrer" className="btn-ghost h-10 px-4 text-[12px]">
                <LinkIcon className="h-3.5 w-3.5" /> Voir l’album
              </a>
              <button type="button" onClick={copy} className="btn-ink h-10 px-4 text-[12px]">
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Lien copié' : 'Copier le lien'}
              </button>
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-1.5 rounded-[16px] border border-line bg-paper/70 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="truncate text-[11.5px] text-muted">Lien à partager : <span className="font-medium text-ink">{publicUrl}</span></p>
            <p className="text-[11px] font-medium text-ink-soft">{photos.length} / 400 photos</p>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
            {isDemo ? (
              <div className="self-start rounded-[22px] border border-line bg-paper p-5 shadow-card">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">Dépôt de photos</p>
                <p className="mt-2 text-[12.5px] leading-relaxed text-ink-soft">
                  Sur votre collector, vous et vos invités déposez ici leurs photos par glisser-déposer
                  (400 maximum, réduites dans le navigateur avant l’envoi).
                </p>
                <p className="mt-2 text-[11.5px] leading-relaxed text-muted">
                  Le compte de démonstration est en lecture seule : les {photos.length} photos de cet album
                  ont déjà été déposées.
                </p>
                <a
                  href={publicUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-ink mt-4 h-10 w-full px-4 text-[12px]"
                >
                  Ouvrir l’album final <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            ) : (
              <div className="rounded-[22px] border border-line bg-paper p-5 shadow-card">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">Ajouter des photos</p>
                <div className="mt-3">
                  <Uploader collectorId={album.id} remaining={400 - photos.length} onUploaded={load} />
                </div>
                <p className="mt-3 text-[11px] leading-relaxed text-muted">
                  Chaque photo est réduite dans votre navigateur (1800 px) avant l’envoi : rapide, et toujours nette.
                </p>
                {error && <div className="mt-3"><Alert>{error}</Alert></div>}
              </div>
            )}

            <div>
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">Photos du collector</p>
                <p className="text-[11px] text-muted">{photos.length} élément{photos.length === 1 ? '' : 's'}</p>
              </div>

              {photos.length === 0 ? (
                <div className="mt-3 grid h-[220px] place-items-center rounded-[18px] border border-dashed border-line bg-blush/30 text-center">
                  <div>
                    <p className="text-[13px] font-medium text-ink-soft">Aucune photo pour l’instant</p>
                    <p className="mt-1 text-[11.5px] text-muted">Partagez le lien, vos invités feront le reste.</p>
                  </div>
                </div>
              ) : (
                <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
                  {photos.map((photo) => (
                    <div key={photo.id} className="group relative aspect-square overflow-hidden rounded-xl bg-blush">
                      <img
                        src={photo.data}
                        alt=""
                        onClick={() => setLightbox(photo)}
                        className="h-full w-full cursor-zoom-in object-cover transition-transform duration-300 group-hover:scale-105"
                        loading="lazy"
                      />
                      {!isDemo && (
                        <button
                          type="button"
                          onClick={() => removePhoto(photo.id)}
                          className="absolute right-1.5 top-1.5 grid h-7 w-7 place-items-center rounded-full bg-ink/70 text-ivory opacity-0 transition-opacity group-hover:opacity-100 focus:opacity-100"
                          aria-label="Supprimer la photo"
                        >
                          <Trash className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </>
      )}

      {lightbox && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-ink/90 p-5" onClick={() => setLightbox(null)}>
          <img src={lightbox.data} alt="" className="max-h-[86vh] max-w-full rounded-xl object-contain" />
        </div>
      )}
    </AppShell>
  );
}
