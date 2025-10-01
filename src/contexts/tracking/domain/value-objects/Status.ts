export class Status {
  private constructor(private readonly value: string) {
    this.ensureValidStatus(value);
  }

  private static readonly VALID_STATUSES = new Set([
    'CREATED',
    'PICKED_UP',
    'IN_TRANSIT',
    'AT_FACILITY',
    'OUT_FOR_DELIVERY',
    'DELIVERED',
    'EXCEPTION',
  ]);

  private ensureValidStatus(status: string): void {
    if (!Status.VALID_STATUSES.has(status)) {
      throw new Error(`Invalid status: ${status}`);
    }
  }

  static create(value: string): Status {
    return new Status(value);
  }

  toString(): string {
    return this.value;
  }

  equals(other: Status): boolean {
    return this.value === other.value;
  }

  static isValid(status: string): boolean {
    return Status.VALID_STATUSES.has(status);
  }
}
