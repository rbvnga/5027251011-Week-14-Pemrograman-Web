import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import type { Lagu, LaguInput, Mood } from "../types";

type Props = {
  moods: Mood[];
  editing: Lagu | null;
  menyimpan: boolean;
  onSubmit: (data: LaguInput) => Promise<boolean>;
  onBatal: () => void;
};

const kosong = { judul: "", artis: "", moodId: "", cerita: "", link: "" };
type Form = typeof kosong;

const kelasInput =
  "w-full rounded-lg border border-white/15 bg-stone-950/60 px-3 py-2 text-sm placeholder:text-stone-500 focus:border-amber-400 focus:outline-none";

export default function LaguForm({ moods, editing, menyimpan, onSubmit, onBatal }: Props) {
  const [f, setF] = useState<Form>(
    editing
      ? {
          judul: editing.judul,
          artis: editing.artis,
          moodId: String(editing.moodId),
          cerita: editing.cerita ?? "",
          link: editing.link ?? "",
        }
      : kosong
  );
  const [err, setErr] = useState<Partial<Record<keyof Form, string>>>({});

  const ubah =
    (k: keyof Form) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setF({ ...f, [k]: e.target.value });

  async function kirim(e: FormEvent) {
    e.preventDefault();

    const baru: Partial<Record<keyof Form, string>> = {};
    if (!f.judul.trim()) baru.judul = "Judul wajib diisi.";
    if (!f.artis.trim()) baru.artis = "Nama artis wajib diisi.";
    if (!f.moodId) baru.moodId = "Pilih salah satu mood.";
    if (f.link.trim() && !/^https?:\/\/\S+$/i.test(f.link.trim())) {
      baru.link = "Link harus diawali http:// atau https://";
    }
    setErr(baru);
    if (Object.keys(baru).length > 0) return;

    const ok = await onSubmit({
      judul: f.judul.trim(),
      artis: f.artis.trim(),
      moodId: Number(f.moodId),
      cerita: f.cerita.trim() || null,
      link: f.link.trim() || null,
    });
    if (ok && !editing) setF(kosong); // form tambah dikosongkan setelah berhasil
  }

  return (
    <form onSubmit={kirim} noValidate className="space-y-4">
      <div>
        <label htmlFor="judul" className="mb-1 block text-xs uppercase tracking-widest text-stone-400">
          Judul lagu
        </label>
        <input id="judul" value={f.judul} onChange={ubah("judul")} maxLength={80}
          placeholder="Contoh: Riders on the Storm" className={kelasInput} />
        {err.judul && <p className="mt-1 text-xs text-red-400">{err.judul}</p>}
      </div>

      <div>
        <label htmlFor="artis" className="mb-1 block text-xs uppercase tracking-widest text-stone-400">
          Artis
        </label>
        <input id="artis" value={f.artis} onChange={ubah("artis")} maxLength={60}
          placeholder="Contoh: The Doors" className={kelasInput} />
        {err.artis && <p className="mt-1 text-xs text-red-400">{err.artis}</p>}
      </div>

      <div>
        <label htmlFor="mood" className="mb-1 block text-xs uppercase tracking-widest text-stone-400">
          Mood
        </label>
        <select id="mood" value={f.moodId} onChange={ubah("moodId")} className={kelasInput}>
          <option value="">Pilih mood…</option>
          {moods.map((m) => (
            <option key={m.id} value={m.id}>{m.nama}</option>
          ))}
        </select>
        {err.moodId && <p className="mt-1 text-xs text-red-400">{err.moodId}</p>}
      </div>

      <div>
        <label htmlFor="cerita" className="mb-1 block text-xs uppercase tracking-widest text-stone-400">
          Cerita singkat <span className="normal-case italic text-stone-500">opsional</span>
        </label>
        <textarea id="cerita" rows={3} value={f.cerita} onChange={ubah("cerita")} maxLength={200}
          placeholder="Di mana atau kapan lagu ini menempel di ingatanmu?" className={kelasInput} />
        <p className="mt-1 text-right text-xs text-stone-500">{f.cerita.length}/200</p>
      </div>

      <div>
        <label htmlFor="link" className="mb-1 block text-xs uppercase tracking-widest text-stone-400">
          Link lagu <span className="normal-case italic text-stone-500">opsional</span>
        </label>
        <input id="link" value={f.link} onChange={ubah("link")}
          placeholder="https://youtube.com/..." className={kelasInput} />
        {err.link && <p className="mt-1 text-xs text-red-400">{err.link}</p>}
      </div>

      <div className="flex flex-wrap gap-3 pt-2">
        <button
          type="submit"
          disabled={menyimpan}
          className="rounded-full bg-amber-400 px-6 py-2 text-sm font-medium text-stone-950 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {menyimpan ? "Menyimpan…" : editing ? "Simpan Perubahan" : "Simpan ke Toples"}
        </button>
        {editing && (
          <button
            type="button"
            onClick={onBatal}
            className="rounded-full border border-white/20 px-6 py-2 text-sm hover:border-amber-400 hover:text-amber-400"
          >
            Batal
          </button>
        )}
      </div>
    </form>
  );
}