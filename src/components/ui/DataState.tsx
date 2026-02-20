type DataStateProps = {
  loading: boolean;
  error: string;
  isEmpty: boolean;
  children: React.ReactNode;
};

export function DataState({ loading, error, isEmpty, children }: DataStateProps) {
  if (loading) return <p>Loading data...</p>;
  if (error) return <p role="alert">{error}</p>;
  if (isEmpty) return <p>No data available.</p>;

  return <>{children}</>;
}