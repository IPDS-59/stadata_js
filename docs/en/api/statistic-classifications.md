# Statistic Classifications

BPS classification systems — KBLI (Indonesian Standard Industrial Classification) and KBKI.

## List Statistic Classifications

::: warning Not working at the moment
When tested on December 26, 2026, the classification list and detail returned no data. The official BPS list endpoint answered "This service is currently unavailable".
:::

```typescript
import { useStatisticClassifications, DataLanguage, ClassificationType } from 'stadata-js'

const { fetchStatisticClassificationList } = useStatisticClassifications()

const result = await fetchStatisticClassificationList({
  lang: DataLanguage.EN,
  type: ClassificationType.KBLI_2020,
  keyword: 'agriculture',
  page: 1,
  perPage: 10,
})
```

### Parameters

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `lang` | `DataLanguage` | ❌ | Response language |
| `type` | `ClassificationType` | ❌ | Classification type (default: KBLI_2020) |
| `level` | `ClassificationLevel` | ❌ | Classification level filter |
| `keyword` | `string` | ❌ | Search keyword |
| `page` | `number` | ❌ | Page number |
| `perPage` | `number` | ❌ | Items per page |
| `cancelToken` | `CancelToken` | ❌ | Request cancellation token |

### ClassificationType

```typescript
enum ClassificationType {
  KBLI_2009 = 'kbli2009',
  KBLI_2015 = 'kbli2015',
  KBLI_2017 = 'kbli2017',
  KBLI_2020 = 'kbli2020',
  KBLI_2025 = 'kbli2025', // BPS Regulation No. 7/2025, effective Dec 18 2025
  KBKI_2015 = 'kbki2015',
}
```

## View Statistic Classification

```typescript
const { fetchStatisticClassificationDetail } = useStatisticClassifications()

const result = await fetchStatisticClassificationDetail({
  id: 'A',
  domain: '7200',
  lang: DataLanguage.EN,
})
```

### Parameters

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | `string \| number` | ✅ | Classification ID |
| `domain` | `string` | ✅ | BPS domain code |
| `lang` | `DataLanguage` | ❌ | Response language |

## Data Type

```typescript
class StatisticClassification {
  id: string;
  title: string;
  description: string | null;
  previous: string | null;
  flag: string | null;
  type: ClassificationType;
}
```
