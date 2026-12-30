export type Response<T> = {
  next: string | null;
  results: T[];
};
