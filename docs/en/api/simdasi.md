# SIMDASI

The dataset behind the regional yearbooks (Daerah Dalam Angka). Every method returns a `Result`. Regions are 7-digit MFD codes. Text from the server can hold HTML entities.

## Regions

```typescript
const { fetchSimdasiProvinceList, fetchSimdasiRegencyList, fetchSimdasiDistrictList } = useSimdasi()

await fetchSimdasiProvinceList()
await fetchSimdasiRegencyList({ parent: '3100000' })
await fetchSimdasiDistrictList({ parent: '3171000' })
```

## Subjects

```typescript
const { fetchSimdasiSubjectList } = useSimdasi()

await fetchSimdasiSubjectList({ regionCode: '3100000' })
```

## Table List

```typescript
const { fetchSimdasiTableList } = useSimdasi()

await fetchSimdasiTableList({ regionCode: '3100000' })
await fetchSimdasiTableList({ regionCode: '3100000', mmsId: 534 })
```

The subject filter takes `mmsId`, not `id`.

## Table Detail

```typescript
const { fetchSimdasiTableDetail } = useSimdasi()

const result = await fetchSimdasiTableDetail({
  regionCode: '3100000',
  year: 2021,
  tableId: 'UFpWMmJZOVZlZTJnc1pXaHhDV1hPQT09',
})
```

## Master Tables

```typescript
const { fetchSimdasiMasterTableList, fetchSimdasiMasterTableDetail } = useSimdasi()

await fetchSimdasiMasterTableList()
await fetchSimdasiMasterTableDetail({ tableId: 'UFpWMmJZOVZlZTJnc1pXaHhDV1hPQT09' })
```

An unknown region or table returns `NotFoundFailure`.
