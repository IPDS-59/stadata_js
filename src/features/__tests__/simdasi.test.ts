import { createStadataClient } from '../../client';
import { NotFoundFailure } from '../../core/failures';

let lastUrl = '';
const respond = (content: unknown): void => {
  global.fetch = ((url: string) => {
    lastUrl = url;
    const body = { status: 'OK', data: [{ page: 1 }, content] };
    return Promise.resolve({ ok: true, json: () => Promise.resolve(body) });
  }) as unknown as typeof fetch;
};
const simdasi = createStadataClient({ apiKey: 'k' }).useSimdasi();
const region = { regionCode: '3100000' };

describe('SIMDASI', () => {
  it.each([
    [(): Promise<unknown> => simdasi.fetchSimdasiProvinceList(), 'id/26?'],
    [(): Promise<unknown> => simdasi.fetchSimdasiRegencyList({ parent: '31' }), 'id/27/parent/31?'],
    [
      (): Promise<unknown> => simdasi.fetchSimdasiDistrictList({ parent: '31' }),
      'id/28/parent/31?',
    ],
    [(): Promise<unknown> => simdasi.fetchSimdasiSubjectList(region), 'id/22/wilayah/3100000?'],
    [(): Promise<unknown> => simdasi.fetchSimdasiMasterTableList(), 'id/34?'],
    [
      (): Promise<unknown> => simdasi.fetchSimdasiMasterTableDetail({ tableId: 'T' }),
      'id/36/id_tabel/T?',
    ],
    [(): Promise<unknown> => simdasi.fetchSimdasiTableList(region), 'id/23/wilayah/3100000?'],
    [
      (): Promise<unknown> => simdasi.fetchSimdasiTableList({ ...region, mmsId: 534 }),
      'id/24/wilayah/3100000/id_subjek/534?',
    ],
    [
      (): Promise<unknown> =>
        simdasi.fetchSimdasiTableDetail({ ...region, year: 2021, tableId: 'T' }),
      'id/25/wilayah/3100000/tahun/2021/id_tabel/T?',
    ],
  ])('requests %#: %s', async (call, expected) => {
    respond({ status: 200, data: [] });

    const result = await call();

    expect(lastUrl).toContain(expected);
    expect(result).not.toHaveProperty('error');
  });

  it('maps rows', async () => {
    respond({ status: 200, data: [{ kode: '1100000', nama: 'Aceh' }] });

    const result = await simdasi.fetchSimdasiProvinceList();

    expect(result._unsafeUnwrap()).toEqual([{ code: '1100000', name: 'Aceh', level: '' }]);
  });

  it('returns NotFoundFailure for an inner 404', async () => {
    respond({ status: 404, message: 'Tabel tidak ditemukan' });

    const result = await simdasi.fetchSimdasiMasterTableDetail({ tableId: 'x' });

    expect(result._unsafeUnwrapErr()).toBeInstanceOf(NotFoundFailure);
  });
});
