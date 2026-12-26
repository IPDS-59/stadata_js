# Trade

Data perdagangan ekspor/impor BPS.

## Fetch Trade Data

```typescript
import { useTrade, TradeSource, TradePeriod, HSCodeType } from 'stadata-js'

const { fetchTradeData } = useTrade()

// Data ekspor bulanan
const result = await fetchTradeData({
  source: TradeSource.Export,
  period: TradePeriod.Monthly,
  hsCode: '01',
  hsType: HSCodeType.TwoDigit,
  year: '2023',
})

result.match(
  (data) => console.log(data),
  (err) => console.error(err.message)
)
```

### Parameter

| Parameter | Tipe | Wajib | Keterangan |
|-----------|------|-------|------------|
| `source` | `TradeSource` | ✅ | Sumber data |
| `period` | `TradePeriod` | ✅ | Periode data |
| `hsCode` | `string` | ✅ | Kode HS. Gunakan `;` untuk multiple kode |
| `hsType` | `HSCodeType` | ✅ | Tipe kode HS |
| `year` | `string` | ✅ | Tahun data |
| `cancelToken` | `CancelToken` | ❌ | Token untuk membatalkan request |

### Enums

```typescript
enum TradeSource {
  Export = 1,
  Import = 2,
}

enum TradePeriod {
  Monthly = 1,
  Annually = 2,
}

enum HSCodeType {
  TwoDigit = 1,  // 2-digit HS code
  Full = 2,      // Full HS code
}
```

### Contoh Multiple HS Code

```typescript
// Data ekspor untuk beberapa HS code
const result = await fetchTradeData({
  source: TradeSource.Export,
  period: TradePeriod.Monthly,
  hsCode: '01;02;03',        // Multiple dengan separator ;
  hsType: HSCodeType.TwoDigit,
  year: '2023',
})
```

## Daftar Referensi

```typescript
const { fetchTradeYearList, fetchPortList, fetchCountryList, fetchHsCodeList } = useTrade()

await fetchTradeYearList()
await fetchPortList({ page: 1, limit: 20 })
await fetchCountryList({ page: 1, limit: 20 })
await fetchHsCodeList({ type: 4, keyword: 'coffee' })
```

| Parameter | Tipe | Keterangan |
|---|---|---|
| `page` | `number` | Halaman |
| `limit` | `number` | Item per halaman |
| `type` | `number` | Jenis kode HS (hanya `fetchHsCodeList`) |
| `keyword` | `string` | Kata kunci (hanya `fetchHsCodeList`) |

## Tipe Data Referensi

```typescript
interface TradeYear {
  year: number;
  description: string;
}

interface Port {
  id: string;
  name: string;
  provinceId: string;
  province: string;
}

interface Country {
  id: string;
  name: string;
}

interface HsCode {
  id: string;
  label: string;
  edition: string;
}
```
