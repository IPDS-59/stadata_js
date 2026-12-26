import { parseList } from '../../../../core/utils';
import { Result } from 'neverthrow';
import { ApiFailure } from '../../../../core/failures';
import { ListResult } from '../../../../shared/domain/entities';
import { NewsCategoryListParams } from '../../../../types';
import { NewsCategory } from '../../domain/entities';
import { NewsCategoryRepository } from '../../domain/repositories';
import { NewsCategoryRemoteDataSource } from '../datasources';

/**
 * Implementation of NewsCategoryRepository
 */
export class NewsCategoryRepositoryImpl implements NewsCategoryRepository {
  constructor(private readonly remoteDataSource: NewsCategoryRemoteDataSource) {}

  async getAll(
    params?: NewsCategoryListParams
  ): Promise<Result<ListResult<NewsCategory>, ApiFailure>> {
    const result = await this.remoteDataSource.getAll(params);

    return result.andThen((response) => parseList(response, (json) => NewsCategory.fromJson(json)));
  }
}
