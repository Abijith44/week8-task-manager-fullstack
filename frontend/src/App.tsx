import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';

// --- THE BOUNCER ---
// This checks if the user has a valid login token saved.
const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
    const token = localStorage.getItem('token');
    
    if (!token) {
        // If they don't have a token, kick them back to the login page
        return <Navigate to="/" replace />;
    }
    
    // If they do have a token, let them in!
    return children;
};

function App() {
    return (
        <BrowserRouter>
            <Routes>
                {/* Public Route - Anyone can see the login screen */}
                <Route path="/" element={<Login />} />

                {/* Protected Route - Only logged-in users can see the dashboard */}
                <Route 
                    path="/dashboard" 
                    element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    } 
                />
            </Routes>
        </BrowserRouter>
    );
}

export default App;