import { useState } from 'react';
import { api } from '../services/api';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';

function LoginPage() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const response = await api.post('/login', {email, password});
        const username = response.data.user.username

        localStorage.setItem('token', response.data.token);

        navigate(`/users/${username}/boards`);
    }

    return (
        <section>
            <div>
            <h1>Login</h1>

            <form onSubmit={handleSubmit}>

                <label htmlFor="email">Email: </label>
                <input type="email" id="email" value={email} onChange={(event) => setEmail(event.target.value)} />

                <br />

                <label htmlFor="password">Password: </label>
                <input type="password" id="password" value={password} onChange={(event) => setPassword(event.target.value)} />

                <br />

                <button type="submit">Submit</button>

                <p><Link to="/register">Register</Link></p>

            </form>
            </div>
        </section>
    );
}

export default LoginPage;