import { Routes, Route, Navigate } from 'react-router-dom'
import HomePage from '../pages/HomePage'
import ProductDetail from '../pages/ProductDetail'
import HelpAndContact from '../pages/Help&Contact'
import CartPage from '../pages/CartPage'
import ProductPage from '../pages/ProductPage'
import LaptopPage from '../pages/LaptopPage'
import ClothesPage from '../pages/ClothesPage'
import Electronics from '../pages/Electronics'
import NotFoundPage from '../pages/NotFoundPage'
import LoginForm from '../pages/LoginForm'
import Regester from '../pages/Regester'
import BrandOutlet from '../pages/BrandOutlet'

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/product/:id" element={<ProductDetail />} />
      <Route path="/help" element={<HelpAndContact />} />
      <Route path="/cart" element={<CartPage />} />
      <Route path="/products" element={<ProductPage />} />
      <Route path="/laptops" element={<LaptopPage />} />
      <Route path="/clothes" element={<ClothesPage />} />
      <Route path="/electronics" element={<Electronics />} />
      <Route path="/login" element={<LoginForm />} />
      <Route path="/register" element={<Regester />} />
      <Route path="*" element={<NotFoundPage />} />
      <Route path="/brand-outlet" element={<BrandOutlet />} />
    </Routes>
  )
}

export default AppRoutes
