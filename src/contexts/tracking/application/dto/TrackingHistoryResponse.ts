import { CheckpointResponse } from './CheckpointResponse';
import { PaginationMeta } from '@shared/domain/types/PaginatedResponse';

export interface TrackingHistoryResponse {
  history: CheckpointResponse[];
  last: CheckpointResponse | null;
  meta: PaginationMeta;
}
