import { UnitId } from '../value-objects/UnitId';
import { TrackingId } from '../value-objects/TrackingId';
import { Status } from '../value-objects/Status';

export interface UnitProps {
  id: UnitId;
  trackingId?: TrackingId;
  status: Status;
  lastCheckpointAt?: string; // ISO
  location: string;
  description: string;
}

export class Unit {
  readonly id: UnitId;
  readonly trackingId?: TrackingId;
  readonly status: Status;
  readonly lastCheckpointAt?: string;
  readonly location: string;
  readonly description: string;

  constructor(props: UnitProps) {
    this.validateLocation(props.location);
    this.validateDescription(props.description);

    this.id = props.id;
    this.trackingId = props.trackingId;
    this.status = props.status;
    this.lastCheckpointAt = props.lastCheckpointAt;
    this.location = props.location;
    this.description = props.description;
  }

  private validateLocation(location: string): void {
    if (!location || location.trim() === '') {
      throw new Error('location required');
    }
  }

  private validateDescription(description: string): void {
    if (!description || description.trim() === '') {
      throw new Error('description required');
    }
  }
}
