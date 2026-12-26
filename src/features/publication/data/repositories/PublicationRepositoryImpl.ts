import { parseDetail, parseList } from '../../../../core/utils';
import { Result } from 'neverthrow';
import { ApiFailure } from '../../../../core/failures';
import { Publication } from '../../domain/entities';
import { PublicationRepository } from '../../domain/repositories/PublicationRepository';
import { PublicationRemoteDataSource } from '../datasources/PublicationRemoteDataSource';
import { ListResult } from '../../../../shared/domain/entities';
import { PublicationListParams, ViewParams } from '../../../../types';

/**
 * Implementation of publication repository
 */
export class PublicationRepositoryImpl implements PublicationRepository {
  constructor(private readonly remoteDataSource: PublicationRemoteDataSource) {}

  async getAll(
    params: PublicationListParams
  ): Promise<Result<ListResult<Publication>, ApiFailure>> {
    const result = await this.remoteDataSource.getAll(params);

    return result.andThen((response) => parseList(response, (json) => Publication.fromJson(json)));
  }

  async getById(params: ViewParams): Promise<Result<Publication, ApiFailure>> {
    const result = await this.remoteDataSource.getById(params);

    return result.andThen((response) =>
      parseDetail(response, (json) => Publication.fromJson(json))
    );
  }
}
