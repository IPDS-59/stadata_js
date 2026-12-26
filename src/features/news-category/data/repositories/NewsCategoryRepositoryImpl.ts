import { Result } from 'neverthrow';
import { ApiFailure, ParseFailure } from '../../../../core/failures';
import { ListResult } from '../../../../shared/domain/entities';
import { NewsCategoryListParams } from '../../../../types';
import { NewsCategory } from '../../domain/entities';
import { NewsCategoryRepository } from '../../domain/repositories';
import { NewsCategoryRemoteDataSource } from '../datasources';

/**
 * Implementation of NewsCategoryRepository
 */
export class NewsCategoryRepositoryImpl implements NewsCategoryRepository {
  constructor(private readonly remoteDataSource: NewsCategoryRemoteDataSource) {}

  async getAll(
    params?: NewsCategoryListParams
  ): Promise<Result<ListResult<NewsCategory>, ApiFailure>> {
    const result = await this.remoteDataSource.getAll(params);

    return result.map((response) => {
      try {
        // BPS API returns data in format: data[0] = pagination info, data[1] = array of items
        // Validate that response.data exists and is an array with at least 2 elements
        if (!response.data || !Array.isArray(response.data) || response.data.length < 2) {
          throw new ParseFailure('Invalid response structure: missing or invalid data array');
        }

        const paginationInfo = response.data[0];
        const categoriesData = response.data[1] as unknown as Record<string, unknown>[];

        if (!paginationInfo || !categoriesData) {
          throw new ParseFailure('Invalid response structure');
        }

        const categories = categoriesData.map((item) => NewsCategory.fromJson(item));

        // Calculate fallback values for missing pagination fields
        const count = Number(paginationInfo.count) || categoriesData.length;
        const perPage = Number(paginationInfo.per_page) || count;

        return ListResult.fromJson(
          {
            data: categories,
            pagination: {
              page: Number(paginationInfo.page || 1),
              per_page: perPage,
              total: Number(paginationInfo.total || 0),
              pages: Number(paginationInfo.pages || 1),
              count: count,
            },
          },
          (json: Record<string, unknown>) => NewsCategory.fromJson(json)
        );
      } catch (error) {
        throw new ParseFailure(
          `Failed to parse news category: ${error instanceof Error ? error.message : 'Unknown error'}`
        );
      }
    });
  }
}
