import { StadataClient } from '../client';
import { getGlobalClient } from '../global';
import { StrategicIndicatorRemoteDataSource } from '../features/strategic-indicator/data/datasources';
import { StrategicIndicatorRepositoryImpl } from '../features/strategic-indicator/data/repositories';
import { StrategicIndicator } from '../features/strategic-indicator/domain/entities';
import { ListResult } from '../shared/domain/entities';
import { StrategicIndicatorListParams } from '../types';
import { Result } from 'neverthrow';
import { ApiFailure } from '../core/failures';

export interface UseStrategicIndicators {
  fetchStrategicIndicatorList: (
    params: StrategicIndicatorListParams
  ) => Promise<Result<ListResult<StrategicIndicator>, ApiFailure>>;
}

export function useStrategicIndicators(client?: StadataClient): UseStrategicIndicators {
  const _client = client ?? getGlobalClient();
  const dataSource = new StrategicIndicatorRemoteDataSource(_client.networkClient);
  const repository = new StrategicIndicatorRepositoryImpl(dataSource);

  return {
    fetchStrategicIndicatorList: (
      params: StrategicIndicatorListParams
    ): Promise<Result<ListResult<StrategicIndicator>, ApiFailure>> => repository.getAll(params),
  };
}
