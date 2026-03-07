import Image from "next/image";

export default function Contact() {
  return (
    <>
      {/* Hero */}
      <section className="bg-blue-50 py-14 text-center">
        <h1 className="text-4xl font-bold text-blue-600 mb-3">Contact Us</h1>
        <p className="text-gray-600 text-lg">
          We'd love to hear from you. Reach out for support, questions, or feedback.
        </p>
      </section>

      {/* Content */}
      <section className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

          {/* Contact Info Card */}
          <div className="bg-white p-6 rounded-2xl shadow-lg">
            <h3 className="text-2xl font-bold text-blue-600 mb-6 text-center">
              Contact Information
            </h3>

            <div className="space-y-4 text-gray-700">
              <p><span className="font-semibold text-blue-500">Email:</span> eng.utkarshmishra@gmail.com</p>
              <p><span className="font-semibold text-blue-500">Phone:</span> +91 8104591013</p>
              <p>
                <span className="font-semibold text-blue-500">Address:</span><br />
                Vasai East Salt Plant, Vasai East, <br />
                Vasai-Virar, Rajavali, Maharashtra 401208
              </p>
            </div>

            {/* Responsive Map */}
            <div className="mt-6 rounded-xl overflow-hidden shadow">
              
<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3763.3740600458054!2d72.85528197117468!3d19.39623750180799!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7af2ff3482713%3A0x5afbb8ac6ecad6dc!2sWaghral%20Pada%20Rd%2C%20Vasai%20East%20Salt%20Plant%2C%20Vasai%20East%2C%20Vasai-Virar%2C%20Rajavali%2C%20Maharashtra%20401208!5e0!3m2!1sen!2sin!4v1772872666999!5m2!1sen!2sin" 
 className="w-full h-64 border-0" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"/>


            </div>
          </div>

          {/* Contact Form Card */}
          <div className="bg-white p-6 rounded-2xl shadow-lg">
            <h3 className="text-2xl font-bold text-blue-600 mb-6 text-center">
              Send a Message
            </h3>

            <form className="space-y-4">
              <input
                type="text"
                placeholder="Full Name"
                className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-blue-500 outline-none"
              />
              <input
                type="email"
                placeholder="Email Address"
                className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-blue-500 outline-none"
              />
              <input
                type="text"
                placeholder="Subject"
                className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-blue-500 outline-none"
              />
              <textarea
                placeholder="Your Message"
                rows={6}
                className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-blue-500 outline-none"
              />

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition"
              >
                Send Message
              </button>
            </form>
          </div>

        </div>
      </section>
    </>
  );
}
