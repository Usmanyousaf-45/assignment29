export default function HomePage() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-blue-500 to-indigo-600 text-white">
      <h1 className="text-5xl font-bold mb-4">Welcome to My Website 🌍</h1>
      <p className="text-lg max-w-xl text-center">
        یہ ایک سمپل ہوم پیج ہے جو Next.js اور Tailwind CSS سے بنایا گیا ہے۔  
        یہاں آپ اپنی مرضی کا text، images اور links لگا سکتے ہیں۔
      </p>
      <button className="mt-6 px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg shadow hover:bg-gray-200 transition">
        Get Started 🚀
      </button>
    </main>
  );
}
