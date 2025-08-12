import Body from "./components/Body.jsx";
import PostAd from "./components/PostAd.jsx";
import ProductDetail from "./components/ProductDetail.jsx";
import { AuthProvider } from "./contexts/AuthContext";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MyAds from "./components/MyAds.jsx";
import EditAd from "./components/EditAd.jsx";

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/" element={<Body />} />
            <Route path="/post-ad" element={<PostAd />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/my-ads" element={<MyAds />} />
            <Route path="/edit-ad/:id" element={<EditAd />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
