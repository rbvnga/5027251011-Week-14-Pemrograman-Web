import { useEffect, useState } from "react";
import { getLagu, getMood, hapusLagu, tambahLagu, ubahLagu } from "./api";
import type { Lagu, LaguInput, Mood } from "./types";
import LaguForm from "./components/LaguForm";
import LaguCard from "./components/LaguCard";

type Notice = { jenis: "ok" | "galat"; teks: string };

const pesan = (e: unknown) => (e instanceof Error ? e.message : "Terjadi kesalahan.");

export default function App() {
  const [moods, setMoods] = useState<Mood[]>([]);
  const [lagu, setLagu] = useState<Lagu[]>([]);
  const [memuat, setMemuat] = useState(true);
  const [galatMuat, setGalatMuat] = useState("");
  const [percobaan, setPercobaan] = useState(0);
  const [notice, setNotice] = useState<Notice | null>(null);
  const [editing, setEditing] = useState<Lagu | null>(null);
  const [menyimpan, setMenyimpan] = useState(false);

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
    <div className="min-h-screen bg-stone-950 text-stone-100">
      <header className="mx-auto max-w-6xl px-4 pb-6 pt-10 text-center sm:px-6">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-amber-400">
          Koleksi lagu pribadi
        </p>
        <h1 className="mt-3 font-serif text-4xl sm:text-6xl">
          <em className="text-amber-400">Soundtrack</em> of My Memories
        </h1>
        <p className="mt-3 text-sm text-stone-400">
          {memuat ? "Membuka toples…" : `${lagu.length} lagu di dalam toples`}
        </p>
      </header>

      <main className="mx-auto grid max-w-6xl gap-8 px-4 pb-16 sm:px-6 lg:grid-cols-[360px_1fr]">
        <aside className="h-fit rounded-2xl border border-white/10 bg-stone-900 p-6 shadow-lg lg:sticky lg:top-6">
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
              className={`mb-4 flex items-start justify-between gap-3 rounded-xl border px-4 py-3 text-sm ${
                notice.jenis === "ok"
                  ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                  : "border-red-500/40 bg-red-500/10 text-red-300"
              }`}
            >
              <span>{notice.teks}</span>
              <button type="button" onClick={() => setNotice(null)} className="shrink-0 underline">
                Tutup
              </button>
            </div>
          )}

          {memuat ? (
            <p className="rounded-2xl border border-dashed border-white/20 p-12 text-center text-stone-400">
              Memuat data…
            </p>
          ) : galatMuat ? (
            <div className="rounded-2xl border border-red-500/40 bg-red-500/10 p-8 text-center">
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
            <p className="rounded-2xl border border-dashed border-white/20 p-12 text-center text-stone-400">
              Toplesmu masih kosong. Isi dengan lagu pertamamu lewat form.
            </p>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {lagu.map((l) => (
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
        </section>
      </main>

      <footer className="pb-10 text-center text-xs tracking-wider text-stone-500">5027251011</footer>
    </div>
  );
}