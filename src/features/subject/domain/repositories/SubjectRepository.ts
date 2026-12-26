import { Result } from 'neverthrow';
import { ApiFailure } from '../../../../core/failures';
import { ListResult } from '../../../../shared/domain/entities';
import { SubjectListParams } from '../../../../types';
import { Subject } from '../entities';

/**
 * Repository interface for subject operations
 */
export interface SubjectRepository {
  /**
   * Gets all subjects
   */
  getAll(params?: SubjectListParams): Promise<Result<ListResult<Subject>, ApiFailure>>;
}
