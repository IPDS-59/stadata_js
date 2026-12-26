/** Tables grouped by CSA (Classification of Statistical Activities) subject. */
export interface CsaSubjectCategory {
  id: number;
  title: string;
}

export interface CsaSubject {
  id: number;
  title: string;
  categoryId: number;
  category: string;
  tableCount: number;
  description: string;
}

export interface CsaTable {
  id: string;
  title: string;
  subjectId: number;
  subject: string;
  categoryId: number;
  category: string;
  /** "1" is a static table, "2" a dynamic table. */
  source: string;
  updatedAt: string;
}

/**
 * Detail of a CSA table. A static table fills `html` and `excelUrl`.
 * A dynamic table fills `dataContent` and its label lists.
 */
export interface CsaTableDetail {
  title: string;
  updatedAt: string;
  html: string | null;
  excelUrl: string | null;
  dataContent: Record<string, unknown> | null;
  variables: Record<string, unknown>[];
  derivedVariables: Record<string, unknown>[];
  verticalVariables: Record<string, unknown>[];
  years: Record<string, unknown>[];
  derivedPeriods: Record<string, unknown>[];
}

type Json = Record<string, unknown>;

const rows = (value: unknown): Json[] => (Array.isArray(value) ? (value as Json[]) : []);

export const toCsaSubjectCategory = (json: Json): CsaSubjectCategory => ({
  id: Number(json.subcat_id || 0),
  title: String(json.title || ''),
});

export const toCsaSubject = (json: Json): CsaSubject => ({
  id: Number(json.sub_id || 0),
  title: String(json.title || ''),
  categoryId: Number(json.subcat_id || 0),
  category: String(json.subcat || ''),
  tableCount: Number(json.ntabel || 0),
  description: String(json.desc || ''),
});

export const toCsaTable = (json: Json): CsaTable => ({
  id: String(json.id || ''),
  title: String(json.title || ''),
  subjectId: Number(json.id_subject || 0),
  subject: String(json.subject || ''),
  categoryId: Number(json.id_subcat || 0),
  category: String(json.subcat_name || ''),
  source: String(json.tablesource || ''),
  updatedAt: String(json.last_update || ''),
});

export const toCsaTableDetail = (body: Json): CsaTableDetail => {
  const table = (body.data || {}) as Json;
  const variables = rows(body.var);
  return {
    title: String(table.title || variables[0]?.label || ''),
    updatedAt: String(table.updt_date || body.last_update || ''),
    html: table.table ? String(table.table) : null,
    excelUrl: table.excel ? String(table.excel) : null,
    dataContent: (body.datacontent as Json) || null,
    variables,
    derivedVariables: rows(body.turvar),
    verticalVariables: rows(body.vervar),
    years: rows(body.tahun),
    derivedPeriods: rows(body.turtahun),
  };
};
