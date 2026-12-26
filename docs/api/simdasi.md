# SIMDASI

Dataset publikasi Daerah Dalam Angka. Semua method mengembalikan `Result`. ID wilayah adalah kode MFD 7 digit. Teks dari server dapat berisi entitas HTML.

## Wilayah

```typescript
const { fetchSimdasiProvinceList, fetchSimdasiRegencyList, fetchSimdasiDistrictList } = useSimdasi()

await fetchSimdasiProvinceList()
await fetchSimdasiRegencyList({ parent: '3100000' })
await fetchSimdasiDistrictList({ parent: '3171000' })
```

## Subjek

```typescript
const { fetchSimdasiSubjectList } = useSimdasi()

await fetchSimdasiSubjectList({ regionCode: '3100000' })
```

## Daftar Tabel

```typescript
const { fetchSimdasiTableList } = useSimdasi()

await fetchSimdasiTableList({ regionCode: '3100000' })
await fetchSimdasiTableList({ regionCode: '3100000', mmsId: 534 })
```

Filter subjek memakai `mmsId`, bukan `id`.

## Detail Tabel

```typescript
const { fetchSimdasiTableDetail } = useSimdasi()

const result = await fetchSimdasiTableDetail({
  regionCode: '3100000',
  year: 2021,
  tableId: 'UFpWMmJZOVZlZTJnc1pXaHhDV1hPQT09',
})
```

## Tabel Induk

```typescript
const { fetchSimdasiMasterTableList, fetchSimdasiMasterTableDetail } = useSimdasi()

await fetchSimdasiMasterTableList()
await fetchSimdasiMasterTableDetail({ tableId: 'UFpWMmJZOVZlZTJnc1pXaHhDV1hPQT09' })
```

Wilayah atau tabel yang tidak ditemukan mengembalikan `NotFoundFailure`.

## Parameter

```typescript
interface SimdasiParams {
  cancelToken?: CancelToken;
}

interface SimdasiParentParams extends SimdasiParams {
  /** MFD code of the province or regency */
  parent: string;
}

interface SimdasiRegionParams extends SimdasiParams {
  /** 7-digit MFD code */
  regionCode: string;
}

interface SimdasiTableListParams extends SimdasiRegionParams {
  /** `mmsId` of a subject from `fetchSimdasiSubjectList` */
  mmsId?: number;
}

interface SimdasiMasterTableParams extends SimdasiParams {
  tableId: string;
}

interface SimdasiTableParams extends SimdasiRegionParams {
  tableId: string;
  year: number;
}
```

## Tipe Data

```typescript
interface SimdasiRegion {
  /** 7-digit MFD code, used as `regionCode` */
  code: string;
  name: string;
  level: string;
}

interface SimdasiSubject {
  id: string;
  /** Numeric subject id. Filter tables with this one, not with `id`. */
  mmsId: number;
  chapter: string;
  title: string;
  titleEn: string;
  tableIds: string[];
}

interface SimdasiTable {
  id: string;
  code: string;
  title: string;
  titleEn: string;
  subject: string;
  mmsId: number;
  /** Years with data. Empty for master tables. */
  years: number[];
}

interface SimdasiMasterTableDetail {
  title: string;
  titleEn: string;
  level: string;
  subject: string;
  columns: Record<string, unknown>;
}

interface SimdasiTableDetail {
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
```
