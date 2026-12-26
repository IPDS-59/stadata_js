import { parseList } from '../../../../core/utils';
import { Result } from 'neverthrow';
import { ApiFailure } from '../../../../core/failures';
import { ListResult } from '../../../../shared/domain/entities';
import { SubjectListParams } from '../../../../types';
import { Subject } from '../../domain/entities';
import { SubjectRepository } from '../../domain/repositories';
import { SubjectRemoteDataSource } from '../datasources';

/**
 * Implementation of SubjectRepository
 */
export class SubjectRepositoryImpl implements SubjectRepository {
  constructor(private readonly remoteDataSource: SubjectRemoteDataSource) {}

  async getAll(params?: SubjectListParams): Promise<Result<ListResult<Subject>, ApiFailure>> {
    const result = await this.remoteDataSource.getAll(params);

    return result.andThen((response) => parseList(response, (json) => Subject.fromJson(json)));
  }
}
