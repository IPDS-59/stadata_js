import { createStadataClient } from '../../client';

let lastUrl = '';
let lastHeaders: Record<string, string> = {};
const respond = (data: unknown): void => {
  global.fetch = ((url: string, init: { headers: Record<string, string> }) => {
    lastUrl = url;
    lastHeaders = init.headers;
    return Promise.resolve({ ok: true, json: () => Promise.resolve({ data }) });
  }) as unknown as typeof fetch;
};
const sdg = createStadataClient({ apiKey: 'k' }).useSdgAccess();
const base = 'https://webapi.bps.go.id/v1/sdgs';

describe('SDGs access API', () => {
  it.each([
    [(): Promise<unknown> => sdg.fetchSdgAccessDetail(), ''],
    [(): Promise<unknown> => sdg.fetchSdgGoalList(), '/goals'],
    [(): Promise<unknown> => sdg.fetchSdgGoalDetail({ id: 1 }), '/goals/1'],
    [(): Promise<unknown> => sdg.fetchSdgIndicatorList(), '/indicators'],
    [(): Promise<unknown> => sdg.fetchSdgIndicatorDetail({ id: 1 }), '/indicators/1'],
    [(): Promise<unknown> => sdg.fetchSdgDatasetList({ page: 2 }), '/datasets?page%5Bnumber%5D=1'],
    [(): Promise<unknown> => sdg.fetchSdgDatasetDetail({ id: 5 }), '/datasets/5'],
    [(): Promise<unknown> => sdg.fetchSdgDatasetDataList({ id: 5 }), '/datasets/5/data'],
    [
      (): Promise<unknown> => sdg.fetchSdgDatasetCatalogueDetail({ id: 5 }),
      '/datasets/5/catalogue',
    ],
  ])('requests %#: %s', async (call, path) => {
    respond({});

    const result = await call();

    expect(lastUrl.startsWith(base + path)).toBe(true);
    expect(lastUrl).not.toContain('key=');
    expect(lastHeaders.Token).toBe('k');
    expect(result).not.toHaveProperty('error');
  });

  it('maps dataset values and drops empty categories', async () => {
    respond([
      {
        period: '2018',
        region: { regionLevel: 'Nasional' },
        itemCategory1: { categoryName: 'Kota', itemCategoryName: 'Wilayah' },
        itemCategory2: { categoryName: '' },
        value: '83.32',
      },
    ]);

    const result = await sdg.fetchSdgDatasetDataList({ id: 5 });

    expect(result._unsafeUnwrap()[0]).toMatchObject({
      period: '2018',
      regionLevel: 'Nasional',
      categories: [{ name: 'Kota', category: 'Wilayah' }],
      value: '83.32',
    });
  });
});
