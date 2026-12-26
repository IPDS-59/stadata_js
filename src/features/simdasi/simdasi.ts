/** SIMDASI: the yearbook ("Daerah Dalam Angka") dataset. Text fields can hold HTML entities. */
export interface SimdasiRegion {
  /** 7-digit MFD code, used as `regionCode` */
  code: string;
  name: string;
  level: string;
}

export interface SimdasiSubject {
  id: string;
  /** Numeric subject id. Filter tables with this one, not with `id`. */
  mmsId: number;
  chapter: string;
  title: string;
  titleEn: string;
  tableIds: string[];
}

export interface SimdasiTable {
  id: string;
  code: string;
  title: string;
  titleEn: string;
  subject: string;
  mmsId: number;
  /** Years with data. Empty for master tables. */
  years: number[];
}

export interface SimdasiMasterTableDetail {
  title: string;
  titleEn: string;
  level: string;
  subject: string;
  columns: Record<string, unknown>;
}

export interface SimdasiTableDetail {
  title: string;
  titleEn: string;
  year: number;
  region: string;
  columns: Record<string, unknown>;
  rows: Record<string, unknown>[];
  availableYears: number[];
  source: string;
  notes: string;
}

type Json = Record<string, unknown>;

const text = (value: unknown): string => String(value ?? '');
const list = (value: unknown): unknown[] => (Array.isArray(value) ? value : []);

export const toSimdasiRegion = (json: Json): SimdasiRegion => ({
  code: text(json.kode),
  name: text(json.nama),
  level: text(json.satuan_lingkungan),
});

export const toSimdasiSubject = (json: Json): SimdasiSubject => ({
  id: text(json.id),
  mmsId: Number(json.mms_id || 0),
  chapter: text(json.bab),
  title: text(json.subject),
  titleEn: text(json.subject_en),
  tableIds: list(json.tabel).map(String),
});

export const toSimdasiTable = (json: Json): SimdasiTable => ({
  id: text(json.id_tabel),
  code: text(json.kode_tabel || json.kode_tabel_nasional),
  title: text(json.judul),
  titleEn: text(json.judul_en),
  subject: text(json.subject),
  mmsId: Number(json.mms_id || 0),
  years: list(json.ketersediaan_tahun).map(Number),
});

export const toSimdasiMasterTableDetail = (json: Json): SimdasiMasterTableDetail => ({
  title: text(json.judul),
  titleEn: text(json.judul_en),
  level: text(json.level_penyajian),
  subject: text(json.subject),
  columns: (json.kolom || {}) as Json,
});

export const toSimdasiTableDetail = (json: Json): SimdasiTableDetail => ({
  title: text(json.judul_tabel),
  titleEn: text(json.judul_tabel_en),
  year: Number(json.tahun_data || 0),
  region: text(json.wilayah),
  columns: (json.kolom || {}) as Json,
  rows: list(json.data) as Json[],
  availableYears: list(json.list_tahun_data).map(Number),
  source: text(json.sumber),
  notes: text(json.catatan),
});
