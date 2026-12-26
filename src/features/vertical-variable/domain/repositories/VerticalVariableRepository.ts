import { Result } from 'neverthrow';
import { ApiFailure } from '../../../../core/failures';
import { ListResult } from '../../../../shared/domain/entities';
import { VerticalVariableListParams } from '../../../../types';
import { VerticalVariable } from '../entities';

/**
 * Repository interface for vertical variable operations
 */
export interface VerticalVariableRepository {
  /**
   * Gets all vertical variables
   */
  getAll(
    params: VerticalVariableListParams
  ): Promise<Result<ListResult<VerticalVariable>, ApiFailure>>;
}
