import { Result } from 'neverthrow';
import { ApiFailure } from '../../../../core/failures';
import { ListResult } from '../../../../shared/domain/entities';
import { PeriodListParams } from '../../../../types';
import { Period } from '../entities';

/**
 * Repository interface for period operations
 */
export interface PeriodRepository {
  /**
   * Gets all periods
   */
  getAll(params: PeriodListParams): Promise<Result<ListResult<Period>, ApiFailure>>;
}
