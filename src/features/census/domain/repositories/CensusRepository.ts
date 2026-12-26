import { Result } from 'neverthrow';
import { ApiFailure } from '../../../../core/failures';
import { ListResult } from '../../../../shared';
import { CensusListParams } from '../../../../types';
import { CensusEvent, CensusTopic, CensusArea, CensusDataset, CensusData } from '../entities';

/**
 * Repository interface for Census operations
 */
export interface CensusRepository {
  /**
   * Gets all census events
   * @param params - List parameters
   * @returns Result containing list of census events or failure
   */
  getAll(
    params?: CensusListParams
  ): Promise<
    Result<
      ListResult<CensusEvent | CensusTopic | CensusArea | CensusDataset | CensusData>,
      ApiFailure
    >
  >;
}
