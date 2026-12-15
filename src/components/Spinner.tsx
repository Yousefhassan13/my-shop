interface SpinnerProps {
  message?: string;
}

export default function Spinner({ message = 'Loading...' }: SpinnerProps) {
  return (
    <div
      role="status"
      className="flex flex-col items-center justify-center gap-4 py-16"
    >
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-200 border-t-blue-600" />
      <p className="text-sm font-medium text-gray-500">{message}</p>
    </div>
  );
}
