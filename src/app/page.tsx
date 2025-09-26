import Image from "next/image"

export default function HomePage() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="grid md:grid-cols-2 gap-8 items-center max-w-5xl mx-auto p-6">
        {/* Left Side: Image */}
        <div className="flex justify-center md:justify-start">
          <Image
            src="/khan.jpg" // 👉 apni pic ko public/profile.jpg me rakho
            alt="Profile Picture"
            width={300}
            height={300}
            className="rounded-2xl shadow-lg"
          />
        </div>

        {/* Right Side: Text */}
        <div className="text-center md:text-left">
          <h1 className="text-4xl font-extrabold text-purple-700 mb-4">
            INTAZAR KHAN
          </h1>
          <h2 className="text-xl font-semibold text-gray-700 mb-3">
            AI Automation Expert
          </h2>
          <p className="text-gray-600 leading-relaxed">
            I specialize in creating intelligent automation systems that help
            businesses grow faster. With expertise in AI tools and Next.js, I
            deliver smart solutions for real-world challenges. My goal is to
            make technology work seamlessly for you.
          </p>
        </div>
      </div>
    </section>
  )
}
