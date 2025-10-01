import { TrackingId } from '../../../../../../src/contexts/tracking/domain/value-objects/TrackingId';

describe('TrackingId Value Object', () => {
  describe('create', () => {
    it('should create a TrackingId with valid value', () => {
      const value = 'test-tracking-id';
      const trackingId = TrackingId.create(value);
      expect(trackingId.toString()).toBe(value);
    });

    it('should throw error for empty value', () => {
      expect(() => TrackingId.create('')).toThrow('TrackingId cannot be empty');
    });
  });

  describe('toString', () => {
    it('should return the id value as string', () => {
      const value = 'test-tracking-id';
      const trackingId = TrackingId.create(value);
      expect(trackingId.toString()).toBe(value);
    });
  });

  describe('equals', () => {
    it('should return true for equal ids', () => {
      const id1 = TrackingId.create('test-id');
      const id2 = TrackingId.create('test-id');
      expect(id1.equals(id2)).toBe(true);
    });

    it('should return false for different ids', () => {
      const id1 = TrackingId.create('test-id-1');
      const id2 = TrackingId.create('test-id-2');
      expect(id1.equals(id2)).toBe(false);
    });
  });
});