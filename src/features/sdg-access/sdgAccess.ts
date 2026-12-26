/** SDGs access API (`/v1/sdgs`), a JSON:API service that takes the key as a `Token` header. */
export interface SdgGoal {
  id: number;
  number: number;
  name: string;
  description: string;
}

export interface SdgAccessIndicator {
  id: number;
  number: string;
  name: string;
  targetNumber: string;
  targetName: string;
  goal: SdgGoal;
}

export interface SdgDataset {
  id: number;
  name: string;
  indicators: SdgAccessIndicator[];
  modifiedAt: string;
}

export interface SdgDatasetValue {
  period: string;
  regionCode: string;
  regionLevel: string;
  regionName: string;
  categories: { name: string; category: string }[];
  value: string;
}

export interface SdgDatasetCatalogue {
  values: SdgDatasetValue[];
  metadata: Record<string, unknown>;
}

type Json = Record<string, unknown>;

const text = (value: unknown): string => String(value ?? '');
const object = (value: unknown): Json => (value || {}) as Json;
export const sdgRows = (value: unknown): Json[] => (Array.isArray(value) ? (value as Json[]) : []);

export const toSdgGoal = (json: Json): SdgGoal => ({
  id: Number(json.id || 0),
  number: Number(json.number || 0),
  name: text(json.name),
  description: text(json.description),
});

export const toSdgAccessIndicator = (json: Json): SdgAccessIndicator => {
  const target = object(json.sdgsTarget);
  return {
    id: Number(json.id || 0),
    number: text(json.number),
    name: text(json.name),
    targetNumber: text(target.number),
    targetName: text(target.name),
    goal: toSdgGoal(object(target.sdgsGoal)),
  };
};

export const toSdgDataset = (json: Json): SdgDataset => ({
  id: Number(json.id || 0),
  name: text(json.name),
  indicators: sdgRows(json.sdgsIndicators).map((row) =>
    toSdgAccessIndicator(object(row.sdgsIndicator))
  ),
  modifiedAt: text(json.dateModified),
});

export const toSdgDatasetValue = (json: Json): SdgDatasetValue => {
  const region = object(json.region);
  return {
    period: text(json.period),
    regionCode: text(region.regionCode),
    regionLevel: text(region.regionLevel),
    regionName: text(region.regionName),
    categories: [1, 2, 3, 4, 5]
      .map((n) => object(json[`itemCategory${n}`]))
      .filter((item) => item.categoryName)
      .map((item) => ({ name: text(item.categoryName), category: text(item.itemCategoryName) })),
    value: text(json.value),
  };
};
