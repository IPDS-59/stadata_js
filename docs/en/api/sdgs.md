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

## SDDS

```typescript
const { fetchSddsList } = useSdgs()

const result = await fetchSddsList({ page: 1 })
```

| Parameter | Type | Description |
|---|---|---|
| `page` | `number` | Page |
