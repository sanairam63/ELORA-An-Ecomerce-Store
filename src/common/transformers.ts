// Postgres returns DECIMAL columns as strings; this turns them back into numbers.
export const decimalTransformer = {
  to: (value?: number) => value,
  from: (value?: string | null) => (value === null || value === undefined ? value : parseFloat(value)),
};
