function Navbar({ onCheckout, onCart, onOrders, onLogout }) {
    return (
        <div style={{ marginBottom: '20px' }}>
            <button onClick={onCheckout}>Checkout</button>
            <button onClick={onCart}>Cart</button>
            <button onClick={onOrders}>Order History</button>
            <button onClick={onLogout}>Logout</button>
        </div>
    )
}

export default Navbar

