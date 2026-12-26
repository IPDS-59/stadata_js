# SDGs Access API

The SDGs service at `/v1/sdgs`: goals, indicators and datasets. The SDK sends your API key as a `Token` header.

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

In a browser, the extra header causes a CORS preflight request. Call this service from a server.
