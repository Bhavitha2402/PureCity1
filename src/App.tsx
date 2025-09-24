import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Index";
import Segregation from "./pages/Segregation";
import Reporting from "./pages/Reporting";
import Marketplace from "./pages/Marketplace";
import Tracking from "./pages/Tracking";
import  Heatmap from "./pages/Heatmap";
import Chatbot from "./pages/Chatbot";
import Profile from "./pages/Profile"; // 👈 import Profile
// import Login from "./pages/Login";

import Navigation from "./components/Navigation";

function App() {
  return (
    <Router>
      <div className="pb-16"> {/* padding for bottom nav */}
        <Routes>
           {/* <Route path="/" element={<Login />} /> */}
          <Route path="/" element={<Home />} />
          <Route path="/segregation" element={<Segregation />} />
          <Route path="/reporting" element={<Reporting />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/tracking" element={<Tracking />} />
          <Route path="/heatmap" element={<Heatmap />} />
          <Route path="/chatbot" element={<Chatbot />} />
          <Route path="/profile" element={<Profile />} /> {/* ✅ added */}
        </Routes>
      </div>
      <Navigation />
    </Router>
  );
}

export default App;
