import { InMemoryUnitRepository } from '../../../../../../src/contexts/tracking/infrastructure/repositories/InMemoryUnitRepository';
import { Unit } from '../../../../../../src/contexts/tracking/domain/entities/Unit';
import { UnitId } from '../../../../../../src/contexts/tracking/domain/value-objects/UnitId';
import { Status } from '../../../../../../src/contexts/tracking/domain/value-objects/Status';
import { TrackingId } from '../../../../../../src/contexts/tracking/domain/value-objects/TrackingId';

describe('InMemoryUnitRepository', () => {
  let repository: InMemoryUnitRepository;
  let unit: Unit;

  beforeEach(() => {
    repository = new InMemoryUnitRepository();
    unit = new Unit({
      id: UnitId.create('test-unit-id'),
      trackingId: TrackingId.create('test-tracking-id'),
      status: Status.create('CREATED'),
      location: 'Test Location',
      description: 'Test Description'
    });
  });

  describe('findById', () => {
    it('should return null for non-existing unit', async () => {
      const result = await repository.findById('non-existing-id');
      expect(result).toBeNull();
    });

    it('should return unit for existing id', async () => {
      await repository.save(unit);
      const result = await repository.findById(unit.id.toString());
      expect(result).toBe(unit);
    });
  });

  describe('save', () => {
    it('should save unit successfully', async () => {
      await repository.save(unit);
      const saved = await repository.findById(unit.id.toString());
      expect(saved).toBe(unit);
    });
  });

  describe('upsert', () => {
    it('should add new unit if it does not exist', async () => {
      await repository.upsert(unit);
      const saved = await repository.findById(unit.id.toString());
      expect(saved).toBe(unit);
    });

    it('should save multiple units', async () => {
      const unit2 = new Unit({
        id: UnitId.create('test-unit-id-2'),
        status: Status.create('CREATED'),
        location: 'Test Location 2',
        description: 'Test Description 2'
      });

      await repository.upsert(unit);
      await repository.upsert(unit2);

      const saved1 = await repository.findById(unit.id.toString());
      const saved2 = await repository.findById(unit2.id.toString());

      expect(saved1).toBe(unit);
      expect(saved2).toBe(unit2);
    });
  });

  describe('listByStatus', () => {
    beforeEach(async () => {
      // Create 15 units for pagination testing
      for (let i = 0; i < 15; i++) {
        const status = i < 10 ? 'CREATED' : 'IN_TRANSIT';
        const newUnit = new Unit({
          id: UnitId.create(`test-unit-id-${i}`),
          status: Status.create(status),
          location: `Test Location ${i}`,
          description: `Test Description ${i}`
        });
        await repository.save(newUnit);
      }
    });

    it('should return first page of units with default pagination', async () => {
      const result = await repository.listByStatus('CREATED');
      
      expect(result.data).toHaveLength(10);
      expect(result.meta.currentPage).toBe(1);
      expect(result.meta.itemsPerPage).toBe(10);
      expect(result.meta.totalItems).toBe(10);
      expect(result.meta.totalPages).toBe(1);
    });

    it('should return correct units for IN_TRANSIT status', async () => {
      const result = await repository.listByStatus('IN_TRANSIT');
      
      expect(result.data).toHaveLength(5);
      expect(result.meta.totalItems).toBe(5);
      expect(result.meta.totalPages).toBe(1);
      expect(result.data.every(u => u.status.toString() === 'IN_TRANSIT')).toBe(true);
    });

    it('should limit items per page to maximum allowed', async () => {
      const result = await repository.listByStatus('CREATED', 1, 300);
      
      expect(result.meta.itemsPerPage).toBe(200); // Maximum allowed
    });

    it('should return empty data for non-existing status', async () => {
      const result = await repository.listByStatus('NON_EXISTING_STATUS');
      
      expect(result.data).toHaveLength(0);
      expect(result.meta.totalItems).toBe(0);
      expect(result.meta.totalPages).toBe(0);
    });

    it('should handle pagination correctly', async () => {
      // Create more units to test pagination
      for (let i = 15; i < 25; i++) {
        const newUnit = new Unit({
          id: UnitId.create(`test-unit-id-${i}`),
          status: Status.create('CREATED'),
          location: `Test Location ${i}`,
          description: `Test Description ${i}`
        });
        await repository.save(newUnit);
      }

      const page1 = await repository.listByStatus('CREATED', 1, 8);
      const page2 = await repository.listByStatus('CREATED', 2, 8);
      const page3 = await repository.listByStatus('CREATED', 3, 8);

      expect(page1.data).toHaveLength(8);
      expect(page2.data).toHaveLength(8);
      expect(page3.data).toHaveLength(4);
      expect(page1.meta.totalItems).toBe(20);
      expect(page1.meta.totalPages).toBe(3);
    });
  });
});