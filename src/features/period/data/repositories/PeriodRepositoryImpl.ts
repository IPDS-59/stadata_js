import { parseList } from '../../../../core/utils';
import { Result } from 'neverthrow';
import { ApiFailure } from '../../../../core/failures';
import { ListResult } from '../../../../shared/domain/entities';
import { PeriodListParams } from '../../../../types';
import { Period } from '../../domain/entities';
import { PeriodRepository } from '../../domain/repositories';
import { PeriodRemoteDataSource } from '../datasources';

/**
 * Implementation of PeriodRepository
 */
export class PeriodRepositoryImpl implements PeriodRepository {
  constructor(private readonly remoteDataSource: PeriodRemoteDataSource) {}

  async getAll(params: PeriodListParams): Promise<Result<ListResult<Period>, ApiFailure>> {
    const result = await this.remoteDataSource.getAll(params);

    return result.andThen((response) => parseList(response, (json) => Period.fromJson(json)));
  }
}
