import Link from "next/link";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faCartPlus } from "@fortawesome/free-solid-svg-icons";

export default function Home() { 
  return (
    <>
      <div className="container-fluid">
        <Image src="/hero-section1.jpg" alt="Flowbite Logo" sizes="100vw" objectFit="cover" width={5000} height={5000} />
      </div>
      <section>
        <div className="container mx-auto text-center py-10">
          <h1 className="text-4xl font-bold text-blue-500">Welcome to MicroMart</h1>
          <p className="text-lg py-4">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Praesentium consectetur laborum facilis temporibus distinctio itaque placeat qui sunt sequi officia, mollitia repellat veniam facere quam amet iste hic accusamus harum.
            Accusantium deleniti quam perspiciatis natus, magnam ad labore odit ex nostrum. Atque veritatis tempora non nesciunt, voluptatum libero quidem incidunt voluptatibus repellat vel sequi eligendi, hic quis cupiditate! Illum, veritatis!
            Esse, exercitationem? Eius vero similique pariatur, vel alias, laudantium numquam soluta porro distinctio ipsam itaque quidem accusantium, minima cumque mollitia atque quos commodi aliquid velit quaerat. Velit est accusamus a?</p>
          <Link href="/shop" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">Shop Now</Link>
        </div>
      </section>
      <hr />
      <section className="bg-gray-800">
        <div className="container mx-auto text-center py-10">
          <h1 className="text-4xl font-bold text-blue-500">Our Most Sold Products</h1>
          <p className="text-lg py-4">Quickly have a look on our most sold products from a range of vide products.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="rounded-lg shadow-md text-center">
              <Image src="/oppo1.png" alt="Oppo Phone" width={200} height={200} className="mx-auto " />
              <h2 className="text-2xl font-bold pt-2 text-blue-500">Oppo Phone</h2>
              <p className="text-lg py-2">Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.</p>
              <div className="flex items-center justify-center gap-4">
                <Link href="/product-detail/oppo-phone" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"> <FontAwesomeIcon icon={faEye} /> View Product</Link>
                <button className="bg-red-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"> <FontAwesomeIcon icon={faCartPlus} /> Add to Cart</button>
              </div>
            </div>
            <div className="rounded-lg shadow-md text-center">
              <Image src="/samsung.png" alt="Samsung Phone" width={160} height={160} className="mx-auto" />
              <h2 className="text-2xl font-bold pt-2 text-blue-500">Samsung Phone</h2>
              <p className="text-lg py-2">Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.</p>
              <div className="flex items-center justify-center gap-4">
                <Link href="/product-detail/samsung-phone" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"> <FontAwesomeIcon icon={faEye} /> View Product</Link>
                <button className="bg-red-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"> <FontAwesomeIcon icon={faCartPlus} /> Add to Cart</button>
              </div>
            </div>
            <div className="rounded-lg shadow-md text-center">
              <Image src="/iphone.png" alt="iPhone" width={200} height={200} className="mx-auto" />
              <h2 className="text-2xl font-bold pt-2 text-blue-500">iPhone</h2>
              <p className="text-lg py-2">Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.</p>
              <div className="flex items-center justify-center gap-4">
                <Link href="/product-detail/apple-phone" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"> <FontAwesomeIcon icon={faEye} /> View Product</Link>
                <button className="bg-red-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"> <FontAwesomeIcon icon={faCartPlus} /> Add to Cart</button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <hr />
      <section>
        <div className="container mx-auto text-center py-10">
          <h1 className="text-4xl font-bold text-blue-500">Testimonials</h1>
          <p className="text-lg py-4">What our customers say about us.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

            <div className="rounded-lg shadow-md flex flex-col items-center justify-center">
              <Image src="/sahrukhkhan.jpg" alt="Testimonial 1" width={100} height={100} className=" rounded-full" />
              <h2 className="text-2xl font-bold text-center pt-2 text-blue-500">Sharukh Khan</h2>
              <p className="text-lg py-2">Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.</p>
            </div>
            <div className="rounded-lg shadow-md flex flex-col items-center justify-center">
              <Image src="/sunilgrover.webp" alt="Testimonial 2" width={100} height={100} className=" rounded-full" />
              <h2 className="text-2xl font-bold text-center pt-2 text-blue-500">Sunil Grover</h2>
              <p className="text-lg py-2">Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.</p>
            </div>
            <div className="rounded-lg shadow-md flex flex-col items-center justify-center">
              <Image src="/akshay.webp" alt="Testimonial 2" width={150} height={150} className=" rounded-full" />

              <h2 className="text-2xl font-bold text-center pt-2 text-blue-500">Akshay Kumar</h2>
              <p className="text-lg py-2">Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}