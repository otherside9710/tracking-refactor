import { FastifySchema } from 'fastify';

export type JsonSchema = {
  type: string;
  properties?: Record<string, any>;
  required?: string[];
  additionalProperties?: boolean;
  enum?: string[];
  format?: string;
  items?: JsonSchema;
  minLength?: number;
  maxLength?: number;
};

export interface ExtendedFastifySchema extends FastifySchema {
  body?: JsonSchema;
  querystring?: JsonSchema;
  params?: JsonSchema;
  headers?: JsonSchema;
  response?: Record<string, JsonSchema>;
}
