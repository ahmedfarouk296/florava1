import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Flowers from './pages/Flowers';
import Contact from './pages/Contact';
import AdminDashboard from './pages/AdminDashboard';
import ProtectedRoute from './components/common/ProtectedRoute';

function App() {
  return (
    <Router>
      <div className="min-h-screen w-full bg-gray-100 flex flex-col items-center py-5 sm:py-10 px-2 sm:px-4 box-border">
        {/* Mobile-first container simulation on desktop */}
        <div className="w-full max-w-xl mx-auto bg-[#f9f9fa] relative flex flex-col flex-1 shadow-2xl rounded-[2.5rem] sm:rounded-[3rem] overflow-hidden border-4 sm:border-8 border-gray-100">
          <Navbar />
          <div className="h-16 w-full shrink-0" />
          <main className="flex-1 pt-4 pb-56">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/flowers" element={<Flowers />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/admin" element={
                <ProtectedRoute>
                  <AdminDashboard />
                </ProtectedRoute>
              } />
            </Routes>
          </main>


          <div className="h-20 w-full bg-[#f9f9fa] shrink-0" />
          <Footer />
        </div>
      </div>
    </Router>
  );
}

export default App;
