export interface ServiceRequest {
  fullName: string;
  email: string;
  phone: string;
  requestDescription: string;
  offeredPrice: string;
}

export enum FormStatus {
  IDLE = 'IDLE',
  SUBMITTING = 'SUBMITTING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}