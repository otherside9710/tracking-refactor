import { Checkpoint } from '@tracking/domain/entities/Checkpoint';
import { CheckpointId } from '@tracking/domain/value-objects/CheckpointId';
import { UnitId } from '@tracking/domain/value-objects/UnitId';
import { TrackingId } from '@tracking/domain/value-objects/TrackingId';
import { Status } from '@tracking/domain/value-objects/Status';

describe('Checkpoint Entity', () => {
  const validProps = {
    id: CheckpointId.create('test-id'),
    unitId: UnitId.create('test-unit'),
    trackingId: TrackingId.create('test-tracking'),
    status: Status.create('IN_TRANSIT'),
    timestamp: new Date().toISOString(),
    location: 'Test Location',
    description: 'Test Description'
  };

  it('should create a valid checkpoint', () => {
    const checkpoint = new Checkpoint(validProps);
    expect(checkpoint).toBeDefined();
    expect(checkpoint.id).toBe(validProps.id);
    expect(checkpoint.unitId).toBe(validProps.unitId);
    expect(checkpoint.status).toBe(validProps.status);
  });

  it('should require timestamp', () => {
    const invalidProps = {
      ...validProps,
      timestamp: ''
    };
    expect(() => new Checkpoint(invalidProps)).toThrow('timestamp required');
  });

  it('should require location', () => {
    const invalidProps = {
      ...validProps,
      location: ''
    };
    expect(() => new Checkpoint(invalidProps)).toThrow('location required');
  });

  it('should require description', () => {
    const invalidProps = {
      ...validProps,
      description: ''
    };
    expect(() => new Checkpoint(invalidProps)).toThrow('description required');
  });
});