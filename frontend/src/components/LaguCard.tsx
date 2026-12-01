import type { Lagu } from "../types";

type Props = {
  lagu: Lagu;
  sedangEdit: boolean;
  onEdit: (l: Lagu) => void;
  onHapus: (l: Lagu) => void;
};

// Satu roda kaset: cincin luar, cincin putus-putus, dan titik berwarna mood
function Reel({ warna }: { warna: string }) {
  return (
    <span
      className="relative z-10 grid size-10 place-items-center rounded-full border-2 border-white/25 bg-stone-900 [animation-duration:3s] group-hover:animate-spin motion-reduce:animate-none"
    >
      <span className="absolute inset-1 rounded-full border-2 border-dashed border-white/20" />
      <span className="size-3 rounded-full" style={{ backgroundColor: warna }} />
    </span>
  );
}

export default function LaguCard({ lagu, sedangEdit, onEdit, onHapus }: Props) {
  // Link hanya dirender kalau berprotokol http/https
  const link = lagu.link && /^https?:\/\//i.test(lagu.link) ? lagu.link : null;

  return (
    <article
      className={`group flex flex-col gap-3 rounded-2xl border border-t-2 border-white/10 bg-stone-900/80 p-5 shadow-lg backdrop-blur-sm transition hover:-translate-y-1 ${
        sedangEdit ? "ring-1 ring-amber-400" : ""
      }`}
      style={{ borderTopColor: lagu.mood.warna }}
    >
      <span
        className="text-xs font-medium uppercase tracking-widest"
        style={{ color: lagu.mood.warna }}
      >
        {lagu.mood.nama}
      </span>

      <div>
        <h3 className="font-serif text-2xl leading-tight break-words">{lagu.judul}</h3>
        <p className="mt-1 text-sm text-stone-300">{lagu.artis}</p>
      </div>

      {/* Jendela kaset: dua roda dengan pita di tengah */}
      <div
        aria-hidden="true"
        className="relative flex items-center justify-between rounded-full border border-white/10 bg-stone-950/60 px-6 py-3"
      >
        <span className="absolute inset-x-10 top-1/2 h-px bg-white/25" />
        <Reel warna={lagu.mood.warna} />
        <Reel warna={lagu.mood.warna} />
      </div>

      <p className="min-h-12 font-serif text-base italic text-stone-200">
        {lagu.cerita ? (
          `“${lagu.cerita}”`
        ) : (
          <span className="text-stone-400">Belum ada cerita.</span>
        )}
      </p>

      <div className="mt-auto flex items-center justify-end gap-1 border-t border-white/10 pt-3 text-sm">
        {link && (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md px-3 py-1 text-amber-400 hover:bg-white/10"
          >
            Putar
          </a>
        )}
        <button
          type="button"
          onClick={() => onEdit(lagu)}
          className="rounded-md px-3 py-1 text-stone-200 hover:bg-white/10"
        >
          Edit
        </button>
        <button
          type="button"
          onClick={() => onHapus(lagu)}
          className="rounded-md px-3 py-1 text-stone-200 hover:bg-red-500/20 hover:text-red-400"
        >
          Hapus
        </button>
      </div>
    </article>
  );
}