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
