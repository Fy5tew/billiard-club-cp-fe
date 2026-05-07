import { BaseService } from './base.service';
import { ApiPath } from '../constants/api-path.constants';
import type { BilliardTableId } from '../types/billiard-tables.types';
import type {
  AvailableBilliardTableResponseBody,
  AvailableBilliardTablesQueryParams,
  BookedSlotResponseBody,
  BookingId,
  BookingsQueryParams,
  BookingResponseBody,
  CreateBookingManualRequestBody,
  CreateBookingRequestBody,
  FullBookingResponseBody,
  GetBookedSlotsQueryParams,
  UpdateBookingStatusRequestBody,
} from '../types/booking.types';
import type { RequestOptions } from '../types/request.types';
import type { UserId } from '../types/users.types';

export class BookingsService extends BaseService {
  public async createBooking(
    data: CreateBookingRequestBody,
    options?: RequestOptions,
  ): Promise<BookingResponseBody> {
    return await this.httpClient.post<
      CreateBookingRequestBody,
      BookingResponseBody
    >(ApiPath.BOOKINGS, data, options);
  }

  public async createBookingManual(
    data: CreateBookingManualRequestBody,
    options?: RequestOptions,
  ): Promise<BookingResponseBody> {
    return await this.httpClient.post<
      CreateBookingManualRequestBody,
      BookingResponseBody
    >(ApiPath.BOOKINGS_MANUAL, data, options);
  }

  public async getAvailableTables(
    params: AvailableBilliardTablesQueryParams,
    options?: RequestOptions,
  ): Promise<AvailableBilliardTableResponseBody[]> {
    return await this.httpClient.get<AvailableBilliardTableResponseBody[]>(
      ApiPath.AVAILABLE_BOOKING_TABLES,
      { ...options, params },
    );
  }

  public async getBookedSlotsForBilliardTable(
    tableId: BilliardTableId,
    params: GetBookedSlotsQueryParams,
    options?: RequestOptions,
  ): Promise<BookedSlotResponseBody[]> {
    const queryParams = new URLSearchParams(
      params as Record<string, string>,
    ).toString();

    const path = ApiPath.FREE_SLOTS_FOR_BILLIARD_TABLE.replace(
      ':billiardTableId',
      tableId,
    );

    const url = queryParams ? `${path}?${queryParams}` : path;

    return await this.httpClient.get<BookedSlotResponseBody[]>(url, options);
  }

  public async getMyBookings(
    options?: RequestOptions,
  ): Promise<FullBookingResponseBody[]> {
    return await this.httpClient.get<FullBookingResponseBody[]>(
      ApiPath.MY_BOOKINGS,
      options,
    );
  }

  public async getById(
    id: BookingId,
    options?: RequestOptions,
  ): Promise<FullBookingResponseBody> {
    return await this.httpClient.get<FullBookingResponseBody>(
      ApiPath.BOOKING.replace(':id', id),
      options,
    );
  }

  public async getByUserId(
    userId: UserId,
    options?: RequestOptions,
  ): Promise<FullBookingResponseBody[]> {
    return await this.httpClient.get<FullBookingResponseBody[]>(
      ApiPath.BOOKINGS_BY_USER.replace(':userId', userId),
      options,
    );
  }

  public async getByTableId(
    tableId: BilliardTableId,
    options?: RequestOptions,
  ): Promise<FullBookingResponseBody[]> {
    return await this.httpClient.get<FullBookingResponseBody[]>(
      ApiPath.BOOKINGS_BY_BILLIARD_TABLE.replace(':billiardTableId', tableId),
      options,
    );
  }

  public async updateStatus(
    id: BookingId,
    data: UpdateBookingStatusRequestBody,
    options?: RequestOptions,
  ): Promise<BookingResponseBody> {
    return await this.httpClient.put<
      UpdateBookingStatusRequestBody,
      BookingResponseBody
    >(ApiPath.BOOKING_STATUS.replace(':id', id), data, options);
  }

  public async cancel(
    id: BookingId,
    options?: RequestOptions,
  ): Promise<BookingResponseBody> {
    return await this.httpClient.post<undefined, BookingResponseBody>(
      ApiPath.CANCEL_BOOKING.replace(':id', id),
      undefined,
      options,
    );
  }

  public async confirm(
    id: BookingId,
    options?: RequestOptions,
  ): Promise<BookingResponseBody> {
    return await this.httpClient.post<undefined, BookingResponseBody>(
      ApiPath.CONFIRM_BOOKING.replace(':id', id),
      undefined,
      options,
    );
  }

  public async reject(
    id: BookingId,
    options?: RequestOptions,
  ): Promise<BookingResponseBody> {
    return await this.httpClient.post<undefined, BookingResponseBody>(
      ApiPath.REJECT_BOOKING.replace(':id', id),
      undefined,
      options,
    );
  }

  public async pay(
    id: BookingId,
    options?: RequestOptions,
  ): Promise<BookingResponseBody> {
    return await this.httpClient.post<undefined, BookingResponseBody>(
      ApiPath.PAY_BOOKING.replace(':id', id),
      undefined,
      options,
    );
  }

  public async payManual(
    id: BookingId,
    options?: RequestOptions,
  ): Promise<BookingResponseBody> {
    return await this.httpClient.post<undefined, BookingResponseBody>(
      ApiPath.PAY_BOOKING_MANUAL.replace(':id', id),
      undefined,
      options,
    );
  }

  public async getBookings(
    params?: BookingsQueryParams,
    options?: RequestOptions,
  ): Promise<FullBookingResponseBody[]> {
    return await this.httpClient.get<FullBookingResponseBody[]>(
      ApiPath.BOOKINGS,
      { ...options, params },
    );
  }

  public async getUpcomingBookings(
    options?: RequestOptions,
  ): Promise<FullBookingResponseBody[]> {
    return await this.httpClient.get<FullBookingResponseBody[]>(
      ApiPath.UPCOMING_BOOKINGS,
      options,
    );
  }
}
