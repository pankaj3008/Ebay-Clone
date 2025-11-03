
import './App.css'
import "./index.css"

import AppRoutes from './routes/AppRoutes'
import EBayNavbar from './components/common/NavBar'
import { AuthProvider } from './context/AuthContext'
import { ProductProvider } from './context/ProductContext'
// import SignupForm from './pages/Regester'

function App() {

  return (
    <AuthProvider>
      <ProductProvider>
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          {/* <EBayNavbar/> */}
    {/* <SignupForm/> */}

          <main className=" flex-grow-1">
            <div>

              <AppRoutes />

              </div>
          </main>


          {/* <EBayFooter /> */}
        </div>
      </ProductProvider>
    </AuthProvider>
  )
}

export default App
