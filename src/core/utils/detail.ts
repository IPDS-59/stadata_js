import { Result, ok, err } from 'neverthrow';
import { ApiFailure, NotFoundFailure } from '../failures';
import { ViewParams } from '../../types';

/** Path of a BPS detail endpoint. Query-style `/list/model/{model}/{id}` returns the whole list. */
export function detailPath(model: string, { domain, id, lang }: ViewParams): string {
  const segment = encodeURIComponent;
  return `/view/domain/${segment(domain)}/model/${model}/lang/${segment(lang || 'ind')}/id/${segment(String(id))}`;
}

/** Detail replies carry one object in `data`; a missing record carries `""` or `null`. */
export function parseDetail<T>(
  response: unknown,
  fromJson: (json: Record<string, unknown>) => T
): Result<T, ApiFailure> {
  const body = response as { data?: unknown; 'data-availability'?: string } | null;
  const data = body?.data;
  if (body?.['data-availability'] !== 'available' || !data || typeof data !== 'object') {
    return err(new NotFoundFailure());
  }
  return ok(fromJson(data as Record<string, unknown>));
}
