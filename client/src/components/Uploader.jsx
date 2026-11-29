import { useRef, useState } from 'react';
import { compressImage } from '../lib/image';
import { api } from '../lib/api';
import { Alert, Spinner } from './ui';
import { Upload } from './Icons';

export function Uploader({ collectorId, remaining, onUploaded }) {
  const inputRef = useRef(null);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState({ done: 0, total: 0 });
  const [error, setError] = useState('');
  const [dragging, setDragging] = useState(false);

  const handleFiles = async (fileList) => {
    const files = Array.from(fileList || []).filter((f) => f.type.startsWith('image/'));
    if (!files.length || busy) return;

    setError('');
    setBusy(true);
    const allowed = Math.max(0, remaining);
    const batch = files.slice(0, allowed);
    setProgress({ done: 0, total: batch.length });

    try {
      for (let i = 0; i < batch.length; i += 1) {
        const prepared = await compressImage(batch[i]);
        await api.addPhoto(collectorId, prepared);
        setProgress({ done: i + 1, total: batch.length });
      }
      if (files.length > allowed) setError(`Limite atteinte : ${files.length - allowed} photo(s) n’ont pas été ajoutées.`);
      onUploaded?.();
    } catch (err) {
      setError(err.message);
      onUploaded?.();
    } finally {
      setBusy(false);
      setProgress({ done: 0, total: 0 });
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  return (
    <div>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          handleFiles(e.dataTransfer.files);
        }}
        onClick={() => !busy && inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && !busy && inputRef.current?.click()}
        className={`cursor-pointer rounded-[18px] border border-dashed px-5 py-8 text-center transition-colors ${
          dragging ? 'border-gold bg-blush/70' : 'border-line bg-blush/25 hover:border-gold/50 hover:bg-blush/40'
        } ${busy ? 'cursor-wait opacity-80' : ''}`}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
        {busy ? (
          <div className="flex flex-col items-center gap-2 text-muted">
            <Spinner className="h-5 w-5 text-gold" />
            <p className="text-[12.5px] font-medium text-ink-soft">
              Envoi {progress.done}/{progress.total}…
            </p>
          </div>
        ) : (
          <>
            <span className="mx-auto grid h-10 w-10 place-items-center rounded-full bg-paper text-gold shadow-card">
              <Upload className="h-4 w-4" />
            </span>
            <p className="mt-3 text-[13px] font-semibold">Déposez ou choisissez vos photos</p>
            <p className="mt-1 text-[11.5px] text-muted">
              JPEG, PNG, WebP · {remaining} place{remaining === 1 ? '' : 's'} restante{remaining === 1 ? '' : 's'}
            </p>
          </>
        )}
      </div>
      {error && <div className="mt-3"><Alert>{error}</Alert></div>}
    </div>
  );
}
