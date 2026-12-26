import { Result } from 'neverthrow';
import { StadataClient } from '../client';
import { getGlobalClient } from '../global';
import { ApiConstant } from '../core/constants';
import { ApiFailure } from '../core/failures';
import { NetworkClient } from '../core/network';
import { withQuery } from '../core/utils';
import * as sdg from '../features/sdg-access';
import { ListResult } from '../shared/domain/entities/ListResult';
import { Pagination } from '../shared/domain/entities/Pagination';
import {
  SdgAccessParams,
  SdgIdParams,
  SdgGoalListParams,
  SdgIndicatorListParams,
  SdgDatasetListParams,
} from '../types';

type Json = Record<string, unknown>;
type Answer<T> = Promise<Result<T, ApiFailure>>;

export interface UseSdgAccess {
  /** Checks that the key is accepted by the SDGs access API */
  fetchSdgAccessDetail: (params?: SdgAccessParams) => Answer<{ status: string; message: string }>;
  fetchSdgGoalList: (params?: SdgGoalListParams) => Answer<sdg.SdgGoal[]>;
  fetchSdgGoalDetail: (params: SdgIdParams) => Answer<sdg.SdgGoal>;
  fetchSdgIndicatorList: (params?: SdgIndicatorListParams) => Answer<sdg.SdgAccessIndicator[]>;
  fetchSdgIndicatorDetail: (params: SdgIdParams) => Answer<sdg.SdgAccessIndicator>;
  fetchSdgDatasetList: (params?: SdgDatasetListParams) => Answer<ListResult<sdg.SdgDataset>>;
  fetchSdgDatasetDetail: (params: SdgIdParams) => Answer<sdg.SdgDataset>;
  fetchSdgDatasetDataList: (params: SdgIdParams) => Answer<sdg.SdgDatasetValue[]>;
  fetchSdgDatasetCatalogueDetail: (params: SdgIdParams) => Answer<sdg.SdgDatasetCatalogue>;
}

export function useSdgAccess(client?: StadataClient): UseSdgAccess {
  const { config } = client ?? getGlobalClient();
  // Not the shared client: it adds `?key=`, and this service answers 400 to it.
  const networkClient = new NetworkClient({
    timeout: config.timeout,
    interceptors: [...(config.interceptors ?? [])],
  });
  // This service lives next to `/v1/api`, not under it.
  const base = `${(config.baseURL ?? ApiConstant.BASE_URL).replace(/\/api\/?$/, '')}/sdgs`;

  const get = async (path: string, params?: SdgAccessParams): Answer<unknown> => {
    const result = await networkClient.get<Json>(`${base}${path}`, {
      headers: { Token: config.apiKey },
      cancelToken: params?.cancelToken,
    });
    return result.map((body) => body.data);
  };
  const pick = async (path: string, key: string, params?: SdgAccessParams): Answer<Json> =>
    (await get(path, params)).map((data) => ((data as Json)?.[key] || {}) as Json);
  const list = async (path: string, key: string, params?: SdgAccessParams): Answer<Json[]> =>
    (await get(path, params)).map((data) => sdg.sdgRows((data as Json)?.[key]));
  const id = (params: SdgIdParams): string => encodeURIComponent(String(params.id));

  return {
    fetchSdgAccessDetail: async (params) =>
      (await get('', params)).map((data) => {
        const attributes = ((data as Json)?.attributes || {}) as Json;
        return {
          status: String(attributes.status || ''),
          message: String(attributes.message || ''),
        };
      }),
    fetchSdgGoalList: async (params = {}) =>
      (await list(withQuery('/goals', { 'filters[name]': params.name }), 'sdgsGoals', params)).map(
        (rows) => rows.map(sdg.toSdgGoal)
      ),
    fetchSdgGoalDetail: async (params) =>
      (await pick(`/goals/${id(params)}`, 'sdgsGoal', params)).map(sdg.toSdgGoal),
    fetchSdgIndicatorList: async (params = {}) =>
      (
        await list(
          withQuery('/indicators', {
            'filters[name]': params.name,
            'filters[number]': params.number,
            'filters[goal_number]': params.goalNumber,
          }),
          'sdgsIndicators',
          params
        )
      ).map((rows) => rows.map(sdg.toSdgAccessIndicator)),
    fetchSdgIndicatorDetail: async (params) =>
      (await pick(`/indicators/${id(params)}`, 'sdgsIndicator', params)).map(
        sdg.toSdgAccessIndicator
      ),
    fetchSdgDatasetList: async (params = {}) =>
      (
        await pick(
          withQuery('/datasets', {
            // The service counts pages from 0. The SDK counts from 1, like its other lists.
            'page[number]': params.page && params.page - 1,
            'page[size]': params.perPage,
            'filters[name]': params.name,
            'filters[goal_number]': params.goalNumber,
          }),
          'sdgsDatasets',
          params
        )
      ).map((page) => {
        const items = sdg.sdgRows(page.content).map(sdg.toSdgDataset);
        return new ListResult(
          items,
          new Pagination(
            Number(page.number || 0) + 1,
            Number(page.size || items.length),
            Number(page.totalElements || 0),
            Number(page.totalPages || 0),
            items.length
          )
        );
      }),
    fetchSdgDatasetDetail: async (params) =>
      (await pick(`/datasets/${id(params)}`, 'sdgsDataset', params)).map(sdg.toSdgDataset),
    fetchSdgDatasetDataList: async (params) =>
      (await get(`/datasets/${id(params)}/data`, params)).map((data) =>
        sdg.sdgRows(data).map(sdg.toSdgDatasetValue)
      ),
    fetchSdgDatasetCatalogueDetail: async (params) =>
      (await get(`/datasets/${id(params)}/catalogue`, params)).map((data) => ({
        values: sdg.sdgRows((data as Json)?.data).map(sdg.toSdgDatasetValue),
        metadata: ((data as Json)?.metadata || {}) as Json,
      })),
  };
}
