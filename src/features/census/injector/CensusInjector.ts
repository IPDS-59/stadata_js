import { Injector } from '../../../core/di';
import { NetworkClient } from '../../../core/network';
import { CensusRemoteDataSource } from '../data/datasources';
import { CensusRepositoryImpl } from '../data/repositories';
import { GetAllCensuses } from '../domain/usecases';

/**
 * Dependency injector for Census feature
 */
export class CensusInjector {
  private static readonly REMOTE_DATA_SOURCE = 'CensusRemoteDataSource';
  private static readonly REPOSITORY = 'CensusRepository';
  private static readonly GET_ALL_USE_CASE = 'GetAllCensuses';

  /**
   * Registers all Census dependencies
   */
  static register(injector: Injector, networkClient: NetworkClient): void {
    // Register remote data source
    injector.registerFactory(this.REMOTE_DATA_SOURCE, () => {
      return new CensusRemoteDataSource(networkClient);
    });

    // Register repository
    injector.registerFactory(this.REPOSITORY, () => {
      const remoteDataSource = injector.resolve<CensusRemoteDataSource>(this.REMOTE_DATA_SOURCE);
      return new CensusRepositoryImpl(remoteDataSource);
    });

    // Register use cases
    injector.registerFactory(this.GET_ALL_USE_CASE, () => {
      const repository = injector.resolve<CensusRepositoryImpl>(this.REPOSITORY);
      return new GetAllCensuses(repository);
    });
  }

  /**
   * Gets the GetAllCensuses use case
   */
  static getAllCensusesUseCase(injector: Injector): GetAllCensuses {
    return injector.resolve<GetAllCensuses>(this.GET_ALL_USE_CASE);
  }
}
