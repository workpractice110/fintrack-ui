// This is the main component that orchestrates everything.
// It sets up routing and manages the user's session state.
import { useState, useEffect } from 'react';
import { supabase } from './supabaseClient';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './Login';
import SignUp from './SignUp';
import Dashboard from './Dashboard';

function App() {
    const [session, setSession] = useState(null);

    useEffect(() => {
        // Check for an active session when the app loads
        supabase.auth.getSession().then(({ data: { session } }) => {
            setSession(session);
        });

        // Listen for changes in authentication state (login/logout)
        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setSession(session);
        });

        // Cleanup the subscription when the component unmounts
        return () => subscription.unsubscribe();
    }, []);

    return (
        <Router>
            <Routes>
                {/* Public Routes */}
                <Route path="/" element={!session ? <Login /> : <Navigate to="/dashboard" />} />
                <Route path="/signup" element={!session ? <SignUp /> : <Navigate to="/dashboard" />} />

                {/* Protected Route */}
                <Route
                    path="/dashboard"
                    element={session ? <Dashboard session={session} /> : <Navigate to="/" />}
                />
            </Routes>
        </Router>
    );
}

export default App;