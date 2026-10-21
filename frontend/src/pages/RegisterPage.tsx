import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useRegister } from '../hooks/useRegister';
import { type RegisterRequest } from '../types/RegisterRequest';

function RegisterPage() {
    const { register, isLoading, error } = useRegister();
    const [request, setRequest] = useState<RegisterRequest>({email: "", username: "", password: ""});

    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        register(request);
    }

    return (
        <section>
            <div>
                <h1>Register</h1>

                <form onSubmit={handleSubmit}>

                    <label htmlFor="email">Email: </label>
                    <input type="email" id="email" value={request.email} onChange={(event) => setRequest({...request, email: event.target.value})} required autoComplete="email" />

                    <br />

                    <label htmlFor="username">Username: </label>
                    <input type="text" id="username" value={request.username} onChange={(event) => setRequest({...request, username: event.target.value})} required autoComplete="username" />

                    <br />  

                    <label htmlFor="password">Password: </label>
                    <input type="password" id="password" value={request.password} onChange={(event) => setRequest({...request, password: event.target.value})} required autoComplete="new-password" />

                    <br />

                    <button disabled={isLoading} type="submit">{isLoading ? "Signing up" : "Sign up"}</button>

                    <p><Link to="/">Login</Link></p>
                    {error && <p role="alert">{error}</p>}
                </form>
            </div>
        </section>
    );
}

export default RegisterPage;