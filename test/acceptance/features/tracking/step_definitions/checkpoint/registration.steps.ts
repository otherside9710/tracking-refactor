import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from 'chai';
import { buildApp } from '../../../../../../src/app';
import { FastifyInstance } from 'fastify';
import { TestContext } from '../context';

export let app: FastifyInstance;
export let response: any;
export let errorResponse: any;

Given('I have a unit with ID {string}', function (this: TestContext, id: string) {
  this.unitId = id;
  this.trackingId = `TRK${id}`; // Genera un tracking ID basado en el unit ID
});

When('I register a checkpoint with status {string}', async function (this: TestContext, status: string) {
  app = await buildApp();
  
  response = await app.inject({
    method: 'POST',
    url: '/api/v1/checkpoints',
    payload: {
      unitId: this.unitId,
      trackingId: this.trackingId,
      status,
      timestamp: new Date().toISOString(),
      location: 'Test Location',
      description: 'Test Description'
    }
  });
});

When('I try to register a checkpoint without location', async function (this: TestContext) {
  app = await buildApp();
  
  response = await app.inject({
    method: 'POST',
    url: '/api/v1/checkpoints',
    payload: {
      unitId: this.unitId,
      status: 'IN_TRANSIT',
      timestamp: new Date().toISOString(),
      description: 'Test Description'
    }
  });
  errorResponse = response;
});

Then('the checkpoint should be created successfully', function () {
  expect(response.statusCode).to.equal(201);
  const body = JSON.parse(response.payload);
  expect(body.data).to.have.property('id');
});

Then('I should receive a validation error', function () {
  expect(errorResponse.statusCode).to.equal(400);
  const body = JSON.parse(errorResponse.payload);
  expect(body).to.have.property('error');
  expect(body).to.have.property('message');
  expect(body).to.have.property('validation');
});

Then('the checkpoint should not be created', async function (this: TestContext) {
  const historyResponse = await app.inject({
    method: 'GET',
    url: `/api/v1/tracking/${this.trackingId}?page=1&itemsPerPage=10`
  });
  
  const body = JSON.parse(historyResponse.payload);
  expect(body.history).to.be.empty;
});

Then('the unit status should be {string}', async function (this: TestContext, expectedStatus: string) {
  const response = await app.inject({
    method: 'GET',
    url: `/api/v1/shipments?status=${expectedStatus}&page=1&itemsPerPage=10`
  });
  
  expect(response.statusCode).to.equal(200);
  const body = JSON.parse(response.payload);
  const unit = body.data.find((u: any) => u.id === this.unitId);
  expect(unit).to.exist;
  expect(unit.status).to.equal(expectedStatus);
});