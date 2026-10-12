import api from "./api";

export type SpaceType = "Sala" | "Auditorio" | "Escritorio";

export interface BusinessHoursDto {
  dayOfWeek: number;
  isOpen: boolean;
  openTime: string;
  closeTime: string;
}

export interface SpaceImageDto {
  id: number;
  url: string;
  thumbnailUrl: string;
  sortOrder: number;
}

export interface LocationDto {
  address: string | null;
  neighborhood: string | null;
  city: string | null;
  latitude: number | null;
  longitude: number | null;
}

export interface CoworkingSpaceDto {
  id: number;
  organizationId: number;
  organizationName: string;
  name: string;
  description: string | null;
  capacity: number;
  type: SpaceType;
  hasProjector: boolean;
  hasSound: boolean;
  requiresApproval: boolean;
  minDurationMinutes: number;
  maxDurationMinutes: number;
  hourlyPrice: number;
  dailyPrice: number | null;
  currency: string;
  location: LocationDto | null;
  businessHours: BusinessHoursDto[];
  images: SpaceImageDto[];
}

export interface BusySlotDto {
  startTime: string;
  endTime: string;
}

export interface AvailabilityDto {
  spaceId: number;
  from: string;
  to: string;
  busySlots: BusySlotDto[];
}

export interface QuoteDto {
  spaceId: number;
  startTime: string;
  endTime: string;
  minutes: number;
  hourlyPrice: number;
  dailyPrice: number | null;
  hourlySubtotal: number;
  total: number;
  currency: string;
  dailyCapApplied: boolean;
  fullDayMinutes: number | null;
}

export type ReservationStatus =
  | "PendingPayment"
  | "Pending"
  | "Confirmed"
  | "Rejected"
  | "Cancelled"
  | "Expired";

export type PaymentStatus = "Pending" | "Approved" | "Rejected" | "Refunded";

export interface PaymentSummaryDto {
  amount: number;
  currency: string;
  status: PaymentStatus;
}

export interface CoworkingReservationDto {
  id: number;
  targetId: number;
  targetName: string | null;
  startTime: string;
  endTime: string;
  purpose: string | null;
  status: ReservationStatus;
  createdAt: string;
  approvalComments: string | null;
  holdUntil: string | null;
  payment: PaymentSummaryDto | null;
}

export const getSpaces = () =>
  api.get<CoworkingSpaceDto[]>("/coworking/spaces").then((r) => r.data);

export const getSpace = (id: number) =>
  api.get<CoworkingSpaceDto>(`/coworking/spaces/${id}`).then((r) => r.data);

export const getAvailability = (id: number, from: string, to: string) =>
  api
    .get<AvailabilityDto>(`/coworking/spaces/${id}/availability`, { params: { from, to } })
    .then((r) => r.data);

export const getQuote = (id: number, start: string, end: string) =>
  api
    .get<QuoteDto>(`/coworking/spaces/${id}/quote`, { params: { start, end } })
    .then((r) => r.data);

export const createReservation = (spaceId: number, startTime: string, endTime: string) =>
  api
    .post<CoworkingReservationDto>("/coworking/reservations", { spaceId, startTime, endTime })
    .then((r) => r.data);

export const getMyReservations = () =>
  api.get<CoworkingReservationDto[]>("/coworking/reservations").then((r) => r.data);

export const cancelReservation = (id: number) => api.delete(`/coworking/reservations/${id}`);

export const getReservation = (id: number) =>
  api.get<CoworkingReservationDto>(`/coworking/reservations/${id}`).then((r) => r.data);

export const devConfirmReservation = (id: number) =>
  api.post<CoworkingReservationDto>(`/coworking/reservations/${id}/dev-confirm`).then((r) => r.data);
