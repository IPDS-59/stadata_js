# CSA Tables

Tables grouped by CSA (Classification of Statistical Activities) subject.

## Subject Categories

```typescript
const { fetchCsaSubjectCategoryList } = useCsaTables()

const result = await fetchCsaSubjectCategoryList({ domain: '0000' })
```

| Parameter | Type | Description |
|---|---|---|
| `domain` | `string` | Domain code (required) |

## Subjects

```typescript
const { fetchCsaSubjectList } = useCsaTables()

const result = await fetchCsaSubjectList({ domain: '0000', subjectCategoryId: 514 })
```

| Parameter | Type | Description |
|---|---|---|
| `domain` | `string` | Domain code (required) |
| `subjectCategoryId` | `number` | Category filter |
| `page` | `number` | Page |

## Table List

```typescript
const { fetchCsaTableList } = useCsaTables()

const result = await fetchCsaTableList({ domain: '0000', subjectId: 519, perPage: 10 })
```

| Parameter | Type | Description |
|---|---|---|
| `domain` | `string` | Domain code (required) |
| `subjectId` | `number` | Subject filter |
| `page` | `number` | Page |
| `perPage` | `number` | Items per page |

## Table Detail

```typescript
const { fetchCsaTableDetail } = useCsaTables()

const result = await fetchCsaTableDetail({ id: 'MjIxOSMx', domain: '0000' })

result.map((table) => table.html ?? table.dataContent)
```

| Parameter | Type | Description |
|---|---|---|
| `id` | `string` | ID from the table list |
| `domain` | `string` | Domain code |
| `lang` | `DataLanguage` | Language |

A static table (`source: "1"`) fills `html` and `excelUrl`. A dynamic table (`source: "2"`) fills `dataContent` and its label lists. When tested, a table with `source: "3"` returned an error from the BPS server.

## Data Types

```typescript
interface CsaSubjectCategory {
  id: number;
  title: string;
}

interface CsaSubject {
  id: number;
  title: string;
  categoryId: number;
  category: string;
  tableCount: number;
  description: string;
}

interface CsaTable {
  id: string;
  title: string;
  subjectId: number;
  subject: string;
  categoryId: number;
  category: string;
  /** "1" is a static table, "2" a dynamic table. */
  source: string;
  updatedAt: string;
}

interface CsaTableDetail {
  title: string;
  updatedAt: string;
  html: string | null;
  excelUrl: string | null;
  dataContent: Record<string, unknown> | null;
  variables: Record<string, unknown>[];
  derivedVariables: Record<string, unknown>[];
  verticalVariables: Record<string, unknown>[];
  years: Record<string, unknown>[];
  derivedPeriods: Record<string, unknown>[];
}
```
