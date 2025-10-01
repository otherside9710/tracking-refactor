import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from 'chai';
import { buildApp } from '../../../../../../src/app';
import { FastifyInstance } from 'fastify';
import { TestContext } from '../context';

export let app: FastifyInstance;
export let response: any;

Given('I have a unit with tracking ID {string}', function (this: TestContext, id: string) {
  this.trackingId = id;
});

Given('it has several registered checkpoints', async function (this: TestContext) {
  app = await buildApp();
  
  const checkpoints = [
    { status: 'CREATED', timestamp: '2025-10-01T10:00:00Z' },
    { status: 'IN_TRANSIT', timestamp: '2025-10-01T11:00:00Z' },
    { status: 'AT_FACILITY', timestamp: '2025-10-01T12:00:00Z' }
  ];

  for (const cp of checkpoints) {
    await app.inject({
      method: 'POST',
      url: '/api/v1/checkpoints',
      payload: {
        unitId: this.unitId,
        trackingId: this.trackingId,
        status: cp.status,
        timestamp: cp.timestamp,
        location: 'Test Location',
        description: 'Test Description'
      }
    });
  }
});

When('I query the tracking history', async function (this: TestContext) {
  app = await buildApp();
  response = await app.inject({
    method: 'GET',
    url: `/api/v1/tracking/${this.trackingId}?page=1&itemsPerPage=10`
  });
});

Then('I should see a paginated list of checkpoints', function () {
  expect(response.statusCode).to.equal(200);
  const body = JSON.parse(response.payload);
  expect(body).to.have.property('meta');
  expect(body.meta).to.have.property('currentPage');
  expect(body.meta).to.have.property('totalPages');
});

Then('it should be ordered by date', function () {
  const body = JSON.parse(response.payload);
  const timestamps = body.history.map((cp: any) => new Date(cp.timestamp).getTime());
  const sortedTimestamps = [...timestamps].sort();
  expect(timestamps).to.deep.equal(sortedTimestamps);
});