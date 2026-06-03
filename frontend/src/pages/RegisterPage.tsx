import { useState } from 'react';
import { api } from '../services/api';
import { Link, useNavigate } from 'react-router-dom';

function RegisterPage() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        await api.post('/register', {email, username, password});

        navigate('/');
    }

    return (
        <section>
            <div>
            <h1>Register</h1>

            <form onSubmit={handleSubmit}>

                <label htmlFor="email">Email: </label>
                <input type="email" id="email" value={email} onChange={(event) => setEmail(event.target.value)} />

                <br />

                <label htmlFor="username">Username: </label>
                <input type="text" id="username" value={username} onChange={(event) => setUsername(event.target.value)} />

                <br />  

                <label htmlFor="password">Password: </label>
                <input type="password" id="password" value={password} onChange={(event) => setPassword(event.target.value)} />

                <br />

                <button type="submit">Submit</button>

                <p><Link to="/">Login</Link></p>

            </form>
            </div>
        </section>
    );
}

export default RegisterPage;