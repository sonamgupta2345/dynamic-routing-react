export default function Loading() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      
      <div className="text-center">
        
        {/* Spinner */}
        <div className="w-16 h-16 border-4 border-blue-500 border-dashed rounded-full animate-spin mx-auto"></div>

        {/* Text */}
        <h2 className="mt-4 text-xl font-semibold text-gray-700">
          Loading...
        </h2>

      </div>
    </div>
  );
}