import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart } from '../redux/cartSlice';

function Checkout() {
    const cartItems = useSelector((state) => state.cart.cart);
    const dispatch = useDispatch();

    const handleRemove = (id) => {
        dispatch(removeFromCart(id));
    };

    return (
        <div className="container my-4">
            <h2 className="mb-4">Your Cart</h2>
            {cartItems.length === 0 ? (
                <div className="alert alert-info">Your cart is empty</div>
            ) : (
                <div className="row">
                    {cartItems.map((item, index) => (
                        <div key={index} className="col-12 mb-3">
                            <div className="card">
                                <div className="card-body d-flex align-items-center">
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="me-3"
                                        style={{ width: '100px', height: '100px', objectFit: 'cover' }}
                                    />
                                    <h5 className="flex-grow-1 mb-0">{item.title}</h5>
                                    <button
                                        className="btn btn-danger"
                                        onClick={() => handleRemove(item.id)}
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Checkout;
