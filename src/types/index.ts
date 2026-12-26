import { DataLanguage, ClassificationType, ClassificationLevel, DomainType } from '../shared/enums';
import { CancelToken } from '../core/utils';

/**
 * Generic JSON type
 */
export type JSON = Record<string, unknown>;

/**
 * Base parameters for list requests
 */
export interface BaseListParams {
  /**
   * Language
   */
  lang?: DataLanguage;

  /**
   * Page number (1-based)
   */
  page?: number;

  /**
   * @deprecated The server ignores it for this list, which always has 10 rows a page.
   * Will be removed in v4.
   */
  perPage?: number;

  /**
   * Cancel token for request cancellation
   */
  cancelToken?: CancelToken;
}

/**
 * Base parameters for list requests that require a BPS domain code
 */
export interface BaseDomainListParams extends BaseListParams {
  /**
   * Domain code
   */
  domain: string;
}

/**
 * Parameters for domain list
 */
export interface DomainListParams extends BaseListParams {
  /**
   * Domain type (required)
   */
  type: DomainType;

  /**
   * Province code (required when type is REGENCY_BY_PROVINCE)
   */
  provinceCode?: string;

  /**
   * Keyword search
   */
  keyword?: string;
}

/**
 * Parameters for publication list
 */
export interface PublicationListParams extends BaseDomainListParams {
  /** Rows per page (default 10) */
  perPage?: number;
  /**
   * Keyword search
   */
  keyword?: string;

  /**
   * Month filter
   */
  month?: number;

  /**
   * Year filter
   */
  year?: number;
}

/**
 * Parameters for infographic list
 */
export interface InfographicListParams extends BaseDomainListParams {
  /**
   * Keyword search
   */
  keyword?: string;
}

/**
 * Parameters for static table list
 */
export interface StaticTableListParams extends BaseDomainListParams {
  /**
   * Keyword search
   */
  keyword?: string;

  /**
   * Month filter
   */
  month?: number;

  /**
   * Year filter
   */
  year?: number;
}

/**
 * Parameters for news list
 */
export interface NewsListParams extends BaseDomainListParams {
  /**
   * Keyword search
   */
  keyword?: string;

  /**
   * Month filter
   */
  month?: number;

  /**
   * Year filter
   */
  year?: number;

  /**
   * News category ID
   */
  newsCategoryId?: string;
}

/**
 * Parameters for news category list
 */
export interface NewsCategoryListParams extends BaseDomainListParams {}

/**
 * Parameters for press release list
 */
export interface PressReleaseListParams extends BaseDomainListParams {
  /**
   * Keyword search
   */
  keyword?: string;

  /**
   * Month filter
   */
  month?: number;

  /**
   * Year filter
   */
  year?: number;
}

/**
 * Parameters for subject list
 */
export interface SubjectListParams extends BaseDomainListParams {
  /**
   * Subject category ID
   */
  subjectCategoryId?: number;
}

/**
 * Parameters for subject category list
 */
export interface SubjectCategoryListParams extends BaseDomainListParams {}

/**
 * Parameters for strategic indicator list
 */
export interface StrategicIndicatorListParams extends BaseDomainListParams {
  /**
   * Variable ID
   */
  variableId?: number;
}

/**
 * Parameters for variable list
 */
export interface VariableListParams extends BaseDomainListParams {
  /**
   * Subject ID
   */
  subjectId?: number;

  /**
   * Filter by year
   */
  year?: number;

  /**
   * Show only variables that have values in the selected domain
   */
  showExistingVariables?: boolean;

  /**
   * @deprecated Use showExistingVariables instead
   */
  showDeleted?: boolean;
}

/**
 * Parameters for vertical variable list
 */
export interface VerticalVariableListParams extends BaseDomainListParams {
  /**
   * Variable ID (optional)
   */
  variableId?: number;
}

/**
 * Parameters for unit list
 */
export interface UnitListParams extends BaseDomainListParams {
  /**
   * Variable ID
   */
  variableId?: number;
}

/**
 * Parameters for period list
 */
export interface PeriodListParams extends BaseDomainListParams {
  /**
   * Variable ID (optional)
   */
  variableId?: number;
}

/**
 * Parameters for derived period list
 */
export interface DerivedPeriodListParams extends BaseDomainListParams {
  /**
   * Variable ID (optional)
   */
  variableId?: number;
}

/**
 * Parameters for derived variable list
 */
export interface DerivedVariableListParams extends BaseDomainListParams {
  /**
   * Variable ID (optional)
   */
  variableId?: number;

  /**
   * Vertical variable group ID (optional)
   */
  verticalGroup?: number;
}

/**
 * Parameters for dynamic table
 */
export interface DynamicTableParams extends BaseDomainListParams {
  /**
   * Variable ID - required
   */
  variableId: number;

  /**
   * Period ID (th parameter) - required
   * Can be a single value, range (separated by :), or multiple values (separated by ;)
   * Examples: "117", "117:123", "117;123"
   */
  periodId: string;

  /**
   * Derived variable ID (turvar parameter)
   */
  derivedVariableId?: number;

