import { UnitId } from '../../../../../../src/contexts/tracking/domain/value-objects/UnitId';

describe('UnitId Value Object', () => {
  describe('create', () => {
    it('should create a UnitId with valid value', () => {
      const value = 'test-unit-id';
      const unitId = UnitId.create(value);
      expect(unitId.toString()).toBe(value);
    });

    it('should throw error for empty value', () => {
      expect(() => UnitId.create('')).toThrow('UnitId cannot be empty');
    });

    it('should throw error for whitespace value', () => {
      expect(() => UnitId.create('   ')).toThrow('UnitId cannot be empty');
    });
  });

  describe('toString', () => {
    it('should return the id value as string', () => {
      const value = 'test-unit-id';
      const unitId = UnitId.create(value);
      expect(unitId.toString()).toBe(value);
    });
  });

  describe('equals', () => {
    it('should return true for equal ids', () => {
      const id1 = UnitId.create('test-id');
      const id2 = UnitId.create('test-id');
      expect(id1.equals(id2)).toBe(true);
    });

    it('should return false for different ids', () => {
      const id1 = UnitId.create('test-id-1');
      const id2 = UnitId.create('test-id-2');
      expect(id1.equals(id2)).toBe(false);
    });
  });
});