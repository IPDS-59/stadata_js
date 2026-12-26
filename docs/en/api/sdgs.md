# SDGs & SDDS

Variables for the SDGs (Sustainable Development Goals) and SDDS (Special Data Dissemination Standard) lists. Available for the central domain only.

## SDGs

```typescript
const { fetchSdgList } = useSdgs()

const result = await fetchSdgList({ goal: 1, page: 1 })
```

| Parameter | Type | Description |
|---|---|---|
| `goal` | `number` | Goal number, 1-17 |
| `page` | `number` | Page |
| `perPage` | `number` | Items per page |

## SDDS

```typescript
const { fetchSddsList } = useSdgs()

const result = await fetchSddsList({ page: 1 })
```

| Parameter | Type | Description |
|---|---|---|
| `page` | `number` | Page |
| `perPage` | `number` | Items per page |

## Data Types

```typescript
interface SdgIndicator {
  id: string;
  variableId: number;
  title: string;
  goal: string;
  goalName: string;
  subjectId: number;
  subject: string;
  unit: string | null;
}

interface SddsIndicator {
  variableId: number;
  title: string;
  subjectId: number;
  subject: string;
  unit: string | null;
}
```
