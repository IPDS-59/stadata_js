# Subjects

BPS statistical subjects — main data collection categories.

## List Subjects

```typescript
import { useSubjects, DataLanguage } from 'stadata-js'

const { fetchSubjectList } = useSubjects()

const result = await fetchSubjectList({
  domain: '7200',
  lang: DataLanguage.EN,
  page: 1,
  perPage: 10,
})
```

### Parameters

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `domain` | `string` | ✅ | BPS domain code |
| `lang` | `DataLanguage` | ❌ | Response language |
| `page` | `number` | ❌ | Page number |
| `perPage` | `number` | ❌ | Items per page |
| `subjectCategoryId` | `number` | ❌ | Filter by subject category ID (`subcat`) |
| `cancelToken` | `CancelToken` | ❌ | Request cancellation token |

## Data Type

```typescript
class Subject {
  id: number;
  name: string;
  nTable: number;       // Number of related tables
  subjectCategoryId: number;
}
```
