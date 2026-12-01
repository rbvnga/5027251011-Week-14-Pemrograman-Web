import type { Lagu } from "../types";

type Props = {
  lagu: Lagu;
  sedangEdit: boolean;
  onEdit: (l: Lagu) => void;
  onHapus: (l: Lagu) => void;
};

export default function LaguCard({ lagu, sedangEdit, onEdit, onHapus }: Props) {
  // Link hanya dirender kalau berprotokol http/https
  const link = lagu.link && /^https?:\/\//i.test(lagu.link) ? lagu.link : null;

  return (
    <article
      className={`flex flex-col gap-3 rounded-2xl border border-t-2 border-white/10 bg-stone-900/80 p-5 shadow-lg backdrop-blur-sm transition hover:-translate-y-1 ${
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