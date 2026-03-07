// import Image from "next/image";
// import Link from "next/link";

// const products = [
//   { id: 1, name: "Oppo Phone", image: "/oppo1.png", slug: "oppo" },
//   { id: 2, name: "Vivo Phone", image: "/vivo.png", slug: "vivo" },
//   { id: 3, name: "iPhone", image: "/iphone.png", slug: "iphone" },
//   { id: 4, name: "Samsung Phone", image: "/samsung.png", slug: "samsung" },
// ];

// export default function SearchPage({ params }) {
//   const { query } = params;

//   const filteredProducts = products.filter((product) =>
//     product.name.toLowerCase().includes(query.toLowerCase())
//   );

//   return (
//     <section className="container mx-auto text-center py-10">
//       <h1 className="text-4xl font-bold text-blue-500 py-5">
//         Search Results for "{query}"
//       </h1>

//       {filteredProducts.length === 0 ? (
//         <p className="text-red-500 text-lg">No products found.</p>
//       ) : (
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
//           {filteredProducts.map((product) => (
//             <div key={product.id} className="rounded-lg shadow-md p-4">
//               <Image src={product.image} alt={product.name} width={200} height={200} className="mx-auto" />
//               <h2 className="text-2xl font-bold pt-2 text-blue-500">{product.name}</h2>

//               <div className="flex justify-center gap-4 mt-2">
//                 <Link href={`/shop/${product.slug}`} className="bg-blue-500 text-white px-4 py-2 rounded">View</Link>
//                 <Link href="/cart" className="bg-red-500 text-white px-4 py-2 rounded">Add</Link>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </section>
//   );
// }
