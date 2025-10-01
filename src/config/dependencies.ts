import { InMemoryCheckpointRepository } from '../contexts/tracking/infrastructure/repositories/InMemoryCheckpointRepository';
import { InMemoryUnitRepository } from '../contexts/tracking/infrastructure/repositories/InMemoryUnitRepository';
import { RegisterCheckpoint } from '../contexts/tracking/application/use-cases/RegisterCheckpoint';
import { GetTrackingHistory } from '../contexts/tracking/application/use-cases/GetTrackingHistory';
import { ListUnitsByStatus } from '../contexts/tracking/application/use-cases/ListUnitsByStatus';
import { RegisterCheckpointController } from '../interfaces/tracking/http/controllers/post/RegisterCheckpointController';
import { GetTrackingHistoryController } from '../interfaces/tracking/http/controllers/get/GetTrackingHistoryController';
import { ListUnitsByStatusController } from '../interfaces/tracking/http/controllers/get/ListUnitsByStatusController';
import { TrackingRoutes } from '../interfaces/tracking/http/routes/TrackingRoutes';

export function buildDependencies() {
  // Repositories
  const checkpointRepo = new InMemoryCheckpointRepository();
  const unitRepo = new InMemoryUnitRepository();

  // Use Cases
  const registerCheckpoint = new RegisterCheckpoint(checkpointRepo, unitRepo);
  const getHistory = new GetTrackingHistory(checkpointRepo);
  const listUnits = new ListUnitsByStatus(unitRepo);

  // Controllers
  const registerCheckpointController = new RegisterCheckpointController(
    registerCheckpoint,
  );
  const getTrackingHistoryController = new GetTrackingHistoryController(
    getHistory,
  );
  const listUnitsByStatusController = new ListUnitsByStatusController(
    listUnits,
  );

  // Routes
  const trackingRoutes = new TrackingRoutes(
    registerCheckpointController,
    getTrackingHistoryController,
    listUnitsByStatusController,
  );

  return {
    // Repositories
    checkpointRepo,
    unitRepo,
    // Use Cases
    registerCheckpoint,
    getHistory,
    listUnits,
    // Controllers
    registerCheckpointController,
    getTrackingHistoryController,
    listUnitsByStatusController,
    // Routes
    trackingRoutes,
  };
}
