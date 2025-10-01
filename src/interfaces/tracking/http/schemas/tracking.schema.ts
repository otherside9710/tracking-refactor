import {
  ExtendedFastifySchema,
  JsonSchema,
} from '@shared/infrastructure/types/schema';

export const statusSchema: JsonSchema = {
  type: 'string',
  enum: [
    'CREATED',
    'PICKED_UP',
    'IN_TRANSIT',
    'AT_FACILITY',
    'OUT_FOR_DELIVERY',
    'DELIVERED',
    'EXCEPTION',
  ],
};

export const registerCheckpointSchema: ExtendedFastifySchema = {
  body: {
    type: 'object',
    required: ['unitId', 'status', 'location', 'description'],
    properties: {
      id: { type: 'string', format: 'uuid' },
      unitId: { type: 'string', minLength: 1 },
      trackingId: { type: 'string', minLength: 1 },
      status: statusSchema,
      location: { type: 'string' },
      description: { type: 'string' },
      timestamp: { type: 'string', format: 'date-time' },
    },
    additionalProperties: false,
  },
};

export const getTrackingHistorySchema: ExtendedFastifySchema = {
  params: {
    type: 'object',
    required: ['trackingId'],
    properties: {
      trackingId: { type: 'string', minLength: 1 },
    },
  },
  querystring: {
    type: 'object',
    properties: {
      page: { type: 'integer', minimum: 1 },
      itemsPerPage: { type: 'integer', minimum: 1, maximum: 200 },
    },
  },
};

export const listUnitsByStatusSchema: ExtendedFastifySchema = {
  querystring: {
    type: 'object',
    required: ['status'],
    properties: {
      status: statusSchema,
      page: { type: 'integer', minimum: 1 },
      itemsPerPage: { type: 'integer', minimum: 1, maximum: 200 },
    },
  },
};
