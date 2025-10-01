import { CheckpointId } from '../value-objects/CheckpointId';
import { UnitId } from '../value-objects/UnitId';
import { TrackingId } from '../value-objects/TrackingId';
import { Status } from '../value-objects/Status';

export interface CheckpointProps {
  id: CheckpointId;
  unitId: UnitId;
  trackingId?: TrackingId;
  status: Status;
  timestamp: string; // ISO
  location: string;
  description: string;
}

export class Checkpoint {
  readonly id: CheckpointId;
  readonly unitId: UnitId;
  readonly trackingId?: TrackingId;
  readonly status: Status;
  readonly timestamp: string;
  readonly location: string;
  readonly description: string;

  constructor(props: CheckpointProps) {
    this.id = props.id;
    this.unitId = props.unitId;
    this.trackingId = props.trackingId;
    this.status = props.status;
    this.timestamp = props.timestamp;
    this.location = props.location;
    this.description = props.description;

    if (!this.timestamp) {
      throw new Error('timestamp required');
    }

    if (!this.location) {
      throw new Error('location required');
    }

    if (!this.description) {
      throw new Error('description required');
    }
  }
}
