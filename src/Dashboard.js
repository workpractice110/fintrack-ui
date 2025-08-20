// This is the protected page that only logged-in users can see.
import { supabase } from './supabaseClient';
import { useNavigate } from 'react-router-dom';

function Dashboard({ session }) {
    const navigate = useNavigate();

    const handleLogout = async () => {
        await supabase.auth.signOut();
        navigate('/'); // Redirect to login page after logout 
    };

    return (
        <div style={{ width: '400px', margin: '50px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
            <h2>Welcome to Your Dashboard</h2>
            <p>You are logged in as: <strong>{session.user.email}</strong></p>
            {/* This is where the main application features like file upload will go */}
            <p style={{marginTop: '30px'}}>Your portfolio data will be displayed here.</p>

            <button onClick={handleLogout} style={{ width: '100%', padding: '10px', background: 'red', color: 'white', border: 'none', marginTop: '20px' }}>
                Logout
            </button>
        </div>
    );
}

export default Dashboard;