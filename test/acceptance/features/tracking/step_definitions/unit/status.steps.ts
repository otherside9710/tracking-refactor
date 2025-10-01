import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from 'chai';
import { buildApp } from '../../../../../../src/app';
import { FastifyInstance } from 'fastify';
import { TestContext } from '../context';

export let app: FastifyInstance;
export let response: any;

Given('I have several units with different statuses', async function () {
  app = await buildApp();
  
  const units = [
    { id: 'UNIT001', status: 'CREATED' },
    { id: 'UNIT002', status: 'IN_TRANSIT' },
    { id: 'UNIT003', status: 'IN_TRANSIT' },
    { id: 'UNIT004', status: 'DELIVERED' }
  ];

  for (const unit of units) {
    await app.inject({
      method: 'POST',
      url: '/api/v1/checkpoints',
      payload: {
        unitId: unit.id,
        status: unit.status,
        timestamp: new Date().toISOString(),
        location: 'Test Location',
        description: 'Test Description'
      }
    });
  }
});

When('I search for units with status {string}', async function (status: string) {
  response = await app.inject({
    method: 'GET',
    url: `/api/v1/shipments?status=${status}&page=1&itemsPerPage=10`
  });
});

Then('I should receive a paginated list', function () {
  expect(response.statusCode).to.equal(200);
  const body = JSON.parse(response.payload);
  expect(body).to.have.property('data');
  expect(body).to.have.property('meta');
  expect(body.meta).to.have.property('currentPage');
  expect(body.meta).to.have.property('totalPages');
  expect(body.meta).to.have.property('itemsPerPage');
  expect(body.meta).to.have.property('totalItems');
});

Then('all units should have status {string}', function (status: string) {
  const body = JSON.parse(response.payload);
  expect(body.data.every((unit: any) => unit.status === status)).to.be.true;
});