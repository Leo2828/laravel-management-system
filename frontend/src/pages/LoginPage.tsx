import { useState } from 'react';
import { Link } from 'react-router-dom';
import { type LoginRequest } from '../types/LoginRequest';
import { useLogin } from '../hooks/useLogin'

function LoginPage() {
    const { login, isLoading, error } = useLogin();
    const [request, setRequest] = useState<LoginRequest>({email: "", password: ""});

    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        login(request);
    }

    return (
        <section>
            <div>
                <h1>Login</h1>

                <form onSubmit={handleSubmit}>

                    <label htmlFor="email">Email: </label>
                    <input type="email" id="email" value={request.email} onChange={(event) => setRequest({ ...request, email: event.target.value })} autoComplete="email" required />

                    <br />

                    <label htmlFor="password">Password: </label>
                    <input type="password" id="password" value={request.password} onChange={(event) => setRequest({ ...request, password: event.target.value})} autoComplete="current-password" required />

                    <br />

                    <button disabled={isLoading} type="submit">{isLoading ? "Signing in" : "Sign in"}</button>

                    <p><Link to="/register">Register</Link></p>

                    {error && (<p role="alert">{error}</p>)}

                </form>
            </div>
        </section>
    );
}

export default LoginPage;