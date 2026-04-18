import { useState } from 'react';
import './App.css';

function App() {
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');

  const sendEmail = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch('http://localhost:5000/send-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ to: email }),
    });

    const data = await response.json();

    if (response.ok) {
      setMsg("✅ Email sent successfully!");
      setEmail('');
    } else {
      setMsg("❌ " + data.message);
    }
  } catch (err) {
    console.error(err);
    setMsg("❌ Server error");
  }
};
  return (
    <div className="app">
      <h1>Email Sender 📧</h1>

      <form onSubmit={sendEmail}>
        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button type="submit">Send Email</button>
      </form>

      <p>{msg}</p>
    </div>
  );
}

export default App;