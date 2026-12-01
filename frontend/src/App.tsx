import { useEffect, useMemo, useState } from "react";
import { getLagu, getMood, hapusLagu, tambahLagu, ubahLagu } from "./api";
import type { Lagu, LaguInput, Mood } from "./types";
import LaguForm from "./components/LaguForm";
import LaguCard from "./components/LaguCard";

type Notice = { jenis: "ok" | "galat"; teks: string };

const pesan = (e: unknown) => (e instanceof Error ? e.message : "Terjadi kesalahan.");

const kelasChip = (aktif: boolean) =>
  `inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs transition ${
    aktif
      ? "border-amber-400 bg-amber-400/15 text-stone-100"
      : "border-white/20 bg-stone-900/60 text-stone-400 hover:text-stone-100"
  }`;

export default function App() {
  const [moods, setMoods] = useState<Mood[]>([]);
  const [lagu, setLagu] = useState<Lagu[]>([]);
  const [memuat, setMemuat] = useState(true);
  const [galatMuat, setGalatMuat] = useState("");
  const [percobaan, setPercobaan] = useState(0);
  const [notice, setNotice] = useState<Notice | null>(null);
  const [editing, setEditing] = useState<Lagu | null>(null);
  const [menyimpan, setMenyimpan] = useState(false);

  // Pencarian dan filter
  const [q, setQ] = useState("");
  const [filterMood, setFilterMood] = useState<number | null>(null);

  // GET: ambil mood dan lagu saat halaman dibuka (dan saat "Coba lagi")
  useEffect(() => {
    Promise.all([getMood(), getLagu()])
      .then(([m, l]) => {
        setMoods(m);
        setLagu(l);
      })
      .catch((e) => setGalatMuat(pesan(e)))
      .finally(() => setMemuat(false));
  }, [percobaan]);

  // Jumlah lagu per mood (untuk angka di tombol filter)
  const jumlahPerMood = useMemo(() => {
    const j: Record<number, number> = {};
    lagu.forEach((l) => {
      j[l.moodId] = (j[l.moodId] ?? 0) + 1;
    });
    return j;
  }, [lagu]);

  // Lagu yang tampil setelah dicari dan difilter
  const hasil = useMemo(() => {
    const kata = q.trim().toLowerCase();
    return lagu.filter(
      (l) =>
        (filterMood === null || l.moodId === filterMood) &&
        (!kata || l.judul.toLowerCase().includes(kata))
    );
  }, [lagu, q, filterMood]);

  const adaFilter = q.trim() !== "" || filterMood !== null;

  function resetFilter() {
    setQ("");
    setFilterMood(null);
  }

  function cobaLagi() {
    setMemuat(true);
    setGalatMuat("");
    setPercobaan((p) => p + 1);
  }

  // POST (tambah) atau PUT (ubah), tergantung ada tidaknya `editing`
  async function simpan(data: LaguInput): Promise<boolean> {
    setMenyimpan(true);
    setNotice(null);
    try {
      if (editing) await ubahLagu(editing.id, data);
      else await tambahLagu(data);

      setLagu(await getLagu()); // daftar diperbarui dari server (Neon)
      setNotice({ jenis: "ok", teks: editing ? "Perubahan tersimpan." : "Lagu masuk ke toples." });
      setEditing(null);
      return true;
    } catch (e) {
      setNotice({ jenis: "galat", teks: pesan(e) });
      return false;
    } finally {
      setMenyimpan(false);
    }
  }

  // DELETE
  async function hapus(l: Lagu) {
    if (!window.confirm(`Keluarkan "${l.judul}" dari toples?`)) return;
    setNotice(null);
    try {
      await hapusLagu(l.id);
      setLagu(await getLagu());
      if (editing?.id === l.id) setEditing(null);
      setNotice({ jenis: "ok", teks: "Lagu dikeluarkan dari toples." });
    } catch (e) {
      setNotice({ jenis: "galat", teks: pesan(e) });
    }
  }

  function mulaiEdit(l: Lagu) {
    setNotice(null);
    setEditing(l);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="min-h-screen text-stone-100">
      <header className="mx-auto max-w-6xl px-4 pb-6 pt-10 text-center sm:px-6">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-amber-400">
          Koleksi lagu pribadi
        </p>
        <h1 className="mt-3 font-serif text-4xl sm:text-6xl">
          <em className="text-amber-400">Soundtrack</em> of My Memories
        </h1>
        <p className="mt-3 text-sm text-stone-300">
          {memuat ? "Membuka toples…" : `${lagu.length} lagu di dalam toples`}
        </p>
      </header>

      <main className="mx-auto grid max-w-6xl gap-8 px-4 pb-16 sm:px-6 lg:grid-cols-[360px_1fr]">
        <aside className="h-fit rounded-2xl border border-white/10 bg-stone-900/80 p-6 shadow-lg backdrop-blur-sm lg:sticky lg:top-6">
          <h2 className="mb-5 font-serif text-2xl">
            {editing ? "Ubah lagu" : "Masukkan lagu ke toples"}
          </h2>
          {/* key membuat form dibuat ulang saat berpindah antara tambah dan ubah */}
          <LaguForm
            key={editing?.id ?? "baru"}
            moods={moods}
            editing={editing}
            menyimpan={menyimpan}
            onSubmit={simpan}
            onBatal={() => setEditing(null)}
          />
        </aside>

        <section>
          {notice && (
            <div
              role="alert"
              className={`mb-4 flex items-start justify-between gap-3 rounded-xl border px-4 py-3 text-sm backdrop-blur-sm ${
                notice.jenis === "ok"
                  ? "border-emerald-500/40 bg-emerald-950/70 text-emerald-300"
                  : "border-red-500/40 bg-red-950/70 text-red-300"
              }`}
            >
              <span>{notice.teks}</span>
              <button type="button" onClick={() => setNotice(null)} className="shrink-0 underline">
                Tutup
              </button>
            </div>
          )}

          {memuat ? (
            <p className="rounded-2xl border border-dashed border-white/20 bg-stone-900/60 p-12 text-center text-stone-300 backdrop-blur-sm">
              Memuat data…
            </p>
          ) : galatMuat ? (
            <div className="rounded-2xl border border-red-500/40 bg-red-950/70 p-8 text-center backdrop-blur-sm">
              <p className="font-serif text-xl text-red-300">Toples gagal dibuka</p>
              <p className="mt-1 text-sm text-red-200/80">{galatMuat}</p>
              <button
                type="button"
                onClick={cobaLagi}
                className="mt-4 rounded-full border border-red-400/50 px-5 py-2 text-sm hover:bg-red-500/20"
              >
                Coba lagi
              </button>
            </div>
          ) : lagu.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-white/20 bg-stone-900/60 p-12 text-center text-stone-300 backdrop-blur-sm">
              Toplesmu masih kosong. Isi dengan lagu pertamamu lewat form.
            </p>
          ) : (
            <>
              {/* Pencarian */}
              <div className="mb-4">
                <label htmlFor="cari" className="sr-only">
                  Cari judul lagu
                </label>
                <input
                  id="cari"
                  type="search"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Cari judul lagu…"
                  autoComplete="off"
                  className="w-full rounded-full border border-white/20 bg-stone-900/70 px-5 py-2.5 text-sm backdrop-blur-sm placeholder:text-stone-500 focus:border-amber-400 focus:outline-none"
                />
              </div>

              {/* Filter mood */}
              <div className="mb-3 flex flex-wrap gap-2" role="group" aria-label="Filter mood">
                <button
                  type="button"
                  onClick={() => setFilterMood(null)}
                  aria-pressed={filterMood === null}
                  className={kelasChip(filterMood === null)}
                >
                  Semua <span className="opacity-60">{lagu.length}</span>
                </button>
                {moods.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setFilterMood(filterMood === m.id ? null : m.id)}
                    aria-pressed={filterMood === m.id}
                    className={kelasChip(filterMood === m.id)}
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: m.warna }}
                      aria-hidden="true"
                    />
                    {m.nama}
                    <span className="opacity-60">{jumlahPerMood[m.id] ?? 0}</span>
                  </button>
                ))}
              </div>

              {/* Info hasil */}
              <div className="mb-4 flex items-center justify-between text-sm text-stone-300">
                <span aria-live="polite">
                  Menampilkan {hasil.length} dari {lagu.length} lagu
                </span>
                {adaFilter && (
                  <button type="button" onClick={resetFilter} className="text-amber-400 underline">
                    Reset filter
                  </button>
                )}
              </div>

              {hasil.length === 0 ? (
                <p className="rounded-2xl border border-dashed border-white/20 bg-stone-900/60 p-12 text-center text-stone-300 backdrop-blur-sm">
                  Tidak ada lagu yang cocok. Coba kata kunci atau mood yang lain.
                </p>
              ) : (
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {hasil.map((l) => (
                    <LaguCard
                      key={l.id}
                      lagu={l}
                      sedangEdit={editing?.id === l.id}
                      onEdit={mulaiEdit}
                      onHapus={hapus}
                    />
                  ))}
                </div>
              )}
            </>
          )}
        </section>
      </main>

      <footer className="pb-10 text-center text-xs tracking-wider text-stone-400">5027251011</footer>
    </div>
  );
}