  /**
   * Vertical variable ID (vervar parameter)
   */
  verticalVariableId?: number;

  /**
   * Derived period ID (turth parameter)
   * Can be a single value, range (separated by :), or multiple values (separated by ;)
   * Examples: "117", "117:123", "117;123"
   */
  derivedPeriodId?: string;
}

/**
 * Parameters for statistic classification list
 */
export interface StatisticClassificationListParams extends BaseListParams {
  /**
   * Optional domain code for API compatibility
   */
  domain?: string;

  /**
   * Classification type (defaults to KBLI_2020)
   */
  type?: ClassificationType;

  /**
   * Classification level (optional filter)
   */
  level?: ClassificationLevel;

  /**
   * Keyword search
   */
  keyword?: string;
}

/**
 * Parameters for census list
 */
export interface CensusListParams {
  /**
   * Type of census data to retrieve
   */
  type?: 'events' | 'topics' | 'areas' | 'datasets' | 'data';

  /**
   * Census ID (required for topics, areas, datasets, data)
   */
  censusId?: string;

  /**
   * Topic ID (required for datasets)
   */
  topicId?: number;

  /**
   * Census Area ID (required for data)
   */
  censusAreaId?: string;

  /**
   * Dataset ID (required for data)
   */
  datasetId?: string;

  /**
   * Cancel token for request cancellation
   */
  cancelToken?: CancelToken;
}

/**
 * Parameters for view requests
 */
export interface ViewParams {
  /**
   * Item ID
   */
  id: number | string;

  /**
   * Domain code
   */
  domain: string;

  /**
   * Language
   */
  lang?: DataLanguage;

  /**
   * Cancel token for request cancellation
   */
  cancelToken?: CancelToken;
}

/**
 * Trade source enum
 */
export enum TradeSource {
  Export = 1,
  Import = 2,
}

/**
 * Trade period enum
 */
export enum TradePeriod {
  Monthly = 1,
  Annually = 2,
}

/**
 * HS Code type enum
 */
export enum HSCodeType {
  TwoDigit = 1,
  Full = 2,
}

/**
 * Parameters for trade data
 */
export interface TradeParams {
  /**
   * Source of the data (1: Export, 2: Import)
   */
  source: TradeSource;

  /**
   * Period of the data (1: Monthly, 2: Annually)
   */
  period: TradePeriod;

  /**
   * HS Code of the data (use ; for multiple HS Code)
   */
  hsCode: string;

  /**
   * Type of HS Code (1: Two digit, 2: Full HS Code)
   */
  hsType: HSCodeType;

  /**
   * Year of data
   */
  year: string;

  /**
   * Cancel token for request cancellation
   */
  cancelToken?: CancelToken;
}

/**
 * Request data type
 */
export type RequestData = Record<string, string | number | boolean | undefined>;

/**
 * Response data type
 */
export type ResponseData<T> = {
  data: T[];
  'data-availability': string;
  pagination?: {
    page: number;
    per_page: number;
    total: number;
    pages: number;
    count: number;
  };
};

/** Parameters for the CSA subject category list */
export interface CsaListParams {
  domain: string;
  cancelToken?: CancelToken;
}

export interface CsaSubjectListParams extends CsaListParams {
  subjectCategoryId?: number;
  page?: number;
}

export interface CsaTableListParams extends CsaListParams {
  subjectId?: number;
  page?: number;
  perPage?: number;
}

export interface SddsListParams {
  /** Rows per page (default 10) */
  perPage?: number;
  page?: number;
  cancelToken?: CancelToken;
}

export interface SdgListParams extends SddsListParams {
  /** SDG goal number, 1 to 17 */
  goal?: number;
}

export interface TradeReferenceParams {
  page?: number;
  limit?: number;
  cancelToken?: CancelToken;
}

export interface HsCodeListParams extends TradeReferenceParams {
  /** HS code type: 2, 4 or full code, as in the BPS documentation */
  type?: number;
  keyword?: string;
}

export interface SimdasiParams {
  cancelToken?: CancelToken;
}

export interface SimdasiParentParams extends SimdasiParams {
  /** MFD code of the province or regency */
  parent: string;
}

export interface SimdasiRegionParams extends SimdasiParams {
  /** 7-digit MFD code */
  regionCode: string;
}

export interface SimdasiTableListParams extends SimdasiRegionParams {
  /** `mmsId` of a subject from `fetchSimdasiSubjectList` */
  mmsId?: number;
}

export interface SimdasiMasterTableParams extends SimdasiParams {
  tableId: string;
}

export interface SimdasiTableParams extends SimdasiRegionParams {
  tableId: string;
  year: number;
}

export interface SdgAccessParams {
  cancelToken?: CancelToken;
}

export interface SdgIdParams extends SdgAccessParams {
  id: number | string;
}

export interface SdgGoalListParams extends SdgAccessParams {
  name?: string;
}

export interface SdgIndicatorListParams extends SdgAccessParams {
  name?: string;
  number?: string;
  goalNumber?: number;
}

export interface SdgDatasetListParams extends SdgAccessParams {
  page?: number;
  perPage?: number;
  name?: string;
  goalNumber?: number;
}
