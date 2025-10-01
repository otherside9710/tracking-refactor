import { Unit } from '@tracking/domain/entities/Unit';
import { UnitId } from '@tracking/domain/value-objects/UnitId';
import { TrackingId } from '@tracking/domain/value-objects/TrackingId';
import { Status } from '@tracking/domain/value-objects/Status';

describe('Unit Entity', () => {
  const validProps = {
    id: UnitId.create('test-id'),
    trackingId: TrackingId.create('test-tracking'),
    status: Status.create('IN_TRANSIT'),
    lastCheckpointAt: new Date().toISOString(),
    location: 'Test Location',
    description: 'Test Description'
  };

  it('should create a valid unit', () => {
    const unit = new Unit(validProps);
    expect(unit).toBeDefined();
    expect(unit.id).toBe(validProps.id);
    expect(unit.trackingId).toBe(validProps.trackingId);
    expect(unit.status).toBe(validProps.status);
  });

  it('should not allow empty location', () => {
    const invalidProps = {
      ...validProps,
      location: ''
    };
    expect(() => new Unit(invalidProps)).toThrow('location required');
  });

  it('should not allow empty description', () => {
    const invalidProps = {
      ...validProps,
      description: ''
    };
    expect(() => new Unit(invalidProps)).toThrow('description required');
  });
});