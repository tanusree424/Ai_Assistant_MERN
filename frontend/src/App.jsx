import './App.css'
import { Routes, Route } from 'react-router-dom'
import Signup from './Page/Signup'
import SignIn from './Page/SignIn'
import { Toaster } from 'react-hot-toast'

import Home from './Page/Home'
import Customize from './Page/Customize.jsx'
import { useAuth } from './context/AuthContext.jsx'
import { Navigate } from 'react-router-dom'
import Customize2 from './Page/Customize2.jsx'
function App() {
  const { user, loading } = useAuth();

  if (loading) return null;

  return (
    <>
      <Toaster position="top-right" />

      <Routes>
        <Route
          path="/signup"
          element={!user ? <Signup /> : <Navigate to="/" />}
        />

        <Route
          path="/signin"
          element={!user ? <SignIn /> : <Navigate to="/" />}
        />

        <Route
          path="/"
          element={
            user?.AssistantImage && user?.AssistantName
              ? <Home />
              : <Navigate to="/customize" />
          }
        />

        <Route
          path="/customize"
          element={user ? <Customize /> : <Navigate to="/signin" />}
        />

        <Route
          path="/customize2"
          element={user ? <Customize2 /> : <Navigate to="/signin" />}
        />
      </Routes>
    </>
  );
}

export default App
