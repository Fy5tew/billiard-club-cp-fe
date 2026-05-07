import { BaseService } from './base.service';
import { ApiPath } from '../constants/api-path.constants';
import type { RequestOptions } from '../types/request.types';
import type {
  StatisticsChartResponseBody,
  StatisticsDashboardResponseBody,
  StatisticsKpiResponseBody,
  StatisticsPeakHourResponseBody,
  StatisticsQueryParams,
  StatisticsTableUtilizationResponseBody,
} from '../types/statistics.types';

export class StatisticsService extends BaseService {
  public async getDashboard(
    params: StatisticsQueryParams,
    options?: RequestOptions,
  ): Promise<StatisticsDashboardResponseBody> {
    return await this.httpClient.get<StatisticsDashboardResponseBody>(
      ApiPath.STATISTICS_DASHBOARD,
      { ...options, params },
    );
  }

  public async getKpi(
    params: StatisticsQueryParams,
    options?: RequestOptions,
  ): Promise<StatisticsKpiResponseBody> {
    return await this.httpClient.get<StatisticsKpiResponseBody>(
      ApiPath.STATISTICS_KPI,
      { ...options, params },
    );
  }

  public async getRevenueChart(
    params: StatisticsQueryParams,
    options?: RequestOptions,
  ): Promise<StatisticsChartResponseBody> {
    return await this.httpClient.get<StatisticsChartResponseBody>(
      ApiPath.STATISTICS_REVENUE_CHART,
      { ...options, params },
    );
  }

  public async getBookingsChart(
    params: StatisticsQueryParams,
    options?: RequestOptions,
  ): Promise<StatisticsChartResponseBody> {
    return await this.httpClient.get<StatisticsChartResponseBody>(
      ApiPath.STATISTICS_BOOKINGS_CHART,
      { ...options, params },
    );
  }

  public async getPeakHours(
    params: StatisticsQueryParams,
    options?: RequestOptions,
  ): Promise<StatisticsPeakHourResponseBody[]> {
    return await this.httpClient.get<StatisticsPeakHourResponseBody[]>(
      ApiPath.STATISTICS_PEAK_HOURS,
      { ...options, params },
    );
  }

  public async getTableUtilization(
    params: StatisticsQueryParams,
    options?: RequestOptions,
  ): Promise<StatisticsTableUtilizationResponseBody[]> {
    return await this.httpClient.get<StatisticsTableUtilizationResponseBody[]>(
      ApiPath.STATISTICS_TABLE_UTILIZATION,
      { ...options, params: params },
    );
  }
}
