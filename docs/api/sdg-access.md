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

## Parameter

```typescript
interface SdgAccessParams {
  cancelToken?: CancelToken;
}

interface SdgIdParams extends SdgAccessParams {
  id: number | string;
}

interface SdgGoalListParams extends SdgAccessParams {
  name?: string;
}

interface SdgIndicatorListParams extends SdgAccessParams {
  name?: string;
  number?: string;
  goalNumber?: number;
}

interface SdgDatasetListParams extends SdgAccessParams {
  page?: number;
  perPage?: number;
  name?: string;
  goalNumber?: number;
}
```

## Tipe Data

```typescript
interface SdgGoal {
  id: number;
  number: number;
  name: string;
  description: string;
}

interface SdgAccessIndicator {
  id: number;
  number: string;
  name: string;
  targetNumber: string;
  targetName: string;
  goal: SdgGoal;
}

interface SdgDataset {
  id: number;
  name: string;
  indicators: SdgAccessIndicator[];
  modifiedAt: string;
}

interface SdgDatasetValue {
  period: string;
  regionCode: string;
  regionLevel: string;
  regionName: string;
  categories: { name: string; category: string }[];
  value: string;
}

interface SdgDatasetCatalogue {
  values: SdgDatasetValue[];
  metadata: Record<string, unknown>;
}
```
