export type Mood = {
  id: number;
  kode: string;
  nama: string;
  warna: string;
};

export type Lagu = {
  id: number;
  judul: string;
  artis: string;
  cerita: string | null;
  link: string | null;
  dibuat: string;
  diubah: string;
  moodId: number;
  mood: Mood;
};

// Data yang dikirim saat menambah atau mengubah
export type LaguInput = {
  judul: string;
  artis: string;
  moodId: number;
  cerita: string | null;
  link: string | null;
};