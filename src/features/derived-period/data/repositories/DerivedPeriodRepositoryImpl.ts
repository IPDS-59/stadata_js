import { parseList } from '../../../../core/utils';
import { Result } from 'neverthrow';
import { ApiFailure } from '../../../../core/failures';
import { ListResult } from '../../../../shared/domain/entities';
import { DerivedPeriodListParams } from '../../../../types';
import { DerivedPeriod } from '../../domain/entities';
import { DerivedPeriodRepository } from '../../domain/repositories';
import { DerivedPeriodRemoteDataSource } from '../datasources';

/**
 * Implementation of DerivedPeriodRepository
 */
export class DerivedPeriodRepositoryImpl implements DerivedPeriodRepository {
  constructor(private readonly remoteDataSource: DerivedPeriodRemoteDataSource) {}

  async getAll(
    params: DerivedPeriodListParams
  ): Promise<Result<ListResult<DerivedPeriod>, ApiFailure>> {
    const result = await this.remoteDataSource.getAll(params);

    return result.andThen((response) =>
      parseList(response, (json) => DerivedPeriod.fromJson(json))
    );
  }
}
