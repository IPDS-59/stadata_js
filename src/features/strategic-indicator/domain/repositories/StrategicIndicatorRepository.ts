import { Result } from 'neverthrow';
import { ApiFailure } from '../../../../core/failures';
import { ListResult } from '../../../../shared/domain/entities';
import { StrategicIndicatorListParams } from '../../../../types';
import { StrategicIndicator } from '../entities';

/**
 * Repository interface for strategic indicator operations
 */
export interface StrategicIndicatorRepository {
  /**
   * Gets all strategic indicators
   */
  getAll(
    params?: StrategicIndicatorListParams
  ): Promise<Result<ListResult<StrategicIndicator>, ApiFailure>>;
}
