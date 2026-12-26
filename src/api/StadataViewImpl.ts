import { Result } from 'neverthrow';
import { StadataView } from './StadataView';
import { ApiFailure } from '../core/failures';
import { Injector } from '../core/di';
import { ViewParams } from '../types';
import { Publication, PublicationInjector } from '../features/publication';
import { Infographic, InfographicInjector } from '../features/infographic';
import { News, NewsInjector } from '../features/news';
import { PressRelease, PressReleaseInjector } from '../features/press-release';
import { StaticTable, StaticTableInjector } from '../features/static-table';
import {
  StatisticClassification,
  StatisticClassificationInjector,
} from '../features/statistic-classification';

/**
 * Implementation of StadataView interface
 */
export class StadataViewImpl implements StadataView {
  constructor(private injector: Injector) {}

  async publication(params: ViewParams): Promise<Result<Publication, ApiFailure>> {
    const useCase = PublicationInjector.getPublicationByIdUseCase(this.injector);
    return useCase.execute(params);
  }

  async infographic(params: ViewParams): Promise<Result<Infographic, ApiFailure>> {
    const useCase = InfographicInjector.getInfographicByIdUseCase(this.injector);
    return useCase.execute(params);
  }

  async news(params: ViewParams): Promise<Result<News, ApiFailure>> {
    const useCase = NewsInjector.getNewsByIdUseCase(this.injector);
    return useCase.execute(params);
  }

  async pressRelease(params: ViewParams): Promise<Result<PressRelease, ApiFailure>> {
    const useCase = PressReleaseInjector.getPressReleaseByIdUseCase(this.injector);
    return useCase.execute(params);
  }

  async staticTable(params: ViewParams): Promise<Result<StaticTable, ApiFailure>> {
    const useCase = StaticTableInjector.getStaticTableByIdUseCase(this.injector);
    return useCase.execute(params);
  }

  async statisticClassification(
    params: ViewParams
  ): Promise<Result<StatisticClassification, ApiFailure>> {
    const useCase = StatisticClassificationInjector.getStatisticClassificationByIdUseCase(
      this.injector
    );
    return useCase.execute(params);
  }

  // TODO: Implement other features
}
