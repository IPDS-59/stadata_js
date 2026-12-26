import { parseDetail, parseList } from '../../../../core/utils';
import { Result } from 'neverthrow';
import { ApiFailure } from '../../../../core/failures';
import { Infographic } from '../../domain/entities';
import { InfographicRepository } from '../../domain/repositories';
import { InfographicRemoteDataSource } from '../datasources';
import { ListResult } from '../../../../shared/domain/entities';
import { InfographicListParams, ViewParams } from '../../../../types';

/**
 * Implementation of infographic repository
 */
export class InfographicRepositoryImpl implements InfographicRepository {
  constructor(private readonly remoteDataSource: InfographicRemoteDataSource) {}

  async getAll(
    params: InfographicListParams
  ): Promise<Result<ListResult<Infographic>, ApiFailure>> {
    const result = await this.remoteDataSource.getAll(params);

    return result.andThen((response) => parseList(response, (json) => Infographic.fromJson(json)));
  }

  async getById(params: ViewParams): Promise<Result<Infographic, ApiFailure>> {
    const result = await this.remoteDataSource.getById(params);

    return result.andThen((response) =>
      parseDetail(response, (json) => Infographic.fromJson(json))
    );
  }
}
