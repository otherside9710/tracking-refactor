import { CheckpointId } from '../../../../../../src/contexts/tracking/domain/value-objects/CheckpointId';

describe('CheckpointId Value Object', () => {
  describe('create', () => {
    it('should create a CheckpointId with valid value', () => {
      const value = 'test-checkpoint-id';
      const checkpointId = CheckpointId.create(value);
      expect(checkpointId.toString()).toBe(value);
    });

    it('should throw error for empty value', () => {
      expect(() => CheckpointId.create('')).toThrow('CheckpointId cannot be empty');
    });

    it('should throw error for whitespace value', () => {
      expect(() => CheckpointId.create('   ')).toThrow('CheckpointId cannot be empty');
    });
  });

  describe('toString', () => {
    it('should return the id value as string', () => {
      const value = 'test-checkpoint-id';
      const checkpointId = CheckpointId.create(value);
      expect(checkpointId.toString()).toBe(value);
    });
  });

  describe('equals', () => {
    it('should return true for equal ids', () => {
      const id1 = CheckpointId.create('test-id');
      const id2 = CheckpointId.create('test-id');
      expect(id1.equals(id2)).toBe(true);
    });

    it('should return false for different ids', () => {
      const id1 = CheckpointId.create('test-id-1');
      const id2 = CheckpointId.create('test-id-2');
      expect(id1.equals(id2)).toBe(false);
    });
  });
});