import Link from 'next/link'
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faCartPlus } from "@fortawesome/free-solid-svg-icons";

export default function Shop() {
    return (
        <>
            <section className="container mx-auto text-center py-10">
                <h1 className="text-4xl font-bold text-blue-500 py-5">Products We Offer</h1>
                <p className="text-lg py-4">We offer a wide range of products to meet your needs. Please contact us if you have any questions or feedback.</p>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="rounded-lg shadow-md">
                        <Image src="/oppo1.png" alt="Product 1" width={200} height={200} className="mx-auto" />
                        <h2 className="text-2xl font-bold pt-2 text-blue-500">Product 1</h2>
                        <p className="text-lg py-2">Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.</p>
                        <div className="flex items-center justify-center gap-4">
                            <Link href='/shop/product-1' className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"> <FontAwesomeIcon icon={faEye} /> View Product</Link>
                            {/* <button className="bg-red-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"> <FontAwesomeIcon icon={faCartPlus} /> Add to Cart</button> */}
                            <Link href="/cart"
  className="bg-red-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
>
  <FontAwesomeIcon icon={faCartPlus} /> Add to Cart</Link>
                        </div>
                    </div>
                    <div className="rounded-lg shadow-md">
                        <Image src="/vivo.png" alt="Product 2" width={200} height={200} className="mx-auto" />
                        <h2 className="text-2xl font-bold pt-2 text-blue-500">Product 2</h2>
                        <p className="text-lg py-2">Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.</p>
                        <div className="flex items-center justify-center gap-4">
                            <Link href='/shop/product-1' className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"> <FontAwesomeIcon icon={faEye} /> View Product</Link>
                            <button className="bg-red-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"> <FontAwesomeIcon icon={faCartPlus} /> Add to Cart</button>
                        </div>
                    </div>
                    <div className="rounded-lg shadow-md">
                        <Image src="/oppo1.png" alt="Product 1" width={200} height={200} className="mx-auto" />
                        <h2 className="text-2xl font-bold pt-2 text-blue-500">Product 1</h2>
                        <p className="text-lg py-2">Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.</p>
                        <div className="flex items-center justify-center gap-4">
                            <Link href='/shop/product-1' className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"> <FontAwesomeIcon icon={faEye} /> View Product</Link>
                            <button className="bg-red-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"> <FontAwesomeIcon icon={faCartPlus} /> Add to Cart</button>
                        </div>
                    </div>
                    <div className="rounded-lg shadow-md">
                        <Image src="/vivo.png" alt="Product 2" width={200} height={200} className="mx-auto" />
                        <h2 className="text-2xl font-bold pt-2 text-blue-500">Product 2</h2>
                        <p className="text-lg py-2">Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.</p>
                        <div className="flex items-center justify-center gap-4">
                            <Link href='/shop/product-1' className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"> <FontAwesomeIcon icon={faEye} /> View Product</Link>
                            <button className="bg-red-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"> <FontAwesomeIcon icon={faCartPlus} /> Add to Cart</button>
                        </div>
                    </div>
                    <div className="rounded-lg shadow-md">
                        <Image src="/oppo1.png" alt="Product 1" width={200} height={200} className="mx-auto" />
                        <h2 className="text-2xl font-bold pt-2 text-blue-500">Product 1</h2>
                        <p className="text-lg py-2">Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.</p>
                        <div className="flex items-center justify-center gap-4">
                            <Link href='/shop/product-1' className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"> <FontAwesomeIcon icon={faEye} /> View Product</Link>
                            <button className="bg-red-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"> <FontAwesomeIcon icon={faCartPlus} /> Add to Cart</button>
                        </div>
                    </div>
                    <div className="rounded-lg shadow-md">
                        <Image src="/vivo.png" alt="Product 2" width={200} height={200} className="mx-auto" />
                        <h2 className="text-2xl font-bold pt-2 text-blue-500">Product 2</h2>
                        <p className="text-lg py-2">Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.</p>
                        <div className="flex items-center justify-center gap-4">
                            <Link href='/shop/product-1' className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"> <FontAwesomeIcon icon={faEye} /> View Product</Link>
                            <button className="bg-red-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"> <FontAwesomeIcon icon={faCartPlus} /> Add to Cart</button>
                        </div>
                    </div>
                    <div className="rounded-lg shadow-md">
                        <Image src="/oppo1.png" alt="Product 1" width={200} height={200} className="mx-auto" />
                        <h2 className="text-2xl font-bold pt-2 text-blue-500">Product 1</h2>
                        <p className="text-lg py-2">Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.</p>
                        <div className="flex items-center justify-center gap-4">
                            <Link href='/shop/product-1' className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"> <FontAwesomeIcon icon={faEye} /> View Product</Link>
                            <button className="bg-red-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"> <FontAwesomeIcon icon={faCartPlus} /> Add to Cart</button>
                        </div>
                    </div>
                    <div className="rounded-lg shadow-md">
                        <Image src="/vivo.png" alt="Product 2" width={200} height={200} className="mx-auto" />
                        <h2 className="text-2xl font-bold pt-2 text-blue-500">Product 2</h2>
                        <p className="text-lg py-2">Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.</p>
                        <div className="flex items-center justify-center gap-4">
                            <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"> <FontAwesomeIcon icon={faEye} /> View Product</button>
                            <button className="bg-red-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"> <FontAwesomeIcon icon={faCartPlus} /> Add to Cart</button>
                        </div>
                    </div>
                    <div className="rounded-lg shadow-md">
                        <Image src="/oppo1.png" alt="Product 1" width={200} height={200} className="mx-auto" />
                        <h2 className="text-2xl font-bold pt-2 text-blue-500">Product 1</h2>
                        <p className="text-lg py-2">Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.</p>
                        <div className="flex items-center justify-center gap-4">
                            <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"> <FontAwesomeIcon icon={faEye} /> View Product</button>
                            <button className="bg-red-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"> <FontAwesomeIcon icon={faCartPlus} /> Add to Cart</button>
                        </div>
                    </div>
                    <div className="rounded-lg shadow-md">
                        <Image src="/vivo.png" alt="Product 2" width={200} height={200} className="mx-auto" />
                        <h2 className="text-2xl font-bold pt-2 text-blue-500">Product 2</h2>
                        <p className="text-lg py-2">Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.</p>
                        <div className="flex items-center justify-center gap-4">
                            <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"> <FontAwesomeIcon icon={faEye} /> View Product</button>
                            <button className="bg-red-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"> <FontAwesomeIcon icon={faCartPlus} /> Add to Cart</button>
                        </div>
                    </div>
                    <div className="rounded-lg shadow-md">
                        <Image src="/iphone.png" alt="Product 1" width={200} height={200} className="mx-auto" />
                        <h2 className="text-2xl font-bold pt-2 text-blue-500">Product 1</h2>
                        <p className="text-lg py-2">Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.</p>
                        <div className="flex items-center justify-center gap-4">
                            <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"> <FontAwesomeIcon icon={faEye} /> View Product</button>
                            <button className="bg-red-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"> <FontAwesomeIcon icon={faCartPlus} /> Add to Cart</button>
                        </div>
                    </div>
                    <div className="rounded-lg shadow-md">
                        <Image src="/samsung.png" alt="Product 2" width={200} height={200} className="mx-auto" />
                        <h2 className="text-2xl font-bold pt-2 text-blue-500">Product 2</h2>
                        <p className="text-lg py-2">Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.</p>
                        <div className="flex items-center justify-center gap-4">
                            <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"> <FontAwesomeIcon icon={faEye} /> View Product</button>
                            <button className="bg-red-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"> <FontAwesomeIcon icon={faCartPlus} /> Add to Cart</button>
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                </div>
            </section>
        </>
    );
}
