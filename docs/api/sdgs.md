# SDGs & SDDS

Daftar variabel untuk SDGs (Tujuan Pembangunan Berkelanjutan) dan SDDS (Special Data Dissemination Standard). Hanya tersedia untuk domain pusat.

## SDGs

```typescript
const { fetchSdgList } = useSdgs()

const result = await fetchSdgList({ goal: 1, page: 1 })
```

| Parameter | Tipe | Keterangan |
|---|---|---|
| `goal` | `number` | Nomor tujuan, 1-17 |
| `page` | `number` | Halaman |

## SDDS

```typescript
const { fetchSddsList } = useSdgs()

const result = await fetchSddsList({ page: 1 })
```

| Parameter | Tipe | Keterangan |
|---|---|---|
| `page` | `number` | Halaman |
