import Image from "next/image";

export default function About() {
  return (
    <div className="bg-gray-50">

      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-6 py-20 text-center">
          <h1 className="text-5xl font-extrabold">About MicroMart</h1>
          <p className="mt-6 text-lg text-blue-100 max-w-3xl mx-auto">
            Your trusted destination for quality products, affordable pricing,
            and excellent customer experience.
          </p>
        </div>
      </section>

      {/* ABOUT CONTENT */}
      <section className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">
            Who We Are
          </h2>
          <p className="mt-4 text-gray-600 leading-relaxed">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Quisquam, quos. We are committed to providing the best
            shopping experience with premium quality products.
          </p>
          <p className="mt-4 text-gray-600 leading-relaxed">
            Our platform connects customers with top brands and ensures
            fast delivery, secure payments, and customer satisfaction.
          </p>
        </div>

        <div className="flex justify-center">
          <Image
            src="/about.png"
            alt="About MicroMart"
            width={350}
            height={350}
            className="rounded-2xl shadow-xl hover:scale-105 transition"
          />
        </div>
      </section>

      {/* VISION & MISSION */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-8">
          
          <div className="p-8 rounded-2xl shadow-lg hover:shadow-2xl transition">
            <h3 className="text-2xl font-bold text-blue-600">
              Our Vision 🚀
            </h3>
            <p className="mt-4 text-gray-600">
              To become the most trusted online marketplace delivering
              innovation, quality, and value to customers worldwide.
            </p>
          </div>

          <div className="p-8 rounded-2xl shadow-lg hover:shadow-2xl transition">
            <h3 className="text-2xl font-bold text-purple-600">
              Our Mission 🎯
            </h3>
            <p className="mt-4 text-gray-600">
              To offer a seamless shopping experience with high-quality
              products, fast delivery, and world-class support.
            </p>
          </div>

        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-gray-100 py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-gray-800">
            What Our Customers Say
          </h2>
          <p className="mt-3 text-gray-500">
            Trusted by thousands of happy customers
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            
            {[
              { name: "Shahrukh Khan", img: "/testimonial-1.jpg" },
              { name: "Sunil Grover", img: "/testimonial-2.jpg" },
              { name: "Akshay Kumar", img: "/testimonial-3.jpg" },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg hover:-translate-y-2 transition"
              >
                <Image
                  src={item.img}
                  alt={item.name}
                  width={90}
                  height={90}
                  className="rounded-full mx-auto border-4 border-blue-500"
                />
                <h3 className="mt-4 text-xl font-semibold text-blue-600">
                  {item.name}
                </h3>
                <p className="mt-3 text-gray-600">
                  “Amazing service and premium product quality. Highly recommended!”
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>

    </div>
  );
}
