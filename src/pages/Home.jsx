import Product from '../components/Product';

const products = [
    {
        id: 1,
        title: 'Electronic Mouse',
        image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=400'
    },
    {
        id: 2,
        title: 'Wireless Keyboard',
        image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400'
    },
    {
        id: 3,
        title: 'Laptop Stand',
        image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400'
    },
    {
        id: 4,
        title: 'USB Cable',
        image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=400'
    },
    {
        id: 5,
        title: 'Headphones',
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400'
    },
    {
        id: 6,
        title: 'Webcam',
        image: 'https://images.unsplash.com/photo-1587145820266-a5951ee6f620?w=400'
    }
];

function Home() {
    return (
        <div className="container my-4">
            <h2 className="mb-4">Products</h2>
            <div className="row row-cols-1 row-cols-md-3 g-4">
                {products.map(product => (
                    <Product key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
}

export default Home;
