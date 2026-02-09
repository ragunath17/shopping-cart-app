import { useState } from "react";
import api from "../api";

function Login({ onLogin }) {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')

    const handleLogin = async () => {
        if (!username || !password) {
            alert('Please enter username and password')
            return
        }
        try {
            const res = await api.post('/users/login', { username, password })
            localStorage.setItem('token', res.data.token)
            onLogin()
        } catch (error) {
            if (error.response?.status === 403) {
                alert('You cannot login on another device')
            } else {
                alert('Invalid username/password')
            }
        }
    }

    return (
        <div style={{ padding: '40px' }}>
            <h2>Login</h2>
            <input placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} />
            <br />
            <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
            <br />
            <button onClick={handleLogin}>Login</button>
        </div>
    )
}

export default Login
