export abstract class DomainError extends Error {
  constructor(message: string) {
    super(message);
    this.name = this.constructor.name;
  }
}

export class InvalidArgumentError extends DomainError {
  constructor(argument: string, message: string) {
    super(`Invalid Argument: ${argument} - ${message}`);
  }
}

export class NotFoundError extends DomainError {
  constructor(entity: string, id: string) {
    super(`${entity} with id ${id} not found`);
  }
}

export class ValidationError extends DomainError {
  constructor(message: string) {
    super(`Validation Error: ${message}`);
  }
}
