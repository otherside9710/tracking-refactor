import { World } from '@cucumber/cucumber';

export interface TestContext extends World {
  unitId?: string;
  trackingId?: string;
}