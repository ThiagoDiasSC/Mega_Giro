import Login from './pages/Login'
import ForgotPassword from './pages/ForgotPassword'
import ResetPassword from './pages/ResetPassword'
import Home from './pages/home'
import BlAdega from './pages/BlAdega'
import ContBoni from './pages/ContBoni'


function App() {
  const path = window.location.pathname

  if (path === '/esqueci-senha') {
    return <ForgotPassword />
  }

  if (path === '/redefinir-senha') {
    return <ResetPassword />
  }

  if (path === '/home') {
    return <Home />
  }

  if (path === '/bl-adega') {
    return <BlAdega />
  }

  if (path === '/cont-boni') {
    return <ContBoni />
  }

  return <Login />
}

export default App
