export const registerCheckpointSchema = {
  body: {
    type: 'object',
    required: ['unitId', 'status'],
    properties: {
      id: { type: 'string' },
      unitId: { type: 'string' },
      trackingId: { type: 'string' },
      status: {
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
      },
      timestamp: { type: 'string', format: 'date-time' },
      metadata: { type: 'object' },
    },
  },
};
module.exports = { registerCheckpointSchema };
