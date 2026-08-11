const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080';

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status?: number,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

export async function getJson<T>(path: string): Promise<T> {
  let response: Response;

  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      headers: { Accept: 'application/json' },
    });
  } catch {
    throw new ApiError('Unable to reach the reporting service. Check that the API is running.');
  }

  if (!response.ok) {
    throw new ApiError(
      `The reporting service responded with ${response.status} ${response.statusText}.`,
      response.status,
    );
  }

  return (await response.json()) as T;
}
