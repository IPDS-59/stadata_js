import { parseList } from '../../../../core/utils';
import { Result } from 'neverthrow';
import { ApiFailure } from '../../../../core/failures';
import { ListResult } from '../../../../shared/domain/entities';
import { UnitListParams } from '../../../../types';
import { Unit } from '../../domain/entities';
import { UnitRepository } from '../../domain/repositories';
import { UnitRemoteDataSource } from '../datasources';

/**
 * Implementation of UnitRepository
 */
export class UnitRepositoryImpl implements UnitRepository {
  constructor(private readonly remoteDataSource: UnitRemoteDataSource) {}

  async getAll(params?: UnitListParams): Promise<Result<ListResult<Unit>, ApiFailure>> {
    const result = await this.remoteDataSource.getAll(params);

    return result.andThen((response) => parseList(response, (json) => Unit.fromJson(json)));
  }
}
