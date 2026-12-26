import { parseList } from '../../../../core/utils';
import { Result } from 'neverthrow';
import { ApiFailure } from '../../../../core/failures';
import { ListResult } from '../../../../shared/domain/entities';
import { DerivedVariableListParams } from '../../../../types';
import { DerivedVariable } from '../../domain/entities';
import { DerivedVariableRepository } from '../../domain/repositories';
import { DerivedVariableRemoteDataSource } from '../datasources';

/**
 * Implementation of DerivedVariableRepository
 */
export class DerivedVariableRepositoryImpl implements DerivedVariableRepository {
  constructor(private readonly remoteDataSource: DerivedVariableRemoteDataSource) {}

  async getAll(
    params: DerivedVariableListParams
  ): Promise<Result<ListResult<DerivedVariable>, ApiFailure>> {
    const result = await this.remoteDataSource.getAll(params);

    return result.andThen((response) =>
      parseList(response, (json) => DerivedVariable.fromJson(json))
    );
  }
}
