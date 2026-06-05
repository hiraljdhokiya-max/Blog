import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";

import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";

import Home from "./pages/Home";
import Blogs from "./pages/Blogs";
import About from "./pages/About";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import CreateBlog from "./pages/CreateBlog";
import Editblog from "./pages/Editblog";
import BlogsDetails from "./pages/BlogsDetails";

function AppContent() {
  const location = useLocation();

  // HIDE NAVBAR + FOOTER ON LOGIN/SIGNUP
  const hideLayout =
    location.pathname === "/" || location.pathname === "/signup";

  return (
    <>
      {!hideLayout && <Navbar />}

      <Routes>
        <Route path="/" element={<Login />} />

        <Route path="/signup" element={<Signup />} />

        <Route path="/home" element={<Home />} />

        <Route path="/blogs" element={<Blogs />} />

        <Route path="/blogs/:id" element={<BlogsDetails />} />

        <Route path="/about" element={<About />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/create" element={<CreateBlog />} />

        <Route path="/edit/:id" element={<Editblog />} />
      </Routes>

      {!hideLayout && <Footer />}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
