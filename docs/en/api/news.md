# News

Latest BPS news — announcements, data releases, and statistical information.

## List News

```typescript
import { useNews, DataLanguage } from 'stadata-js'

const { fetchNewsList } = useNews()

const result = await fetchNewsList({
  domain: '7200',
  lang: DataLanguage.EN,
  page: 1,
  perPage: 10,
  keyword: 'census',
  newsCategoryId: 'Statistik Lain',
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
| `newsCategoryId` | `string` | ❌ | `id` from the news category list, for example `'Statistik Lain'` |
| `month` | `number` | ❌ | Month filter (1-12) |
| `year` | `number` | ❌ | Year filter |
| `cancelToken` | `CancelToken` | ❌ | Request cancellation token |

## View News

::: info Since 2.7.0
This method returns `NotFoundFailure` when the ID does not exist. Earlier versions returned an empty record.
:::

```typescript
const { fetchNewsDetail } = useNews()

const result = await fetchNewsDetail({
  id: 'news-id',
  domain: '7200',
  lang: DataLanguage.EN,
})
```

### Parameters

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | `string \| number` | ✅ | News ID |
| `domain` | `string` | ✅ | BPS domain code |
| `lang` | `DataLanguage` | ❌ | Response language |

## Data Type

```typescript
class News {
  id: string;
  title: string;
  content: string;
  releaseDate: string;
  categoryId: number;          // always 0, use categoryKey
  categoryKey: string | null;
  categoryName: string | null;
  picture: string | null;
}
```
