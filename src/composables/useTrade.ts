import { StadataClient } from '../client';
import { getGlobalClient } from '../global';
import { TradeRemoteDataSource } from '../features/trade/data/datasources';
import { TradeRepositoryImpl } from '../features/trade/data/repositories';
import { TradeParams, ResponseData, TradeReferenceParams, HsCodeListParams } from '../types';
import { getList, withQuery } from '../core/utils';
import {
  TradeYear,
  Port,
  Country,
  HsCode,
  toTradeYear,
  toPort,
  toCountry,
  toHsCode,
} from '../features/trade-reference';
import { ListResult } from '../shared/domain/entities/ListResult';
import { Result } from 'neverthrow';
import { ApiFailure } from '../core/failures';

export interface UseTrade {
  fetchTradeData: (
    params: TradeParams
  ) => Promise<Result<ResponseData<Record<string, unknown>>, ApiFailure>>;
  fetchTradeYearList: () => Promise<Result<ListResult<TradeYear>, ApiFailure>>;
  fetchPortList: (params?: TradeReferenceParams) => Promise<Result<ListResult<Port>, ApiFailure>>;
  fetchCountryList: (
    params?: TradeReferenceParams
  ) => Promise<Result<ListResult<Country>, ApiFailure>>;
  fetchHsCodeList: (params?: HsCodeListParams) => Promise<Result<ListResult<HsCode>, ApiFailure>>;
}

/**
 * Composable for BPS Trade (ekspor/impor) API
 *
 * @example
 * ```typescript
 * const client = createStadataClient({ apiKey: 'key' })
 * const { fetchTradeData } = useTrade(client)
 *
 * const result = await fetchTradeData({ domain: '0000', lang: DataLanguage.ID, type: 'ekspor', year: 2023 })
 * ```
 */
export function useTrade(client?: StadataClient): UseTrade {
  const _client = client ?? getGlobalClient();
  const dataSource = new TradeRemoteDataSource(_client.networkClient);
  const repository = new TradeRepositoryImpl(dataSource);

  return {
    fetchTradeData: (params) => repository.get(params),
    fetchTradeYearList: () =>
      getList(_client.networkClient, '/list/model/year-exim-data', toTradeYear),
    fetchPortList: ({ page, limit, cancelToken } = {}) =>
      getList(_client.networkClient, withQuery('/list/model/port', { page, limit }), toPort, {
        cancelToken,
      }),
    fetchCountryList: ({ page, limit, cancelToken } = {}) =>
      getList(_client.networkClient, withQuery('/list/model/country', { page, limit }), toCountry, {
        cancelToken,
      }),
    fetchHsCodeList: ({ type, keyword, page, limit, cancelToken } = {}) =>
      getList(
        _client.networkClient,
        withQuery('/list/model/hs-code', { type, keyword, page, limit }),
        toHsCode,
        { cancelToken }
      ),
  };
}
