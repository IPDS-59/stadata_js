import { Result, ok, err } from 'neverthrow';
import { StadataClient } from '../client';
import { getGlobalClient } from '../global';
import { ApiFailure, NotFoundFailure } from '../core/failures';
import { getBody } from '../core/utils';
import * as simdasi from '../features/simdasi';
import {
  SimdasiParams,
  SimdasiRegionParams,
  SimdasiParentParams,
  SimdasiTableListParams,
  SimdasiMasterTableParams,
  SimdasiTableParams,
} from '../types';

type Json = Record<string, unknown>;
type Answer<T> = Promise<Result<T, ApiFailure>>;

export interface UseSimdasi {
  fetchSimdasiProvinceList: (params?: SimdasiParams) => Answer<simdasi.SimdasiRegion[]>;
  fetchSimdasiRegencyList: (params: SimdasiParentParams) => Answer<simdasi.SimdasiRegion[]>;
  fetchSimdasiDistrictList: (params: SimdasiParentParams) => Answer<simdasi.SimdasiRegion[]>;
  fetchSimdasiSubjectList: (params: SimdasiRegionParams) => Answer<simdasi.SimdasiSubject[]>;
  fetchSimdasiMasterTableList: (params?: SimdasiParams) => Answer<simdasi.SimdasiTable[]>;
  fetchSimdasiMasterTableDetail: (
    params: SimdasiMasterTableParams
  ) => Answer<simdasi.SimdasiMasterTableDetail>;
  fetchSimdasiTableList: (params: SimdasiTableListParams) => Answer<simdasi.SimdasiTable[]>;
  fetchSimdasiTableDetail: (params: SimdasiTableParams) => Answer<simdasi.SimdasiTableDetail>;
}

export function useSimdasi(client?: StadataClient): UseSimdasi {
  const { networkClient } = client ?? getGlobalClient();
  const part = (value: string | number): string => encodeURIComponent(String(value));

  // Replies nest their content in data[1], with their own status: 404 means not found.
  const get = async (path: string, params?: SimdasiParams): Answer<Json> => {
    const url = `/interoperabilitas/datasource/simdasi/id/${path}`;
    const result = await getBody(networkClient, url, { cancelToken: params?.cancelToken });
    return result.andThen((body) => {
      const content = Array.isArray(body.data) ? (body.data[1] as Json | undefined) : undefined;
      return content && content.status === 200 ? ok(content) : err(new NotFoundFailure());
    });
  };

  const rows = async <T>(
    path: string,
    fromJson: (json: Json) => T,
    params?: SimdasiParams
  ): Answer<T[]> =>
    (await get(path, params)).map((content) => ((content.data || []) as Json[]).map(fromJson));

  return {
    fetchSimdasiProvinceList: (params) => rows('26', simdasi.toSimdasiRegion, params),
    fetchSimdasiRegencyList: (params) =>
      rows(`27/parent/${part(params.parent)}`, simdasi.toSimdasiRegion, params),
    fetchSimdasiDistrictList: (params) =>
      rows(`28/parent/${part(params.parent)}`, simdasi.toSimdasiRegion, params),
    fetchSimdasiSubjectList: (params) =>
      rows(`22/wilayah/${part(params.regionCode)}`, simdasi.toSimdasiSubject, params),
    fetchSimdasiMasterTableList: (params) => rows('34', simdasi.toSimdasiTable, params),
    fetchSimdasiMasterTableDetail: async (params) =>
      (await get(`36/id_tabel/${part(params.tableId)}`, params)).map((content) =>
        simdasi.toSimdasiMasterTableDetail((content.data || {}) as Json)
      ),
    fetchSimdasiTableList: (params): Answer<simdasi.SimdasiTable[]> => {
      const region = part(params.regionCode);
      const path =
        params.mmsId === undefined
          ? `23/wilayah/${region}`
          : `24/wilayah/${region}/id_subjek/${part(params.mmsId)}`;
      return rows(path, simdasi.toSimdasiTable, params);
    },
    fetchSimdasiTableDetail: async (params) =>
      (
        await get(
          `25/wilayah/${part(params.regionCode)}/tahun/${part(params.year)}/id_tabel/${part(params.tableId)}`,
          params
        )
      ).map(simdasi.toSimdasiTableDetail),
  };
}
