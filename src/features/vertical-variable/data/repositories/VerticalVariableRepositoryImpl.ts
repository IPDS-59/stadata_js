import { parseList } from '../../../../core/utils';
import { Result } from 'neverthrow';
import { ApiFailure } from '../../../../core/failures';
import { ListResult } from '../../../../shared/domain/entities';
import { VerticalVariableListParams } from '../../../../types';
import { VerticalVariable } from '../../domain/entities';
import { VerticalVariableRepository } from '../../domain/repositories';
import { VerticalVariableRemoteDataSource } from '../datasources';

/**
 * Implementation of VerticalVariableRepository
 */
export class VerticalVariableRepositoryImpl implements VerticalVariableRepository {
  constructor(private readonly remoteDataSource: VerticalVariableRemoteDataSource) {}

  async getAll(
    params: VerticalVariableListParams
  ): Promise<Result<ListResult<VerticalVariable>, ApiFailure>> {
    const result = await this.remoteDataSource.getAll(params);

    return result.andThen((response) =>
      parseList(response, (json) => VerticalVariable.fromJson(json))
    );
  }
}
