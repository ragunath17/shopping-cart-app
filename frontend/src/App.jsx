import { useState } from 'react'
import Login from './components/Login'
import ItemList from './components/ItemList'
import Navbar from './components/Navbar'
import api from './api'

function App() {
  const [loggedIn, setLoggedIn] = useState(!!localStorage.getItem('token'))

  const handleLogout = async () => {
    try {
      await api.post('/users/logout')
    } catch { }
    localStorage.removeItem('token')
    setLoggedIn(false)
  }

  const showCart = async () => {
    try {
      const res = await api.get('/carts')

      if (!res.data || res.data.items.length === 0) {
        alert('Cart is empty')
        return
      }

      const itemsText = res.data.items
        .map(item => `${item.name} - ₹${item.price}`)
        .join('\n')

      alert(itemsText)
    } catch {
      alert('Failed to load cart')
    }
  }


  const showOrders = async () => {
    try {
      const res = await api.get('/orders')

      if (res.data.length === 0) {
        alert('No orders yet')
        return
      }

      const ordersText = res.data.map(order =>
        `Order: ${order._id}\nTotal: ₹${order.totalAmount}\n`
      ).join('\n')

      alert(ordersText)
    } catch {
      alert('Failed to load orders')
    }
  }


  const checkout = async () => {
    try {
      await api.post('/orders/checkout')
      alert('Order successful')
    } catch {
      alert('Order failed')
    }
  }

  // if (!loggedIn) {
  //   return <Login onLogin={() => setLoggedIn(true)} />
  // }

  return (
    <div className="min-h-screen bg-gray-100">
      {loggedIn && (
        <div className="bg-white shadow mb-6">
          <Navbar
            onLogout={handleLogout}
            onCart={showCart}
            onOrders={showOrders}
            onCheckout={checkout}
          />
        </div>
      )}

      <div className="max-w-5xl mx-auto p-6">
        {!loggedIn ? (
          <Login setLoggedIn={setLoggedIn} />
        ) : (
          <ItemList />
        )}
      </div>
    </div>
  )

}

export default App
