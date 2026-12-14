import type { NextFunction, Request, RequestHandler, Response } from 'express';

/** Error with an HTTP status, turned into a JSON response by the error handler. */
export class HttpError extends Error {
  constructor(
    public readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

export const badRequest = (message: string) => new HttpError(400, message);
export const notFound = (message: string) => new HttpError(404, message);

/** Express 4 does not catch rejected promises: forward them to the error handler. */
export const asyncHandler =
  (fn: (req: Request, res: Response) => Promise<unknown>): RequestHandler =>
  (req, res, next) => {
    fn(req, res).catch(next);
  };

/** Keeps only plain string query parameters (?a=1&a=2 or ?a[b]=1 are rejected). */
export function stringQuery(query: Request['query']): Record<string, string | undefined> {
  const out: Record<string, string | undefined> = {};
  for (const [key, value] of Object.entries(query)) {
    if (value === undefined) continue;
    if (typeof value !== 'string') throw badRequest(`${key} must be a single value`);
    out[key] = value;
  }
  return out;
}

const reasons: Record<number, string> = { 400: 'Bad Request', 404: 'Not Found', 500: 'Internal Server Error' };

/** JSON error body: { statusCode, message, error } (the frontend reads `message`). */
export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction) {
  // Malformed JSON body sent by the client
  const parseError = err instanceof SyntaxError && (err as { status?: number }).status === 400;
  const status = err instanceof HttpError ? err.status : parseError ? 400 : 500;
  if (status === 500) console.error(err);
  res.status(status).json({
    statusCode: status,
    message: status === 500 ? 'Internal server error' : parseError ? 'Invalid JSON body' : (err as Error).message,
    error: reasons[status] ?? 'Error',
  });
}
