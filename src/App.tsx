import './App.css'
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Landing from './pages/landing';
import Login from './pages/login';
import Register from './pages/register';
import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'
import Verify from './pages/verify';
import ForgotPassword from './pages/forgot-password';
import ResetPassword from './pages/reset-password';
import Conversation from './pages/chat';
import { Toaster } from "@/components/ui/sonner"
import ProtectedRoute from './components/protected-route';
import SetUserStatus from './components/set-user-status';
function App() {
  const queryClient = new QueryClient()
  return (
    <BrowserRouter>
      <Toaster />
      <QueryClientProvider client={queryClient}>
        <SetUserStatus>
          <ProtectedRoute>
            <Routes>
              <Route path='/' element={<Landing />} />
              <Route path='/login' element={<Login />} />
              <Route path='/register' element={<Register />} />
              <Route path='/chat' element={<Conversation />} />
              <Route path='/verify' element={<Verify />} />
              <Route path='/forgot-password' element={<ForgotPassword />} />
              <Route path="/reset-password" element={<ResetPassword />} />
            </Routes>
          </ProtectedRoute>
        </SetUserStatus>
      </QueryClientProvider>
    </BrowserRouter>
  )
}

export default App