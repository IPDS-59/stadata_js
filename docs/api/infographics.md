# Infographics

Infografis BPS — visualisasi data statistik dalam format gambar.

## List Infographics

```typescript
import { useInfographics, DataLanguage } from 'stadata-js'

const { fetchInfographicList } = useInfographics()

const result = await fetchInfographicList({
  domain: '7200',
  lang: DataLanguage.ID,
  page: 1,
  perPage: 10,
  keyword: 'inflasi',
})

result.match(
  ({ data }) => data.forEach(i => console.log(i.title, i.image)),
  (err) => console.error(err.message)
)
```

### Parameter

| Parameter | Tipe | Wajib | Keterangan |
|-----------|------|-------|------------|
| `domain` | `string` | ✅ | Kode domain BPS |
| `lang` | `DataLanguage` | ❌ | Bahasa respons |
| `page` | `number` | ❌ | Halaman (default: 1) |
| `perPage` | `number` | ❌ | Item per halaman |
| `keyword` | `string` | ❌ | Kata kunci pencarian |
| `cancelToken` | `CancelToken` | ❌ | Token untuk membatalkan request |

## View Infographic

::: info Sejak 2.7.0
Method ini mengembalikan `NotFoundFailure` jika ID tidak ditemukan. Versi sebelumnya mengembalikan data kosong.
:::

Detail infografis tersedia lewat class `StadataJS`:

```typescript
import { StadataJS } from 'stadata-js'

StadataJS.init({ apiKey: 'your-api-key' })

const result = await StadataJS.instance.view.infographic({ id: 1313, domain: '0000' })
```

## Tipe Data

```typescript
class Infographic {
  id: string;
  title: string;
  image: string;
  category: number;
  downloadUrl: string;
  description: string | null;
}
```
