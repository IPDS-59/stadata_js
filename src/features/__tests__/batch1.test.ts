import { createStadataClient } from '../../client';
import { NotFoundFailure, ServerFailure } from '../../core/failures';

let lastUrl = '';
const respond = (body: unknown): void => {
  global.fetch = ((url: string) => {
    lastUrl = url;
    return Promise.resolve({ ok: true, json: () => Promise.resolve(body) });
  }) as unknown as typeof fetch;
};
const client = createStadataClient({ apiKey: 'k', baseURL: 'https://example.test' });

describe('CSA tables, SDGs and trade reference lists', () => {
  it('reads a paginated list and maps the fields', async () => {
    respond({
      status: 'OK',
      data: [{ page: 2, pages: 3, per_page: 1, count: 1, total: 3 }, [{ id: 'AF', country: 'X' }]],
    });

    const result = await client.useTrade().fetchCountryList({ page: 2, limit: 1 });

    expect(lastUrl).toBe('https://example.test/list/model/country?page=2&limit=1&key=k');
    expect(result._unsafeUnwrap().data).toEqual([{ id: 'AF', name: 'X' }]);
    expect(result._unsafeUnwrap().hasMore).toBe(true);
  });

  it('returns a failure for an error body', async () => {
    respond({ status: 'Error', message: 'down' });

    const result = await client.useSdgs().fetchSdgList({ goal: 1 });

    expect(result._unsafeUnwrapErr()).toBeInstanceOf(ServerFailure);
  });

  it('reads both shapes of a CSA table', async () => {
    respond({ 'data-availability': 'available', data: { title: 'S', table: '<table/>' } });
    const fixed = await client.useCsaTables().fetchCsaTableDetail({ id: 'a', domain: '0000' });
    respond({ 'data-availability': 'available', var: [{ label: 'D' }], datacontent: { x: 1 } });
    const dynamic = await client.useCsaTables().fetchCsaTableDetail({ id: 'b', domain: '0000' });

    expect(fixed._unsafeUnwrap()).toMatchObject({ title: 'S', html: '<table/>' });
    expect(dynamic._unsafeUnwrap()).toMatchObject({ title: 'D', dataContent: { x: 1 } });
  });

  it('returns NotFoundFailure for a missing CSA table', async () => {
    respond({ 'data-availability': 'not-available', data: '' });

    const result = await client.useCsaTables().fetchCsaTableDetail({ id: 'z', domain: '0000' });

    expect(result._unsafeUnwrapErr()).toBeInstanceOf(NotFoundFailure);
  });
});
