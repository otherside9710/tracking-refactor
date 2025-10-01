export interface RegisterCheckpointDTO {
  id?: string;
  unitId: string;
  trackingId?: string;
  status: string;
  timestamp: string;
  location: string;
  description: string;
}
