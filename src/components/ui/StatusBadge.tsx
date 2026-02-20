type StatusBadgeProps = {
  status: "active" | "draft";
};

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span className={`badge badge-${status}`}>
      {status}
    </span>
  );
}