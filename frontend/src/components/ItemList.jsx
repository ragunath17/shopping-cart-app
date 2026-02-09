import { useEffect, useState } from 'react'
import api from '../api'


const ItemList = ({ onCheckout, onCart, onOrders, onLogout }) => {
    const [items, setItems] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        fetchItems()
    }, [])

    const fetchItems = async () => {
        try {
            const res = await api.get('/items')
            setItems(res.data)
        } catch {
            setError('Failed to load items')
        } finally {
            setLoading(false)
        }
    }

    const addToCart = async (itemId) => {
        try {
            await api.post('/carts', { itemId })
            alert('Item added to cart')
        } catch {
            alert('Failed to add item to cart')
        }
    }

    if (loading) return <p>Loading items...</p>
    if (error) return <p>{error}</p>

    return (
        <div style={{ padding: '20px' }}>

            <h2>Items</h2>

            {items.map(item => (
                <div key={item._id} style={{ marginBottom: '10px' }}>
                    <strong>{item.name}</strong> - ₹{item.price}
                    <button
                        style={{ marginLeft: '10px' }}
                        onClick={() => addToCart(item._id)}
                    >
                        Add to Cart
                    </button>
                </div>
            ))}
        </div>
    )
}

export default ItemList
