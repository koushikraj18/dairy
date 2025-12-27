import { Route, Routes } from "react-router-dom";
import { CartPage, WishListPage, HomePage, Login, PageNotFound, ProductList, Register, Special, AdminPage, NotAdmin, OrderPage, DashboardPage } from "../pages";
import { ProtectedRoute } from "./ProtectedRoute";
import { AdminRoute } from "./AdminRoute"

export const AllRoutes = () => {
  return (
    <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<Special />} />
        <Route path="/products" element={<ProductList />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/cart" element={<ProtectedRoute><CartPage /></ProtectedRoute>} />
        <Route path="/wishlist" element={<ProtectedRoute><WishListPage /></ProtectedRoute>} />
        <Route path="/order" element={<ProtectedRoute><OrderPage /></ProtectedRoute>} />  
        <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
        <Route path="/admin" element={<AdminRoute><AdminPage /></AdminRoute>} />
        <Route path="/notadmin" element={<NotAdmin />} />
        <Route path="*" element={<PageNotFound />} />
    </Routes>
  )
}
