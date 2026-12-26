# Press Releases

Official BPS press releases — economic, demographic, and statistical announcements.

## List Press Releases

```typescript
import { usePressReleases, DataLanguage } from 'stadata-js'

const { fetchPressReleaseList } = usePressReleases()

const result = await fetchPressReleaseList({
  domain: '7200',
  lang: DataLanguage.EN,
  page: 1,
  perPage: 10,
  keyword: 'inflation',
  year: 2024,
  month: 1,
})
```

### Parameters

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `domain` | `string` | ✅ | BPS domain code |
| `lang` | `DataLanguage` | ❌ | Response language |
| `page` | `number` | ❌ | Page number (default: 1) |
| `perPage` | `number` | ❌ | Items per page |
| `keyword` | `string` | ❌ | Search keyword |
| `month` | `number` | ❌ | Month filter (1-12) |
| `year` | `number` | ❌ | Year filter |
| `cancelToken` | `CancelToken` | ❌ | Request cancellation token |

## View Press Release

::: info Since 2.7.0
This method returns `NotFoundFailure` when the ID does not exist. Earlier versions returned an empty record.
:::

```typescript
const { fetchPressReleaseDetail } = usePressReleases()

const result = await fetchPressReleaseDetail({
  id: 'release-id',
  domain: '7200',
  lang: DataLanguage.EN,
})
```

### Parameters

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | `string \| number` | ✅ | Press release ID |
| `domain` | `string` | ✅ | BPS domain code |
| `lang` | `DataLanguage` | ❌ | Response language |

## Data Type

```typescript
class PressRelease {
  id: number;
  subjectId: number;
  subject: string;
  title: string;
  abstract: string;
  releaseDate: string;
  updatedDate: string | null;
  pdf: string;
  size: string;
  slide: string;
  thumbnail: string;
}
```
