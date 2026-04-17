

export default function About() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-12">
      
      {/* Heading */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">
          About Me
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Passionate full-stack developer focused on building modern, fast, and user-friendly web applications.
        </p>
      </div>

      {/* Main Content */}
      <div className="grid md:grid-cols-2 gap-10 items-center">
        
        {/* Left Content */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">
            Who I Am 👩‍💻
          </h2>
          <p className="text-gray-600 mb-4">
            I am a dedicated developer specializing in modern web technologies like Next.js, React, and Node.js. 
            I enjoy solving real-world problems and creating applications that are both beautiful and functional.
          </p>
          <p className="text-gray-600">
            Currently, I am focusing on improving my full-stack development skills and building projects that 
            showcase my abilities in frontend and backend technologies.
          </p>
        </div>

        {/* Right Cards */}
        <div className="grid gap-6">
          
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">🚀 Skills</h3>
            <p className="text-gray-600">
              HTML, CSS, JavaScript, React, Next.js, Node.js, MongoDB, Python
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">🎯 Goals</h3>
            <p className="text-gray-600">
              To become a highly skilled full-stack developer and build impactful real-world applications.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">💡 Interests</h3>
            <p className="text-gray-600">
              UI/UX Design, Web Development, Problem Solving, Learning New Technologies
            </p>
          </div>

        </div>
      </div>

      {/* Bottom Section */}
      <div className="text-center mt-16">
        <h2 className="text-2xl font-semibold mb-4">
          Let’s Work Together 🤝
        </h2>
        <p className="text-gray-600 mb-6">
          I am always open to opportunities and collaborations. Feel free to reach out!
        </p>
        <a
          href="/contact"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition shadow-md"
        >
          Contact Me
        </a>
      </div>

    </section>
  );
}