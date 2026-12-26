import { parseList } from '../../../../core/utils';
import { Result } from 'neverthrow';
import { ApiFailure } from '../../../../core/failures';
import { ListResult } from '../../../../shared/domain/entities';
import { SubjectCategoryListParams } from '../../../../types';
import { SubjectCategory } from '../../domain/entities';
import { SubjectCategoryRepository } from '../../domain/repositories';
import { SubjectCategoryRemoteDataSource } from '../datasources';

/**
 * Implementation of SubjectCategoryRepository
 */
export class SubjectCategoryRepositoryImpl implements SubjectCategoryRepository {
  constructor(private readonly remoteDataSource: SubjectCategoryRemoteDataSource) {}

  async getAll(
    params?: SubjectCategoryListParams
  ): Promise<Result<ListResult<SubjectCategory>, ApiFailure>> {
    const result = await this.remoteDataSource.getAll(params);

    return result.andThen((response) =>
      parseList(response, (json) => SubjectCategory.fromJson(json))
    );
  }
}
