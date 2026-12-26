import { createStadataClient } from '../../client';

let lastUrl = '';
const fakeFetch = (url: string): Promise<unknown> => {
  lastUrl = url;
  return Promise.resolve({ ok: true, json: () => Promise.resolve({ data: [{}, []] }) });
};
const client = createStadataClient({ apiKey: 'k' });

describe('perPage', () => {
  beforeEach(() => {
    global.fetch = fakeFetch as unknown as typeof fetch;
  });

  it.each([
    [
      (): Promise<unknown> =>
        client.usePublications().fetchPublicationList({ domain: '0000', perPage: 3 }),
    ],
    [(): Promise<unknown> => client.useSdgs().fetchSdgList({ perPage: 3 })],
    [(): Promise<unknown> => client.useSdgs().fetchSddsList({ perPage: 3 })],
    [
      (): Promise<unknown> =>
        client.useStatisticClassifications().fetchStatisticClassificationList({ perPage: 3 }),
    ],
  ])('is sent as perpage %#', async (call) => {
    await call();

    expect(lastUrl).toContain('perpage=3');
  });
});
