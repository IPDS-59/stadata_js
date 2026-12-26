import { Result, ok, err } from 'neverthrow';
import { ApiFailure, ServerFailure } from '../failures';
import { NetworkClient, RequestOptions } from '../network';
import { ListResult } from '../../shared/domain/entities/ListResult';
import { Pagination } from '../../shared/domain/entities/Pagination';

type Json = Record<string, unknown>;

/** Appends the set query values to a path. */
export function withQuery(
  path: string,
  query: Record<string, string | number | undefined>
): string {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value !== undefined && value !== '') {
      params.set(key, String(value));
    }
  }
  const text = params.toString();
  return text ? `${path}?${text}` : path;
}

/** GET that also turns a `status: "Error"` body into a failure. */
export async function getBody(
  client: NetworkClient,
  url: string,
  options?: RequestOptions
): Promise<Result<Json, ApiFailure>> {
  const result = await client.get<Json>(url, options);
  return result.andThen((body) =>
    body.status === 'Error' ? err(new ServerFailure(String(body.message || ''))) : ok(body)
  );
}

/**
 * A paginated reply: `data[0]` is the page information, `data[1]` the rows.
 * A reply without rows carries `data: ""`, which is an empty list.
 */
export function parseList<T>(
  response: unknown,
  fromJson: (json: Json) => T
): Result<ListResult<T>, ApiFailure> {
  const body = (response || {}) as Json;
  if (body.status === 'Error') {
    return err(new ServerFailure(String(body.message || '')));
  }
  const [page, rows] = Array.isArray(body.data) ? (body.data as [Json?, Json[]?]) : [];
  const items = (rows || []).map(fromJson);
  return ok(
    new ListResult(
      items,
      new Pagination(
        Number(page?.page || 1),
        Number(page?.per_page || items.length),
        Number(page?.total || 0),
        Number(page?.pages || 0),
        Number(page?.count || items.length)
      )
    )
  );
}

/** GET a paginated list. */
export async function getList<T>(
  client: NetworkClient,
  url: string,
  fromJson: (json: Json) => T,
  options?: RequestOptions
): Promise<Result<ListResult<T>, ApiFailure>> {
  const result = await getBody(client, url, options);
  return result.andThen((body) => parseList(body, fromJson));
}
