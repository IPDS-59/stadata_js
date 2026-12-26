/** Reference lists for the foreign trade endpoint. */
export interface TradeYear {
  year: number;
  description: string;
}

export interface Port {
  id: string;
  name: string;
  provinceId: string;
  province: string;
}

export interface Country {
  id: string;
  name: string;
}

export interface HsCode {
  id: string;
  label: string;
  edition: string;
}

type Json = Record<string, unknown>;

export const toTradeYear = (json: Json): TradeYear => ({
  year: Number(json.year || 0),
  description: String(json.description || json.deskripsi || ''),
});

export const toPort = (json: Json): Port => ({
  id: String(json.id || ''),
  name: String(json.port || ''),
  provinceId: String(json.id_prov || ''),
  province: String(json.prov || ''),
});

export const toCountry = (json: Json): Country => ({
  id: String(json.id || ''),
  name: String(json.country || ''),
});

export const toHsCode = (json: Json): HsCode => ({
  id: String(json.id || ''),
  label: String(json.text || ''),
  edition: String(json.hs || ''),
});
