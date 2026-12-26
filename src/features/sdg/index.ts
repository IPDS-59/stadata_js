/** Variables that belong to the SDGs and SDDS lists. */
export interface SdgIndicator {
  id: string;
  variableId: number;
  title: string;
  goal: string;
  goalName: string;
  subjectId: number;
  subject: string;
  unit: string | null;
}

export interface SddsIndicator {
  variableId: number;
  title: string;
  subjectId: number;
  subject: string;
  unit: string | null;
}

type Json = Record<string, unknown>;

export const toSdgIndicator = (json: Json): SdgIndicator => ({
  id: String(json.sdgs_id || ''),
  variableId: Number(json.id_variabel || 0),
  title: String(json.title || ''),
  goal: String(json.sdgs_goal || ''),
  goalName: String(json.sdgs_goal_name || ''),
  subjectId: Number(json.id_subject || 0),
  subject: String(json.sub_name || ''),
  unit: json.unit ? String(json.unit) : null,
});

export const toSddsIndicator = (json: Json): SddsIndicator => ({
  variableId: Number(json.var_id || 0),
  title: String(json.title || ''),
  subjectId: Number(json.sub_id || 0),
  subject: String(json.sub_name || ''),
  unit: json.unit ? String(json.unit) : null,
});
