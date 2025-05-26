export default function Home() {
  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)] bg-gray-50">
      <div className="flex flex-col items-center justify-center">
        <h1 className="text-3xl sm:text-5xl font-bold text-gray-800 mb-4">Coming Soon!</h1>
        <p className="text-lg sm:text-xl text-gray-600">We will be available soon. Stay tuned!</p>
      </div>
    </div>
  );
}
