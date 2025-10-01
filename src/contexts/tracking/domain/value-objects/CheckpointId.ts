export class CheckpointId {
  private constructor(private readonly value: string) {
    this.ensureValidId(value);
  }

  private ensureValidId(id: string): void {
    if (id === undefined || id === null || id.trim().length === 0) {
      throw new Error('CheckpointId cannot be empty');
    }
  }

  static create(value?: string): CheckpointId {
    if (value === undefined || value === null || value.trim().length === 0) {
      throw new Error('CheckpointId cannot be empty');
    }
    return new CheckpointId(value);
  }

  toString(): string {
    return this.value;
  }

  equals(other: CheckpointId): boolean {
    return this.value === other.value;
  }
}
