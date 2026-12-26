import { Result, ok, err } from 'neverthrow';
import { StadataClient } from '../client';
import { getGlobalClient } from '../global';
import { ApiFailure, NotFoundFailure } from '../core/failures';
import { detailPath, getBody, getList, withQuery } from '../core/utils';
import {
  CsaSubject,
  CsaSubjectCategory,
  CsaTable,
  CsaTableDetail,
  toCsaSubject,
  toCsaSubjectCategory,
  toCsaTable,
  toCsaTableDetail,
} from '../features/csa-table';
import { ListResult } from '../shared/domain/entities/ListResult';
import { CsaSubjectListParams, CsaTableListParams, CsaListParams, ViewParams } from '../types';

export interface UseCsaTables {
  fetchCsaSubjectCategoryList: (
    params: CsaListParams
  ) => Promise<Result<ListResult<CsaSubjectCategory>, ApiFailure>>;
  fetchCsaSubjectList: (
    params: CsaSubjectListParams
  ) => Promise<Result<ListResult<CsaSubject>, ApiFailure>>;
  fetchCsaTableList: (
    params: CsaTableListParams
  ) => Promise<Result<ListResult<CsaTable>, ApiFailure>>;
  fetchCsaTableDetail: (params: ViewParams) => Promise<Result<CsaTableDetail, ApiFailure>>;
}

export function useCsaTables(client?: StadataClient): UseCsaTables {
  const { networkClient } = client ?? getGlobalClient();
  const path = (model: string, domain: string): string =>
    `/list/model/${model}/domain/${encodeURIComponent(domain)}`;

  return {
    fetchCsaSubjectCategoryList: ({ domain, cancelToken }) =>
      getList(networkClient, path('subcatcsa', domain), toCsaSubjectCategory, { cancelToken }),
    fetchCsaSubjectList: ({ domain, subjectCategoryId, page, cancelToken }) =>
      getList(
        networkClient,
        withQuery(path('subjectcsa', domain), { subcat: subjectCategoryId, page }),
        toCsaSubject,
        { cancelToken }
      ),
    fetchCsaTableList: ({ domain, subjectId, page, perPage, cancelToken }) =>
      getList(
        networkClient,
        withQuery(path('tablestatistic', domain), { subject: subjectId, page, perpage: perPage }),
        toCsaTable,
        { cancelToken }
      ),
    fetchCsaTableDetail: async (params): Promise<Result<CsaTableDetail, ApiFailure>> => {
      const result = await getBody(networkClient, detailPath('tablestatistic', params), {
        cancelToken: params.cancelToken,
      });
      return result.andThen((body) =>
        body['data-availability'] === 'available'
          ? ok(toCsaTableDetail(body))
          : err(new NotFoundFailure())
      );
    },
  };
}
