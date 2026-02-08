// import { useState } from 'react'
// import api from '../api/api'

// export default function Login({ onLogin }) {
//   const [username, setUsername] = useState('')
//   const [password, setPassword] = useState('')

//   const handleLogin = async () => {
//     try {
//       const res = await api.post('/users/login', {
//         username,
//         password
//       })
//       localStorage.setItem('token', res.data.token)
//       onLogin()
//     } catch (err) {
//       if (err.response?.status === 403) {
//         alert('You cannot login on another device')
//       } else {
//         alert('Invalid username/password')
//       }
//     }
//   }

//   return (
//     <div style={{ padding: 40, maxWidth: 400, margin: 'auto' }}>
//       <h2>Login</h2>

//       <input
//         placeholder="Username"
//         onChange={e => setUsername(e.target.value)}
//         style={{ width: '100%', padding: 8, marginBottom: 10 }}
//       />

//       <input
//         type="password"
//         placeholder="Password"
//         onChange={e => setPassword(e.target.value)}
//         style={{ width: '100%', padding: 8, marginBottom: 20 }}
//       />

//       <button onClick={handleLogin} style={{ padding: 10, width: '100%' }}>
//         Login
//       </button>
//     </div>
//   )
// }
