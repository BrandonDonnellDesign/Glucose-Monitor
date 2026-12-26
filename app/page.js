'use client'
import useSWR from 'swr';

const fetcher = async (url) => {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Glucose service returned HTTP ${response.status}`);
  return response.json();
};

const glucoseApiUrl = process.env.NEXT_PUBLIC_GLUCOSE_API_URL;

export default function Home() {
  const { data, error } = useSWR(glucoseApiUrl || null, fetcher, { refreshInterval: 5000 });

  if (!glucoseApiUrl) return <p className="text-gray-400 text-center">Set NEXT_PUBLIC_GLUCOSE_API_URL to connect your glucose service.</p>;
  if (error) return <p className="text-red-500 text-center">Failed to load data</p>;
  if (!data) return <p className="text-gray-400 text-center">Loading...</p>;

  const arrow = data.trend_arrow;
  const description = data.trend_description;
  const trendColor =
    description === 'slightly up'
      ? 'text-green-400'
      : description === 'steady'
      ? 'text-gray-400'
      : description === 'slightly falling'
      ? 'text-red-400'
      : 'text-gray-400';

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-800 to-black p-6">
      <div className="bg-gray-900 border border-gray-700 shadow-xl rounded-2xl p-8 text-center transform transition duration-300 hover:scale-105">
        <h1 className="text-2xl font-bold text-white mb-4">Glucose Monitor</h1>
        <p className="text-5xl font-semibold text-cyan-400 mb-4">
          {data.value}
        </p>
        <p className={`text-xl ${trendColor} mb-4`}>
          {description.charAt(0).toUpperCase() + description.slice(1)} {arrow}
        </p>
        <p className="text-sm text-gray-500">Updated: {data.time}</p>
      </div>
    </div>
  );
}