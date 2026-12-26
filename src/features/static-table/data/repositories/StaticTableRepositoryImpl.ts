import { parseDetail, parseList } from '../../../../core/utils';
import { Result } from 'neverthrow';
import { ApiFailure } from '../../../../core/failures';
import { StaticTable } from '../../domain/entities';
import { StaticTableRepository } from '../../domain/repositories/StaticTableRepository';
import { StaticTableRemoteDataSource } from '../datasources/StaticTableRemoteDataSource';
import { ListResult } from '../../../../shared/domain/entities';
import { StaticTableListParams, ViewParams } from '../../../../types';

/**
 * Implementation of static table repository
 */
export class StaticTableRepositoryImpl implements StaticTableRepository {
  constructor(private readonly remoteDataSource: StaticTableRemoteDataSource) {}

  async getAll(
    params: StaticTableListParams
  ): Promise<Result<ListResult<StaticTable>, ApiFailure>> {
    const result = await this.remoteDataSource.getAll(params);

    return result.andThen((response) => parseList(response, (json) => StaticTable.fromJson(json)));
  }

  async getById(params: ViewParams): Promise<Result<StaticTable, ApiFailure>> {
    const result = await this.remoteDataSource.getById(params);

    return result.andThen((response) =>
      parseDetail(response, (json) => StaticTable.fromJson(json))
    );
  }
}
