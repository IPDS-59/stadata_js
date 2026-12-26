import { parseDetail, parseList } from '../../../../core/utils';
import { Result } from 'neverthrow';
import { ApiFailure } from '../../../../core/failures';
import { PressRelease } from '../../domain/entities';
import { PressReleaseRepository } from '../../domain/repositories/PressReleaseRepository';
import { PressReleaseRemoteDataSource } from '../datasources/PressReleaseRemoteDataSource';
import { ListResult } from '../../../../shared/domain/entities';
import { PressReleaseListParams, ViewParams } from '../../../../types';

/**
 * Implementation of press release repository
 */
export class PressReleaseRepositoryImpl implements PressReleaseRepository {
  constructor(private readonly remoteDataSource: PressReleaseRemoteDataSource) {}

  async getAll(
    params: PressReleaseListParams
  ): Promise<Result<ListResult<PressRelease>, ApiFailure>> {
    const result = await this.remoteDataSource.getAll(params);

    return result.andThen((response) => parseList(response, (json) => PressRelease.fromJson(json)));
  }

  async getById(params: ViewParams): Promise<Result<PressRelease, ApiFailure>> {
    const result = await this.remoteDataSource.getById(params);

    return result.andThen((response) =>
      parseDetail(response, (json) => PressRelease.fromJson(json))
    );
  }
}
