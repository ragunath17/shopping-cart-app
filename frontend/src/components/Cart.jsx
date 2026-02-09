import { useEffect, useState } from 'react'
import api from '../api'

function Cart({ onCheckout }) {
    const [cart, setCart] = useState(null)
    const [error, setError] = useState('')

    useEffect(() => {
        fetchCart()
    }, [])

    const fetchCart = async () => {
        try {
            const res = await api.get('/carts')
            setCart(res.data)
        } catch (err) {
            setError('Failed to load cart')
        }
    }

    if (error) return <p>{error}</p>
    if (!cart) return <p>Loading cart...</p>

    return (
        <div>
            <h2>Your Cart</h2>

            {cart.items.length === 0 && <p>Cart is empty</p>}

            {cart.items.map(item => (
                <div key={item._id}>
                    <p>{item.name} - ₹{item.price}</p>
                </div>
            ))}

            {cart.items.length > 0 && (
                <button onClick={onCheckout}>
                    Proceed to Checkout
                </button>
            )}
        </div>
    )
}

export default Cart
