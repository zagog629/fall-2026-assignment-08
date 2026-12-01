import express, { type Request, type Response } from 'express';

export const app = express();

app.use(express.json());

// (Do not modify) Health check endpoint
app.get('/health', function (_, res) {
  res.sendStatus(200);
});

type Operands = { a: number; b: number };

// Converts a single query parameter into a finite number.
// Returns null when the value is missing, empty, repeated (?a=1&a=2),
// or not a valid number (e.g. "foo", "12abc", "Infinity").
function parseOperand(value: unknown): number | null {
  if (typeof value !== 'string' || value.trim() === '') {
    return null;
  }

  const num = Number(value);
  return Number.isFinite(num) ? num : null;
}

// Reads `a` and `b` from the query string. If either is invalid, sends a
// 400 response and returns null so the route handler can stop early.
function getOperands(req: Request, res: Response): Operands | null {
  const a = parseOperand(req.query.a);
  const b = parseOperand(req.query.b);

  if (a === null || b === null) {
    res.status(400).json({ error: 'Invalid operands' });
    return null;
  }

  return { a, b };
}

// GET /api/v1/add?a=<number>&b=<number> -> { result: a + b }
app.get('/api/v1/add', function (req, res) {
  const operands = getOperands(req, res);
  if (!operands) return;

  res.json({ result: operands.a + operands.b });
});

// GET /api/v1/subtract?a=<number>&b=<number> -> { result: a - b }
app.get('/api/v1/subtract', function (req, res) {
  const operands = getOperands(req, res);
  if (!operands) return;

  res.json({ result: operands.a - operands.b });
});

// GET /api/v1/multiply?a=<number>&b=<number> -> { result: a * b }
app.get('/api/v1/multiply', function (req, res) {
  const operands = getOperands(req, res);
  if (!operands) return;

  res.json({ result: operands.a * operands.b });
});

// GET /api/v1/divide?a=<number>&b=<number> -> { result: a / b }
// Returns 400 { error: 'Division by zero' } when b is 0.
app.get('/api/v1/divide', function (req, res) {
  const operands = getOperands(req, res);
  if (!operands) return;

  if (operands.b === 0) {
    res.status(400).json({ error: 'Division by zero' });
    return;
  }

  res.json({ result: operands.a / operands.b });
});
