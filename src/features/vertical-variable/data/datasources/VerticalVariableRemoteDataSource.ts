import { Result } from 'neverthrow';
import { NetworkClient } from '../../../../core/network';
import { ApiFailure } from '../../../../core/failures';
import { ApiEndpoint } from '../../../../core/constants';
import { VerticalVariableListParams, ResponseData } from '../../../../types';

/**
 * Remote data source for vertical variable operations
 */
export class VerticalVariableRemoteDataSource {
  constructor(private readonly client: NetworkClient) {}

  /**
   * Gets all vertical variables from the API
   */
  async getAll(
    params: VerticalVariableListParams
  ): Promise<Result<ResponseData<Record<string, unknown>>, ApiFailure>> {
    const queryParams: Record<string, string> = {};

    if (params.variableId !== undefined) {
      queryParams['var'] = params.variableId.toString();
    }

    if (params.domain) {
      queryParams['domain'] = params.domain;
    }

    if (params.lang) {
      queryParams['lang'] = params.lang;
    }

    if (params.page) {
      queryParams['page'] = params.page.toString();
    }

    const queryString = new URLSearchParams(queryParams).toString();
    const url = `${ApiEndpoint.VERTICAL_VARIABLE_LIST}${queryString ? `?${queryString}` : ''}`;

    return this.client.get<ResponseData<Record<string, unknown>>>(url, {
      cancelToken: params.cancelToken,
    });
  }
}
