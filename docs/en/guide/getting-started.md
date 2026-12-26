# Getting Started

## Requirements

- Node.js >= 16.0.0
- API key from [BPS WebAPI Platform](https://webapi.bps.go.id/)

## Installation

```bash
pnpm add stadata-js
# or npm install stadata-js / yarn add stadata-js
```

## Initialization

Call `initStadata()` **once** at your app entry point:

```typescript
// main.ts / app entry point
import { initStadata } from 'stadata-js'

initStadata({ apiKey: 'your-api-key-here' })
```

## Usage

After `initStadata()`, use composables **anywhere** — no client reference needed:

```typescript
import { usePublications, useDomains, DataLanguage } from 'stadata-js'

const { fetchPublicationList, fetchPublicationDetail } = usePublications()
const { fetchDomainList } = useDomains()

const result = await fetchPublicationList({
  domain: '7200',
  lang: DataLanguage.EN,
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

## Migration to v3

Version 3 has these breaking changes:

- Detail methods exist only where the BPS server has a detail endpoint: publications, press releases, news, static tables, infographics and statistic classifications.
- Removed composable methods: `fetchSubjectDetail`, `fetchUnitDetail`, `fetchVariableDetail`, `fetchStrategicIndicatorDetail`. Use the list method and find the ID you need.
- Removed `StadataJS` view methods: `subject`, `subjectCategory`, `variable`, `verticalVariable`, `unit`, `period`, `derivedPeriod`, `derivedVariable`, `strategicIndicator`, `newsCategory`, `census`.
- `fetchNewList` and `fetchNewDetail` are now `fetchNewsList` and `fetchNewsDetail`.
- A detail request for a missing ID returns `NotFoundFailure`.
- The `StadataJS` class is deprecated and will be removed in v4.

### From the `StadataJS` class (deprecated)

```typescript
await StadataJS.init({ apiKey: 'key' })
const publications = await StadataJS.instance.list.publications({ domain: '7200' })
```

### To composables

```typescript
import { initStadata, usePublications } from 'stadata-js'

initStadata({ apiKey: 'key' })

const { fetchPublicationList } = usePublications()
const publications = await fetchPublicationList({ domain: '7200' })
```

## Advanced: Multiple Clients

```typescript
import { createStadataClient, usePublications } from 'stadata-js'

const client = createStadataClient({ apiKey: 'other-key' })
const { fetchPublicationList } = usePublications(client)
```

## Next Steps

- [Configuration →](./configuration)
- [Error Handling →](./error-handling)
- [API Reference →](../api/domains)
