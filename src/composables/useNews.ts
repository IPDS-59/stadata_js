import { StadataClient } from '../client';
import { getGlobalClient } from '../global';
import { NewsRemoteDataSource } from '../features/news/data/datasources';
import { NewsRepositoryImpl } from '../features/news/data/repositories';
import { News } from '../features/news/domain/entities';
import { ListResult } from '../shared/domain/entities';
import { NewsListParams, ViewParams } from '../types';
import { Result } from 'neverthrow';
import { ApiFailure } from '../core/failures';

export interface UseNews {
  fetchNewsList: (params: NewsListParams) => Promise<Result<ListResult<News>, ApiFailure>>;
  fetchNewsDetail: (params: ViewParams) => Promise<Result<News, ApiFailure>>;
  /** @deprecated Use `fetchNewsList`. */
  fetchNewList: UseNews['fetchNewsList'];
  /** @deprecated Use `fetchNewsDetail`. */
  fetchNewDetail: UseNews['fetchNewsDetail'];
}

export function useNews(client?: StadataClient): UseNews {
  const _client = client ?? getGlobalClient();
  const dataSource = new NewsRemoteDataSource(_client.networkClient);
  const repository = new NewsRepositoryImpl(dataSource);

  const fetchNewsList: UseNews['fetchNewsList'] = (params) => repository.getAll(params);
  const fetchNewsDetail: UseNews['fetchNewsDetail'] = (params) => repository.getById(params);

  return {
    fetchNewsList,
    fetchNewsDetail,
    fetchNewList: fetchNewsList,
    fetchNewDetail: fetchNewsDetail,
  };
}
