

export default function Home() {
  return (
    <section className="min-h-[80vh] flex flex-col justify-center items-center text-center px-6">
      
      {/* Heading */}
      <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
        Build Modern Websites with{" "}
        <span className="text-orange-600">Next.js</span>
      </h1>

      {/* Subtitle */}
      <p className="text-gray-600 max-w-2xl mb-8 text-lg">
        A powerful React framework for building fast, scalable, and SEO-friendly 
        web applications. Start your journey as a full-stack developer today.
      </p>

      {/* Buttons */}
      <div className="flex gap-4 flex-wrap justify-center">
        <a
          href="/blog"
          className="bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition shadow-md"
        >
          Explore Blog
        </a>

        <a
          href="/contact"
          className="border border-gray-300 px-6 py-3 rounded-lg hover:bg-orange-100 transition"
        >
          Contact Us
        </a>
      </div>

      {/* Extra Feature Section */}
      <div className="grid md:grid-cols-3 gap-6 mt-16 max-w-5xl">
        
        <div className="bg-orange-100 p-6 rounded-xl shadow-md hover:shadow-lg transition">
          <h3 className="text-xl font-semibold mb-2">⚡ Fast</h3>
          <p className="text-gray-600">
            Optimized performance with server-side rendering.
          </p>
        </div>

        <div className="bg-orange-100 p-6 rounded-xl shadow-md hover:shadow-lg transition">
          <h3 className="text-xl font-semibold mb-2">🎨 Modern UI</h3>
          <p className="text-gray-600">
            Build beautiful interfaces with Tailwind CSS.
          </p>
        </div>

        <div className="bg-orange-100 p-6 rounded-xl shadow-md hover:shadow-lg transition">
          <h3 className="text-xl font-semibold mb-2">🚀 Scalable</h3>
          <p className="text-gray-600">
            Perfect for small projects to large-scale apps.
          </p>
        </div>

      </div>

    </section>
  );
}


