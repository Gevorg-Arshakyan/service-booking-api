import { NotificationProvider } from './notification.provider';
export class MockNotificationProvider implements NotificationProvider {
  async sendBookingCreated(to: string, payload: any) {
    console.log('[MOCK notify]', to, payload);
  }
}
