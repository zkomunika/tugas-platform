import Link from 'next/link';
import Image from 'next/image';

async function getProducts() {
  const res = await fetch('https://dummyjson.com/products', {
    cache: 'force-cache'
  });

  if (!res.ok) {
    throw new Error('Failed to fetch products');
  }

  const data = await res.json();
  return data.products;
}

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-center text-gray-900">
          Product List (SSG)
        </h1>

        <div className="grid md:grid-cols-3 gap-6">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden"
            >
              <Image
                src={product.thumbnail}
                alt={product.title}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300 ease-in-out"
                width={400}
                height={300}
              />

              <div className="p-5">
                <h2 className="text-lg font-bold text-gray-900 mb-2 ">
                  {product.title}
                </h2>

                <p className="text-gray-700 text-sm line-clamp-2">
                  {product.description}
                </p>

                <p className="mt-4 font-semibold text-blue-600 text-lg">
                  ${product.price}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}