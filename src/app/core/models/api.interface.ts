export type BaseApiResponse<T> = {
  status: 'success' | 'error';
  message: string | null;
  data: T;
};
