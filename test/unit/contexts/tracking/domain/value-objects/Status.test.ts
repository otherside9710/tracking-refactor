import { Status } from '../../../../../../src/contexts/tracking/domain/value-objects/Status';

describe('Status Value Object', () => {
  const validStatuses = [
    'CREATED',
    'PICKED_UP',
    'IN_TRANSIT',
    'AT_FACILITY',
    'OUT_FOR_DELIVERY',
    'DELIVERED',
    'EXCEPTION'
  ];

  describe('create', () => {
    it.each(validStatuses)('should create a Status with valid value %s', (status) => {
      const result = Status.create(status);
      expect(result.toString()).toBe(status);
    });

    it('should throw error for invalid status', () => {
      expect(() => Status.create('INVALID_STATUS')).toThrow('Invalid status: INVALID_STATUS');
    });
  });

  describe('equals', () => {
    it('should return true for equal statuses', () => {
      const status1 = Status.create('CREATED');
      const status2 = Status.create('CREATED');
      expect(status1.equals(status2)).toBe(true);
    });

    it('should return false for different statuses', () => {
      const status1 = Status.create('CREATED');
      const status2 = Status.create('DELIVERED');
      expect(status1.equals(status2)).toBe(false);
    });
  });

  describe('isValid', () => {
    it.each(validStatuses)('should return true for valid status %s', (status) => {
      expect(Status.isValid(status)).toBe(true);
    });

    it('should return false for invalid status', () => {
      expect(Status.isValid('INVALID_STATUS')).toBe(false);
    });
  });
});