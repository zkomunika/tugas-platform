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
        <div style={{padding: "20px"}}>
            <h1>Product Detail (SSR)</h1>
            <h2>{product.title}</h2>
            <p>{product.description}</p>
            <p><strong>Price:</strong> ${product.price}</p>
        </div>
    );
}