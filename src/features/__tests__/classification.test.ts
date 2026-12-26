import { createStadataClient } from '../../client';
import { ClassificationType } from '../../shared/enums';

let lastUrl = '';
const fakeFetch = (url: string): Promise<unknown> => {
  lastUrl = url;
  return Promise.resolve({ ok: true, json: () => Promise.resolve({ data: [{}, []] }) });
};
const classifications = createStadataClient({
  apiKey: 'k',
  baseURL: 'https://example.test',
}).useStatisticClassifications();

describe('statistic classification URLs', () => {
  beforeEach(() => {
    global.fetch = fakeFetch as unknown as typeof fetch;
  });

  it('lists from the documented list path, including KBLI 2025', async () => {
    await classifications.fetchStatisticClassificationList({ type: ClassificationType.KBLI_2025 });

    expect(lastUrl).toBe('https://example.test/list/model/kbli2025?key=k');
  });

  it('views from the documented view path', async () => {
    await classifications.fetchStatisticClassificationDetail({ id: 'A', domain: '0000' });

    expect(lastUrl).toBe('https://example.test/view/model/kbli2020/lang/ind/id/A?key=k');
  });
});
