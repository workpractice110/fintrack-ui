// This component provides the user registration form.
import { useState } from 'react';
import { supabase } from './supabaseClient';
import { Link } from 'react-router-dom';

function SignUp() {
    const [loading, setLoading] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSignUp = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            const { error } = await supabase.auth.signUp({ email, password });
            if (error) throw error;
            alert('Check your email for the login link!');
        } catch (error) {
            alert(error.error_description || error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ width: '300px', margin: '50px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
            <h2>Create a FinTrack Account</h2>
            <p>Start tracking your portfolio today</p>
            <form onSubmit={handleSignUp}>
                <label htmlFor="email">Email</label><br />
                <input
                    id="email"
                    type="email"
                    placeholder="Your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{ width: '100%', padding: '8px', margin: '10px 0' }}
                /><br />
                <label htmlFor="password">Password</label><br />
                <input
                    id="password"
                    type="password"
                    placeholder="Your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={{ width: '100%', padding: '8px', margin: '10px 0' }}
                /><br />
                <button type="submit" disabled={loading} style={{ width: '100%', padding: '10px', background: 'green', color: 'white', border: 'none' }}>
                    {loading ? 'Signing Up...' : 'Sign Up'}
                </button>
            </form>
            <p style={{ textAlign: 'center', marginTop: '20px' }}>
                Already have an account? <Link to="/">Login</Link>
            </p>
        </div>
    );
}

export default SignUp;