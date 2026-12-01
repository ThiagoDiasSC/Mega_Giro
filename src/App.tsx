
import Login from './pages/Login'
import ForgotPassword from './pages/ForgotPassword'
import ResetPassword from './pages/ResetPassword'
import Home from './pages/home'
import BlAdega from './pages/BlAdega'
import ContBoni from './pages/ContBoni'
import Ver from './pages/Ver'
import Ow from './pages/Ow'
import Combos from './pages/Combos'
import Rgb from './pages/RGB'
import Bonificacao from './pages/Bonificacao'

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

  if (path === '/ver') {
    return <Ver />
  }

  if (path === '/ow') {
    return <Ow />
  }

  if (path === '/rgb') {
    return <Rgb />
  }

  if (path === '/combos') {
    return <Combos />
  }

  if (path === '/bonificacao') {
    return <Bonificacao />
  }

  return <Login />
}

export default App
