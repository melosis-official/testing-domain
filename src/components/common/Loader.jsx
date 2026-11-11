export default function Loader({ fullScreen = false, message = 'Loading showroom...' }) {
  const content = (
    <div className="flex flex-col items-center justify-center gap-4 py-12" role="status" aria-live="polite">
      <div className="relative h-12 w-12">
        <div className="absolute inset-0 rounded-full border-2 border-gray-200" />
        <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-[#C5A46D]" />
      </div>
      <p className="text-sm font-medium tracking-wider text-gray-500 uppercase">{message}</p>
    </div>
  );

  if (fullScreen) {
    return (
      <div className="flex min-h-[65vh] w-full items-center justify-center bg-white">
        {content}
      </div>
    );
  }

  return content;
}

