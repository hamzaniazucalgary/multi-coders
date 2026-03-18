'use client';

export default function ReconnectBanner({ isConnected }: { isConnected: boolean }) {
  if (isConnected) return null;

  return (
    <div className="bg-yellow-900/80 border-b border-yellow-700 px-4 py-2 text-center text-sm text-yellow-200">
      Reconnecting to server...
    </div>
  );
}
