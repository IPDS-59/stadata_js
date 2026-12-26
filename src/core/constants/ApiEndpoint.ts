import { ClassificationType } from '../../shared/enums';

/**
 * API endpoint constants
 */
export const ApiEndpoint = {
  // Domain endpoints
  DOMAIN_LIST: '/domain',

  // Publication endpoints
  PUBLICATION_LIST: '/list/model/publication',

  // Infographic endpoints
  INFOGRAPHIC_LIST: '/list/model/infographic',

  // Static table endpoints
  STATIC_TABLE_LIST: '/list/model/statictable',

  // News endpoints
  NEWS_LIST: '/list/model/news',

  // News category endpoints
  NEWS_CATEGORY_LIST: '/list/model/newscategory',

  // Press release endpoints
  PRESS_RELEASE_LIST: '/list/model/pressrelease',

  // Subject endpoints
  SUBJECT_LIST: '/list/model/subject',

  // Subject category endpoints
  SUBJECT_CATEGORY_LIST: '/list/model/subcat',

  // Strategic indicator endpoints
  STRATEGIC_INDICATOR_LIST: '/list/model/indicators',

  // Variable endpoints
  VARIABLE_LIST: '/list/model/var',

  // Vertical variable endpoints
  VERTICAL_VARIABLE_LIST: '/list/model/vervar',

  // Unit endpoints
  UNIT_LIST: '/list/model/unit',

  // Period endpoints
  PERIOD_LIST: '/list/model/th',

  // Derived period endpoints
  DERIVED_PERIOD_LIST: '/list/model/turth',

  // Derived variable endpoints
  DERIVED_VARIABLE_LIST: '/list/model/turvar',

  // Dynamic table endpoints
  DYNAMIC_TABLE_LIST: '/list/model/data',

  // Statistic classification endpoints, one model per classification type
  statisticClassification: (type: ClassificationType = ClassificationType.KBLI_2020) =>
    `/list/model/${type}`,
  statisticClassificationView: (type: ClassificationType = ClassificationType.KBLI_2020) =>
    `/view/model/${type}`,

  // Census endpoint (uses interoperabilitas path, not model)
  CENSUS: '/interoperabilitas/datasource/sensus',

  // Trade endpoints
  TRADE: '/dataexim',
} as const;

/**
 * Type helper for API endpoints
 */
export type Endpoint = (typeof ApiEndpoint)[keyof typeof ApiEndpoint];
