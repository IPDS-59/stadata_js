import { NetworkClient } from '../network/NetworkClient';
import { PublicationRemoteDataSource } from '../../features/publication/data/datasources/PublicationRemoteDataSource';
import { PublicationRepositoryImpl } from '../../features/publication/data/repositories/PublicationRepositoryImpl';
import { NewsRemoteDataSource } from '../../features/news/data/datasources/NewsRemoteDataSource';
import { NotFoundFailure } from '../failures';

const respond = (body: unknown): jest.Mock<Promise<unknown>, [string]> => {
  const fetchMock = jest
    .fn<Promise<unknown>, [string]>()
    .mockResolvedValue({ ok: true, json: () => Promise.resolve(body) });
  global.fetch = fetchMock as unknown as typeof fetch;
  return fetchMock;
};

describe('detail endpoints', () => {
  const client = new NetworkClient({ baseURL: 'https://example.test' });
  const repository = new PublicationRepositoryImpl(new PublicationRemoteDataSource(client));

  it('calls the view path and reads the single object', async () => {
    const fetchMock = respond({
      'data-availability': 'available',
      data: { pub_id: 'abc', title: 'T', kat_no: 'K1' },
    });

    const result = await repository.getById({ id: 'abc', domain: '0000' });

    expect(fetchMock.mock.calls[0][0]).toBe(
      'https://example.test/view/domain/0000/model/publication/lang/ind/id/abc'
    );
    expect(result._unsafeUnwrap()).toMatchObject({ id: 'abc', title: 'T', catalogueNumber: 'K1' });
  });

  it('returns NotFoundFailure for a missing record', async () => {
    respond({ 'data-availability': 'not-available', data: '' });

    const result = await repository.getById({ id: 'nope', domain: '0000' });

    expect(result._unsafeUnwrapErr()).toBeInstanceOf(NotFoundFailure);
  });

  it('filters news with newscat', async () => {
    const fetchMock = respond({ data: [] });

    await new NewsRemoteDataSource(client).getAll({ domain: '0000', newsCategoryId: 'x' });

    expect(fetchMock.mock.calls[0][0]).toContain('newscat=x');
  });
});
