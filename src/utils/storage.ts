import type { ZodType } from 'zod';

export function readStorage<T>(
  key: string,
  fallback: T,
  schema: ZodType<T>
): T {
  try {
    const savedValue = localStorage.getItem(key);
    if (savedValue === null) return fallback;

    const parsedValue: unknown = JSON.parse(savedValue);
    const result = schema.safeParse(parsedValue);

    return result.success ? result.data : fallback;
  } catch {
    return fallback;
  }
}

export function writeStorage<T>(
  key: string,
  value: T,
  schema: ZodType<T>
): boolean {
  try {
    const result = schema.safeParse(value);
    if (!result.success) return false;

    localStorage.setItem(key, JSON.stringify(result.data));
    return true;
  } catch {
    return false;
  }
}
