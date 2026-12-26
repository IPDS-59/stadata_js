# SDGs Access API

Layanan SDGs di `/v1/sdgs`: tujuan, indikator, dan dataset. SDK mengirim API key sebagai header `Token`.

```typescript
const sdg = useSdgAccess()

await sdg.fetchSdgAccessDetail()
await sdg.fetchSdgGoalList()
await sdg.fetchSdgGoalDetail({ id: 1 })
await sdg.fetchSdgIndicatorList({ goalNumber: 1 })
await sdg.fetchSdgIndicatorDetail({ id: 1 })
await sdg.fetchSdgDatasetList({ page: 1, perPage: 10 })
await sdg.fetchSdgDatasetDetail({ id: 5 })
await sdg.fetchSdgDatasetDataList({ id: 5 })
await sdg.fetchSdgDatasetCatalogueDetail({ id: 5 })
```

Di browser, header tambahan ini memicu request preflight CORS. Panggil layanan ini dari server.
