/**
 * Mock API layer.
 *
 * There is no real backend in this take-home. Every domain service funnels
 * through `apiRequest` so that:
 *   - Every call is genuinely async (Promise-based), like a real fetch.
 *   - Network latency is simulated, so loading states are real and worth
 *     building for (skeletons, spinners, etc. actually get exercised).
 *   - A small, configurable error rate exists so error states aren't
 *     theoretical — TanStack Query's retry/error UI has something to do.
 *
 * Swapping this for real `fetch` calls later means changing this one file;
 * every `*.service.ts` and every hook stays the same.
 */

export class ApiError extends Error {
  status: number;

  constructor(message: string, status = 500) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

export interface ApiRequestOptions {
  /** Simulated network latency range, in ms. */
  delay?: [min: number, max: number];
  /** Probability (0–1) this call rejects with an ApiError. Default: 0. */
  errorRate?: number;
  errorMessage?: string;
}

function randomBetween(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function apiRequest<T>(
  resolver: () => T,
  options: ApiRequestOptions = {}
): Promise<T> {
  const { delay = [250, 600], errorRate = 0, errorMessage } = options;

  return new Promise<T>((resolve, reject) => {
    const ms = randomBetween(delay[0], delay[1]);
    setTimeout(() => {
      if (errorRate > 0 && Math.random() < errorRate) {
        reject(
          new ApiError(
            errorMessage ?? 'Something went wrong while fetching data.',
            500
          )
        );
        return;
      }
      try {
        resolve(resolver());
      } catch (err) {
        reject(err);
      }
    }, ms);
  });
}

/** Shape used for paginated list responses across services. */
export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export function paginate<T>(
  items: T[],
  page = 1,
  pageSize = 10
): PaginatedResult<T> {
  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * pageSize;
  const data = items.slice(start, start + pageSize);

  return { data, total, page: safePage, pageSize, totalPages };
}
