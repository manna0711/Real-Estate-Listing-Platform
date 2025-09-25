
import { Routes, Route, useLocation, BrowserRouter } from 'react-router-dom';
import { useEffect } from 'react';
import { initAOS } from './utils/aos-init';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Sidebar from './components/Sidebar';

import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Properties from './pages/Properties';
import PropertySingle from './pages/PropertySingle';
import Services from './pages/Services';
import NotFound from './pages/NotFound';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import EmailVerificationPage from './pages/EmailVerificationPage';
import BuyerDashboard from './pages/BuyerDashboard';
import MyRequestsPage from './pages/MyRequestsPage';
import AgentDashboard from './pages/AgentDashboard';
import AddPropertyPage from './pages/AddPropertyPage';
import EditPropertyPage from './pages/EditPropertyPage';
import AgentRequestsPage from './pages/AgentRequestsPage';
import AgentPropertiesPage from './pages/AgentPropertiesPage';
import PrivateRoute from './routes/PrivateRoute';
import RoleRoute from './routes/RoleRoute';


const SIDEBAR_WIDTH = 160;
const NAVBAR_HEIGHT = 64;

function App() {
  useEffect(() => {
    initAOS();
  }, []);
  const location = useLocation();
  const protectedPrefixes = ['/agent/', '/buyer/'];
  const isProtected = protectedPrefixes.some(prefix => location.pathname.startsWith(prefix));
  // Only dashboard pages (isProtected) should have top padding for sidebar layout
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {!isProtected && <Navbar />}
      {isProtected && <Sidebar />}
      <div
        style={{
          flex: 1,
          marginLeft: isProtected ? SIDEBAR_WIDTH : 0,
          paddingTop: isProtected ? NAVBAR_HEIGHT : 0,
          background: '#f9f9f9',
          minHeight: `calc(100vh - ${NAVBAR_HEIGHT}px)`,
        }}
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/properties" element={<Properties />} />
          <Route path="/property/:id" element={<PropertySingle />} />
          <Route path="/services" element={<Services />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/verify-email" element={<EmailVerificationPage />} />
          {/* Protected dashboard routes */}
          <Route path="/buyer/dashboard"
            element={
              <PrivateRoute>
                <RoleRoute allowedRoles={["buyer"]}>
                  <BuyerDashboard />
                </RoleRoute>
              </PrivateRoute>
            }
          />
          <Route path="/buyer/requests"
            element={
              <PrivateRoute>
                <RoleRoute allowedRoles={["buyer"]}>
                  <MyRequestsPage />
                </RoleRoute>
              </PrivateRoute>
            }
          />
          <Route path="/agent/dashboard"
            element={
              <PrivateRoute>
                <RoleRoute allowedRoles={["agent"]}>
                  <AgentDashboard />
                </RoleRoute>
              </PrivateRoute>
            }
          />
          <Route path="/agent/properties"
            element={
              <PrivateRoute>
                <RoleRoute allowedRoles={["agent"]}>
                  <AgentPropertiesPage />
                </RoleRoute>
              </PrivateRoute>
            }
          />
          <Route path="/agent/add-property"
            element={
              <PrivateRoute>
                <RoleRoute allowedRoles={["agent"]}>
                  <AddPropertyPage />
                </RoleRoute>
              </PrivateRoute>
            }
          />
          <Route path="/agent/edit-property/:id"
            element={
              <PrivateRoute>
                <RoleRoute allowedRoles={["agent"]}>
                  <EditPropertyPage />
                </RoleRoute>
              </PrivateRoute>
            }
          />
          <Route path="/agent/requests"
            element={
              <PrivateRoute>
                <RoleRoute allowedRoles={["agent"]}>
                  <AgentRequestsPage />
                </RoleRoute>
              </PrivateRoute>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      {!isProtected && <Footer />}
    </div>
  );
}

export default App;
