import { Navigate, Route, Routes } from "react-router"
import ChatPage from "./pages/ChatPage"
import LoginPage from "./pages/LoginPage"
import SignUpPage from "./pages/SignUpPage"
import { useAuthStore } from "./store/useAuthStore.js"
import "./store/useThemeStore.js"
import { useEffect, useCallback } from "react"
import PageLoader from './components/PageLoader'
import { Toaster } from 'react-hot-toast'

function App() {

  const { checkAuth, isCheckingAuth, authUser } = useAuthStore();

  const handleCheckAuth = useCallback(() => {
    checkAuth();
  }, [checkAuth]);

  useEffect(() => {

    handleCheckAuth();

  }, [handleCheckAuth]);


  if (isCheckingAuth) return <PageLoader />;

  return (

    <div className="min-h-dvh bg-ci-page text-ci-text">

      <Routes>
        <Route path="/" element={authUser ? <ChatPage /> : <Navigate to={"/login"} />} />
        <Route path="/login" element={authUser ? <Navigate to={"/"} /> : <LoginPage />} />
        <Route path="/signup" element={authUser ? <Navigate to={"/"} /> : <SignUpPage />} />
      </Routes>


      <Toaster
        toastOptions={{
          style: { background: "var(--c-popover)", color: "var(--c-text)" },
        }}
      />
    </div>

  )
}

export default App
