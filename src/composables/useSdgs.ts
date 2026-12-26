import { Result } from 'neverthrow';
import { StadataClient } from '../client';
import { getGlobalClient } from '../global';
import { ApiFailure } from '../core/failures';
import { getList, withQuery } from '../core/utils';
import { SdgIndicator, SddsIndicator, toSdgIndicator, toSddsIndicator } from '../features/sdg';
import { ListResult } from '../shared/domain/entities/ListResult';
import { SdgListParams, SddsListParams } from '../types';

export interface UseSdgs {
  fetchSdgList: (params?: SdgListParams) => Promise<Result<ListResult<SdgIndicator>, ApiFailure>>;
  fetchSddsList: (
    params?: SddsListParams
  ) => Promise<Result<ListResult<SddsIndicator>, ApiFailure>>;
}

export function useSdgs(client?: StadataClient): UseSdgs {
  const { networkClient } = client ?? getGlobalClient();
  // BPS publishes both lists for the central domain only.
  const path = (model: string): string => `/list/model/${model}/domain/0000`;

  return {
    fetchSdgList: ({ goal, page, perPage, cancelToken } = {}) =>
      getList(
        networkClient,
        withQuery(path('sdgs'), { goal, page, perpage: perPage }),
        toSdgIndicator,
        {
          cancelToken,
        }
      ),
    fetchSddsList: ({ page, perPage, cancelToken } = {}) =>
      getList(networkClient, withQuery(path('sdds'), { page, perpage: perPage }), toSddsIndicator, {
        cancelToken,
      }),
  };
}
