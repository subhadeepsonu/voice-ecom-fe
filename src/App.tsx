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
function App() {
  const queryClient = new QueryClient()
  return (
    <BrowserRouter>
      <QueryClientProvider client={queryClient}>
        <Routes>
          <Route path='/' element={<Landing />} />
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Register />} />
          <Route path='/chat' element={<Conversation />} />
          <Route path='/verify' element={<Verify />} />
          <Route path='/forgot-password' element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
        </Routes>
      </QueryClientProvider>
    </BrowserRouter>
  )
}

export default App
