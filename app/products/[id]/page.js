import Image from "next/image";
import AddToCartButton from "@/app/components/AddToCartButton";

async function getProduct(id) {
    const res = await fetch(`https://dummyjson.com/products/${id}`,{
        cache: 'no-store'
    });

    if (!res.ok) {
        throw new Error('Failed to fetch product');
    }

    return res.json();
}

export default async function ProductPage({ params }) {
    const {id} = await params;

    const product = await getProduct(id);

    return (
  <div className="min-h-screen bg-gray-50 py-10 px-6">
    <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg p-8">
      <div className="grid md:grid-cols-2 gap-8">
        
        <div>
          <Image
            src={product.thumbnail}
            alt={product.title}
            width={500}
            height={500}
            className="w-full rounded-xl"
            priority
          />
        </div>

        <div>
          <h1 className="text-3xl font-bold mb-4">
            {product.title}
          </h1>

          <p className="text-gray-600 mb-6">
            {product.description}
          </p>

          <p className="text-2xl font-bold text-blue-600 mb-4">
            ${product.price}
          </p>

          <button className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition">
            <AddToCartButton product={product} />
          </button>
        </div>

      </div>
    </div>
  </div>
);
}