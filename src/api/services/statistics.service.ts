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
      this.withQuery(ApiPath.STATISTICS_DASHBOARD, params),
      options,
    );
  }

  public async getKpi(
    params: StatisticsQueryParams,
    options?: RequestOptions,
  ): Promise<StatisticsKpiResponseBody> {
    return await this.httpClient.get<StatisticsKpiResponseBody>(
      this.withQuery(ApiPath.STATISTICS_KPI, params),
      options,
    );
  }

  public async getRevenueChart(
    params: StatisticsQueryParams,
    options?: RequestOptions,
  ): Promise<StatisticsChartResponseBody> {
    return await this.httpClient.get<StatisticsChartResponseBody>(
      this.withQuery(ApiPath.STATISTICS_REVENUE_CHART, params),
      options,
    );
  }

  public async getBookingsChart(
    params: StatisticsQueryParams,
    options?: RequestOptions,
  ): Promise<StatisticsChartResponseBody> {
    return await this.httpClient.get<StatisticsChartResponseBody>(
      this.withQuery(ApiPath.STATISTICS_BOOKINGS_CHART, params),
      options,
    );
  }

  public async getPeakHours(
    params: StatisticsQueryParams,
    options?: RequestOptions,
  ): Promise<StatisticsPeakHourResponseBody[]> {
    return await this.httpClient.get<StatisticsPeakHourResponseBody[]>(
      this.withQuery(ApiPath.STATISTICS_PEAK_HOURS, params),
      options,
    );
  }

  public async getTableUtilization(
    params: StatisticsQueryParams,
    options?: RequestOptions,
  ): Promise<StatisticsTableUtilizationResponseBody[]> {
    return await this.httpClient.get<StatisticsTableUtilizationResponseBody[]>(
      this.withQuery(ApiPath.STATISTICS_TABLE_UTILIZATION, params),
      options,
    );
  }

  private withQuery(path: string, params: StatisticsQueryParams): string {
    const queryParams = new URLSearchParams();

    Object.entries(params).forEach(([key, value]) => {
      if (value) {
        queryParams.set(key, value);
      }
    });

    const queryString = queryParams.toString();

    return queryString ? `${path}?${queryString}` : path;
  }
}
