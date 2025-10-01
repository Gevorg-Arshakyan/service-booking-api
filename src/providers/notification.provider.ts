export interface NotificationProvider {
  sendBookingCreated(to: string, payload: any): Promise<void>;
}
