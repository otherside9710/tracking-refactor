export class UnitId {
  private constructor(private readonly value: string) {
    this.ensureValidId(value);
  }

  private ensureValidId(id: string): void {
    if (id === undefined || id === null || id.trim().length === 0) {
      throw new Error('UnitId cannot be empty');
    }
  }

  static create(value?: string): UnitId {
    if (value === undefined || value === null || value.trim().length === 0) {
      throw new Error('UnitId cannot be empty');
    }
    return new UnitId(value);
  }

  toString(): string {
    return this.value;
  }

  equals(other: UnitId): boolean {
    return this.value === other.value;
  }
}
