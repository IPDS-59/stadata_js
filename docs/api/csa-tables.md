# Tabel CSA

Tabel yang dikelompokkan menurut subjek CSA (Classification of Statistical Activities).

## Kategori Subjek

```typescript
const { fetchCsaSubjectCategoryList } = useCsaTables()

const result = await fetchCsaSubjectCategoryList({ domain: '0000' })
```

| Parameter | Tipe | Keterangan |
|---|---|---|
| `domain` | `string` | Kode domain (wajib) |

## Subjek

```typescript
const { fetchCsaSubjectList } = useCsaTables()

const result = await fetchCsaSubjectList({ domain: '0000', subjectCategoryId: 514 })
```

| Parameter | Tipe | Keterangan |
|---|---|---|
| `domain` | `string` | Kode domain (wajib) |
| `subjectCategoryId` | `number` | Filter kategori |
| `page` | `number` | Halaman |

## Daftar Tabel

```typescript
const { fetchCsaTableList } = useCsaTables()

const result = await fetchCsaTableList({ domain: '0000', subjectId: 519, perPage: 10 })
```

| Parameter | Tipe | Keterangan |
|---|---|---|
| `domain` | `string` | Kode domain (wajib) |
| `subjectId` | `number` | Filter subjek |
| `page` | `number` | Halaman |
| `perPage` | `number` | Item per halaman |

## Detail Tabel

```typescript
const { fetchCsaTableDetail } = useCsaTables()

const result = await fetchCsaTableDetail({ id: 'MjIxOSMx', domain: '0000' })

result.map((table) => table.html ?? table.dataContent)
```

| Parameter | Tipe | Keterangan |
|---|---|---|
| `id` | `string` | ID dari daftar tabel |
| `domain` | `string` | Kode domain |
| `lang` | `DataLanguage` | Bahasa |

Tabel statis (`source: "1"`) mengisi `html` dan `excelUrl`. Tabel dinamis (`source: "2"`) mengisi `dataContent` beserta daftar labelnya. Saat diuji, tabel dengan `source: "3"` mengembalikan error dari server BPS.

## Tipe Data

```typescript
interface CsaSubjectCategory {
  id: number;
  title: string;
}

interface CsaSubject {
  id: number;
  title: string;
  categoryId: number;
  category: string;
  tableCount: number;
  description: string;
}

interface CsaTable {
  id: string;
  title: string;
  subjectId: number;
  subject: string;
  categoryId: number;
  category: string;
  /** "1" is a static table, "2" a dynamic table. */
  source: string;
  updatedAt: string;
}

interface CsaTableDetail {
  title: string;
  updatedAt: string;
  html: string | null;
  excelUrl: string | null;
  dataContent: Record<string, unknown> | null;
  variables: Record<string, unknown>[];
  derivedVariables: Record<string, unknown>[];
  verticalVariables: Record<string, unknown>[];
  years: Record<string, unknown>[];
  derivedPeriods: Record<string, unknown>[];
}
```
