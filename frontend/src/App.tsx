import "./App.css";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import AboutPage from "@/pages/AboutPage";
import ContactPage from "@/pages/ContactPage";
import DestinationDetailPage from "@/pages/DestinationDetailPage";
import DestinationsPage from "@/pages/DestinationsPage";
import HomePage from "@/pages/HomePage";
import NotFound from "@/pages/NotFound";
import PackageDetailPage from "@/pages/PackageDetailPage";
import PackagesPage from "@/pages/PackagesPage";
import TestimonialsPage from "@/pages/TestimonialsPage";
import AdminLogin from "@/pages/admin/login";
import AdminPackages from "@/pages/admin/Packages";

function App() {
  // Fetch ke backend
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/paket" element={<PackagesPage />} />
        <Route path="/paket/:slug" element={<PackageDetailPage />} />

        <Route path="/destinasi" element={<DestinationsPage />} />
        <Route path="/destinasi/:slug" element={<DestinationDetailPage />} />

        <Route path="/tentang" element={<AboutPage />} />
        <Route path="/testimoni" element={<TestimonialsPage />} />
        <Route path="/kontak" element={<ContactPage />} />

        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/packages" element={<AdminPackages />} />

        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;