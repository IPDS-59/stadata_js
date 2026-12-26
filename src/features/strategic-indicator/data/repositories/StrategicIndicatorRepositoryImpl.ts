import { parseList } from '../../../../core/utils';
import { Result } from 'neverthrow';
import { ApiFailure } from '../../../../core/failures';
import { ListResult } from '../../../../shared/domain/entities';
import { StrategicIndicatorListParams } from '../../../../types';
import { StrategicIndicator } from '../../domain/entities';
import { StrategicIndicatorRepository } from '../../domain/repositories';
import { StrategicIndicatorRemoteDataSource } from '../datasources';

/**
 * Implementation of StrategicIndicatorRepository
 */
export class StrategicIndicatorRepositoryImpl implements StrategicIndicatorRepository {
  constructor(private readonly remoteDataSource: StrategicIndicatorRemoteDataSource) {}

  async getAll(
    params?: StrategicIndicatorListParams
  ): Promise<Result<ListResult<StrategicIndicator>, ApiFailure>> {
    const result = await this.remoteDataSource.getAll(params);

    return result.andThen((response) =>
      parseList(response, (json) => StrategicIndicator.fromJson(json))
    );
  }
}
