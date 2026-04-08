import { BrowserRouter as Router } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import AppRoutes from './routes/AppRoutes'
import MobileFrame from './components/MobileFrame'

function App() {
  return (
    <AuthProvider>
      <Router>
        <MobileFrame>
          <AppRoutes />
        </MobileFrame>
      </Router>
    </AuthProvider>
  )
}

export default App
