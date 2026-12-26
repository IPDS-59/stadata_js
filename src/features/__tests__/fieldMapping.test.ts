import { createStadataClient } from '../../client';
import { ServerFailure } from '../../core/failures';

const respond = (body: unknown): void => {
  global.fetch = (() =>
    Promise.resolve({ ok: true, json: () => Promise.resolve(body) })) as unknown as typeof fetch;
};
const client = createStadataClient({ apiKey: 'k' });
const domain = '0000';
const listReply = (row: unknown): unknown => ({ status: 'OK', data: [{ page: 1 }, [row]] });

describe('field mapping', () => {
  it('keeps every field of a list row', async () => {
    respond(listReply({ brs_id: 1, updt_date: '2026-12-01 13:36:36' }));

    const result = await client.usePressReleases().fetchPressReleaseList({ domain });

    expect(result._unsafeUnwrap().data[0]?.updatedDate).toBe('2026-12-01 13:36:36');
  });

  it('returns an empty list when the server has no rows', async () => {
    respond({ status: 'OK', 'data-availability': 'list-not-available', data: '' });

    const result = await client.usePeriods().fetchPeriodList({ domain, variableId: 145 });

    expect(result._unsafeUnwrap().data).toEqual([]);
  });

  it.each([
    { status: 'Error', code: 'RATE_LIMITED', message: 'Request rate limit exceeded.' },
    ['<!DOCTYPE html>'],
  ])('fails on an error reply sent as HTTP 200: %p', async (body) => {
    respond(body);

    const result = await client.useCensus().fetchCensusList({ type: 'events' });

    expect(result._unsafeUnwrapErr()).toBeInstanceOf(ServerFailure);
  });

  it('reads the news category, which is text', async () => {
    respond(listReply({ news_id: 1, newscat_id: 'Siaran Pers', newscat_name: 'Kegiatan' }));

    const result = await client.useNews().fetchNewsList({ domain });

    expect(result._unsafeUnwrap().data[0]).toMatchObject({
      categoryKey: 'Siaran Pers',
      categoryName: 'Kegiatan',
    });
  });

  it('reads the subject and the table of a static table', async () => {
    respond({ 'data-availability': 'available', data: { sub_id: 5, table: '<table/>' } });

    const result = await client.useStaticTables().fetchStaticTableDetail({ domain, id: 1 });

    expect(result._unsafeUnwrap()).toMatchObject({ subjectId: 5, html: '<table/>' });
  });
});
