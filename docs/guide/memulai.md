# Mulai Cepat

## Persyaratan

- Node.js >= 16.0.0
- API key dari [BPS WebAPI Platform](https://webapi.bps.go.id/)

## Instalasi

::: code-group

```bash [pnpm]
pnpm add stadata-js
```

```bash [npm]
npm install stadata-js
```

```bash [yarn]
yarn add stadata-js
```

:::

## Inisialisasi

Panggil `initStadata()` **sekali** di entry point aplikasi kamu:

```typescript
// main.ts / app.ts / index.ts
import { initStadata } from 'stadata-js'

initStadata({
  apiKey: 'your-api-key-here',
  debug: false, // optional
})
```

## Cara Penggunaan

Setelah `initStadata()` dipanggil, gunakan composables **di mana saja** tanpa perlu meneruskan client:

```typescript
import { usePublications, useDomains, useNews, DataLanguage } from 'stadata-js'

// Langsung pakai — tidak perlu import client atau instance apapun
const { fetchPublicationList, fetchPublicationDetail } = usePublications()
const { fetchDomainList } = useDomains()
const { fetchNewsList } = useNews()

// Fetch data
const result = await fetchPublicationList({
  domain: '7200',
  lang: DataLanguage.ID,
  page: 1,
  perPage: 10,
})

result.match(
  ({ data, pagination }) => {
    console.log(`Total: ${pagination.total}`)
    data.forEach(pub => console.log(pub.title))
  },
  (err) => console.error('Error:', err.message)
)
```

::: tip
Cukup panggil `initStadata()` **sekali** di entry point. Setelah itu semua composable bisa dipakai di file manapun tanpa import client.
:::

::: warning
Jika menggunakan composable sebelum `initStadata()` dipanggil, akan muncul error:
`[stadata-js] Client not initialized. Call initStadata({ apiKey: "..." }) first.`
:::

## Multiple Client (Advanced)

Jika perlu multiple client dengan API key berbeda, pass client secara explicit:

```typescript
import { createStadataClient, usePublications } from 'stadata-js'

const otherClient = createStadataClient({ apiKey: 'other-key' })
const { fetchPublicationList } = usePublications(otherClient) // explicit
```

## Migrasi ke v3

Versi 3 memiliki perubahan yang tidak kompatibel:

- Method detail hanya ada untuk data yang punya endpoint detail di server BPS: publikasi, berita resmi statistik, berita, tabel statis, infografis, dan klasifikasi.
- Method composable yang dihapus: `fetchSubjectDetail`, `fetchUnitDetail`, `fetchVariableDetail`, `fetchStrategicIndicatorDetail`. Gunakan method list lalu cari ID yang dibutuhkan.
- Method view `StadataJS` yang dihapus: `subject`, `subjectCategory`, `variable`, `verticalVariable`, `unit`, `period`, `derivedPeriod`, `derivedVariable`, `strategicIndicator`, `newsCategory`, `census`.
- `fetchNewList` dan `fetchNewDetail` menjadi `fetchNewsList` dan `fetchNewsDetail`.
- Request detail untuk ID yang tidak ada mengembalikan `NotFoundFailure`.
- Class `StadataJS` sudah deprecated dan akan dihapus di v4. Gunakan `initStadata()` dan composable.

## Composables yang Tersedia

| Composable | Fungsi |
|-----------|--------|
| `usePublications()` | `fetchPublicationList`, `fetchPublicationDetail` |
| `useDomains()` | `fetchDomainList` |
| `usePressReleases()` | `fetchPressReleaseList`, `fetchPressReleaseDetail` |
| `useStaticTables()` | `fetchStaticTableList`, `fetchStaticTableDetail` |
| `useDynamicTables()` | `fetchDynamicTableList` |
| `useInfographics()` | `fetchInfographicList` |
| `useNews()` | `fetchNewsList`, `fetchNewsDetail` |
| `useNewsCategories()` | `fetchNewsCategoryList` |
| `useVariables()` | `fetchVariableList` |
| `useVerticalVariables()` | `fetchVerticalVariableList` |
| `useDerivedVariables()` | `fetchDerivedVariableList` |
| `useSubjects()` | `fetchSubjectList` |
| `useSubjectCategories()` | `fetchSubjectCategoryList` |
| `useUnits()` | `fetchUnitList` |
| `usePeriods()` | `fetchPeriodList` |
| `useDerivedPeriods()` | `fetchDerivedPeriodList` |
| `useStrategicIndicators()` | `fetchStrategicIndicatorList` |
| `useStatisticClassifications()` | `fetchStatisticClassificationList`, `fetchStatisticClassificationDetail` |
| `useCensus()` | `fetchCensusList` |
| `useTrade()` | `fetchTradeData`, `fetchTradeYearList`, `fetchPortList`, `fetchCountryList`, `fetchHsCodeList` |
| `useCsaTables()` | `fetchCsaSubjectCategoryList`, `fetchCsaSubjectList`, `fetchCsaTableList`, `fetchCsaTableDetail` |
| `useSdgs()` | `fetchSdgList`, `fetchSddsList` |
| `useSdgAccess()` | `fetchSdgAccessDetail`, `fetchSdgGoalList`, `fetchSdgGoalDetail`, `fetchSdgIndicatorList`, `fetchSdgIndicatorDetail`, `fetchSdgDatasetList`, `fetchSdgDatasetDetail`, `fetchSdgDatasetDataList`, `fetchSdgDatasetCatalogueDetail` |
| `useSimdasi()` | `fetchSimdasiProvinceList`, `fetchSimdasiRegencyList`, `fetchSimdasiDistrictList`, `fetchSimdasiSubjectList`, `fetchSimdasiTableList`, `fetchSimdasiTableDetail`, `fetchSimdasiMasterTableList`, `fetchSimdasiMasterTableDetail` |

## Langkah Selanjutnya

- [Konfigurasi Lengkap →](./konfigurasi)
- [Penanganan Error →](./error-handling)
- [API Reference →](../api/domains)
