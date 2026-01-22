import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faCartPlus } from "@fortawesome/free-solid-svg-icons";

export default function Contact() {
    return (
        <>
            <section className="container mx-auto text-center py-10">
                <h1 className="text-4xl font-bold text-blue-500 py-5">Contact Us</h1>
                <p className="text-lg py-4">We are here to help you. Please contact us if you have any questions or feedback.</p>
            </section>
            <section className="container mx-auto py-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="rounded-lg shadow-md">
                        <h3 className="text-3xl font-bold text-blue-500 py-5 text-center">Contact Information</h3>
                        <p className="text-lg py-2"><b className='text-blue-500'>Email:</b> contact@nexcorealliance.com</p>
                        <p className="text-lg py-2"><b className='text-blue-500'>Phone:</b> +91 98923 98976</p>
                        <p className="text-lg py-2"><b className='text-blue-500'>Address:</b> White House, Office No. 1A 2, New, Buddha Colony, Kurla, Maharashtra 400070</p>
                        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.79797640453!2d72.88041869999999!3d19.072618!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c9d250f21f0d%3A0xdb46fbfa10678856!2sNexcore%20Alliance%20LLP!5e0!3m2!1sen!2sin!4v1768975023814!5m2!1sen!2sin" width={600} height={450} style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
                    </div>
                    <div className="rounded-lg shadow-md">
                        <h3 className="text-3xl font-bold text-blue-500 py-5 text-center">Contact Form</h3>
                        <form>
                            <input type="text" placeholder="Name" className="w-full p-2 m-2 rounded-md border border-gray-300" />
                            <input type="email" placeholder="Email" className="w-full p-2 m-2 rounded-md border border-gray-300" />
                            <input type="text" placeholder="Subject" className="w-full p-2 m-2 rounded-md border border-gray-300" />
                            <textarea placeholder="Message" rows={8} className="w-full p-2 m-2 rounded-md border border-gray-300" />
                            <div className="text-center">
                                <button type="submit" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">Submit</button>
                            </div>
                        </form>
                    </div>
                </div>
            </section>
        </>
    );
}
