export class TrackingId {
  private constructor(private readonly value: string) {
    this.ensureValidId(value);
  }

  private ensureValidId(id: string): void {
    if (id === undefined || id === null || id.trim().length === 0) {
      throw new Error('TrackingId cannot be empty');
    }
  }

  static create(value?: string): TrackingId {
    if (value === undefined || value === null || value.trim().length === 0) {
      throw new Error('TrackingId cannot be empty');
    }
    return new TrackingId(value);
  }

  toString(): string {
    return this.value;
  }

  equals(other: TrackingId): boolean {
    return this.value === other.value;
  }
}
