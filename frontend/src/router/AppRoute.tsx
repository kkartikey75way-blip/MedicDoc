import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import Upload from "../pages/Upload";
import DocumentDetails from "../pages/DocumentDetails";
import ProtectedRoute from "./protectedRoute";
import PublicRoute from "./PublicRoute";
import AppLayout from "../components/AppLayout";

const AppRouter = () => {
    return (
        <BrowserRouter>
            <Routes>

                {/* Public Routes */}
                <Route
                    path="/login"
                    element={
                        <PublicRoute>
                            <Login />
                        </PublicRoute>
                    }
                />

                <Route
                    path="/register"
                    element={
                        <PublicRoute>
                            <Register />
                        </PublicRoute>
                    }
                />

                {/* Protected Routes with Layout */}
                <Route
                    element={
                        <ProtectedRoute>
                            <AppLayout />
                        </ProtectedRoute>
                    }
                >
                    <Route path="/" element={<Upload />} />
                    <Route path="/documents" element={<Dashboard />} />
                    <Route path="/report/:id" element={<DocumentDetails />} />
                </Route>

            </Routes>
        </BrowserRouter>
    );
};

export default AppRouter;