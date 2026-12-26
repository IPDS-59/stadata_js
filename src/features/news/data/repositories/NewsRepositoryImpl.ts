import { parseDetail, parseList } from '../../../../core/utils';
import { Result } from 'neverthrow';
import { ApiFailure } from '../../../../core/failures';
import { News } from '../../domain/entities';
import { NewsRepository } from '../../domain/repositories/NewsRepository';
import { NewsRemoteDataSource } from '../datasources/NewsRemoteDataSource';
import { ListResult } from '../../../../shared/domain/entities';
import { NewsListParams, ViewParams } from '../../../../types';

/**
 * Implementation of news repository
 */
export class NewsRepositoryImpl implements NewsRepository {
  constructor(private readonly remoteDataSource: NewsRemoteDataSource) {}

  async getAll(params: NewsListParams): Promise<Result<ListResult<News>, ApiFailure>> {
    const result = await this.remoteDataSource.getAll(params);

    return result.andThen((response) => parseList(response, (json) => News.fromJson(json)));
  }

  async getById(params: ViewParams): Promise<Result<News, ApiFailure>> {
    const result = await this.remoteDataSource.getById(params);

    return result.andThen((response) => parseDetail(response, (json) => News.fromJson(json)));
  }
}
