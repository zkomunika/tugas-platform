import Link from 'next/link';

async function getproducts() {
    const res =await fetch('https://dummyjson.com/products', { 
        cache: 'force-cache' 
    });
    
    if (!res.ok) {
        throw new Error('Failed to fetch products');
    }

    return res.json();
}

export default async function ProductsPage() {
    const data = await getproducts();

    return (
        <div style={{padding: "20px"}}>
            <h1>Products List (SSG)</h1>

            {data.products.map(product => (
                <div key={product.id} style={{marginBottom: "10px"}}>
                    <Link href={`/products/${product.id}`}>
                        <h2>{product.title}</h2>
                    </Link>
                </div>
            ))}
        </div>
    );
}