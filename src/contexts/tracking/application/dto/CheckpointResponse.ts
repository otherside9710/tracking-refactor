export interface CheckpointResponse {
  id: string;
  unitId: string;
  trackingId?: string;
  status: string;
  location: string;
  description: string;
  timestamp: string;
}
