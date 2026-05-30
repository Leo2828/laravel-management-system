import { useState } from 'react';
import { api } from './services/api';
import './App.css';

function App() {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    await api.post('/login', {email, password});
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

        </form>
      </div>
    </section>
  );
}

export default App;