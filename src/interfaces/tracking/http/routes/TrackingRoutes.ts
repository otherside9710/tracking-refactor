import { FastifyInstance } from 'fastify';
import { RegisterCheckpointController } from '@interfaces/tracking/http/controllers/post/RegisterCheckpointController';
import { GetTrackingHistoryController } from '@interfaces/tracking/http/controllers/get/GetTrackingHistoryController';
import { ListUnitsByStatusController } from '@interfaces/tracking/http/controllers/get/ListUnitsByStatusController';
import { IController } from '@interfaces/shared/http/controllers/IController';

export class TrackingRoutes implements IController {
  constructor(
    private readonly registerCheckpointController: RegisterCheckpointController,
    private readonly getTrackingHistoryController: GetTrackingHistoryController,
    private readonly listUnitsByStatusController: ListUnitsByStatusController,
  ) {}

  public register(app: FastifyInstance): void {
    this.registerCheckpointController.register(app);
    this.getTrackingHistoryController.register(app);
    this.listUnitsByStatusController.register(app);
  }
}
