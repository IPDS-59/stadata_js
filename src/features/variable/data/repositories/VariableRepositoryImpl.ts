import { parseList } from '../../../../core/utils';
import { Result } from 'neverthrow';
import { ApiFailure } from '../../../../core/failures';
import { ListResult } from '../../../../shared/domain/entities';
import { VariableListParams } from '../../../../types';
import { Variable } from '../../domain/entities';
import { VariableRepository } from '../../domain/repositories';
import { VariableRemoteDataSource } from '../datasources';

/**
 * Implementation of VariableRepository
 */
export class VariableRepositoryImpl implements VariableRepository {
  constructor(private readonly remoteDataSource: VariableRemoteDataSource) {}

  async getAll(params?: VariableListParams): Promise<Result<ListResult<Variable>, ApiFailure>> {
    const result = await this.remoteDataSource.getAll(params);

    return result.andThen((response) => parseList(response, (json) => Variable.fromJson(json)));
  }
}
