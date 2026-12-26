import { Result } from 'neverthrow';
import { ApiFailure } from '../../../../core/failures';
import { ListResult } from '../../../../shared/domain/entities';
import { DerivedVariableListParams } from '../../../../types';
import { DerivedVariable } from '../entities';

/**
 * Repository interface for derived variable operations
 */
export interface DerivedVariableRepository {
  /**
   * Gets all derived variables
   */
  getAll(
    params: DerivedVariableListParams
  ): Promise<Result<ListResult<DerivedVariable>, ApiFailure>>;
}
