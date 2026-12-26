import { Result } from 'neverthrow';
import { ApiFailure } from '../core/failures';
import { ViewParams } from '../types';
import { Publication } from '../features/publication';
import { Infographic } from '../features/infographic';
import { News } from '../features/news';
import { PressRelease } from '../features/press-release';
import { StaticTable } from '../features/static-table';
import { StatisticClassification } from '../features/statistic-classification';

/**
 * Interface for view API operations
 * Provides access to all view endpoints
 */
export interface StadataView {
  /**
   * Gets a publication by ID
   */
  publication(params: ViewParams): Promise<Result<Publication, ApiFailure>>;

  /**
   * Gets an infographic by ID
   */
  infographic(params: ViewParams): Promise<Result<Infographic, ApiFailure>>;

  /**
   * Gets a news item by ID
   */
  news(params: ViewParams): Promise<Result<News, ApiFailure>>;

  /**
   * Gets a press release by ID
   */
  pressRelease(params: ViewParams): Promise<Result<PressRelease, ApiFailure>>;

  /**
   * Gets a static table by ID
   */
  staticTable(params: ViewParams): Promise<Result<StaticTable, ApiFailure>>;

  /**
   * Gets a statistic classification by ID
   */
  statisticClassification(params: ViewParams): Promise<Result<StatisticClassification, ApiFailure>>;

  // TODO: Add methods for other features
}
