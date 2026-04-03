import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import QRGallery from "./pages/QRGallery";
import ARViewer from "./pages/ARViewer";
import ModelPreview from "./pages/ModelPreview";

const AppContent = () => {
  const location = useLocation();
  const isARPage = location.pathname === "/ar-viewer";

  return (
    <>
      <Navbar />
      <div className={isARPage ? "" : "pt-16"}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/qr-gallery" element={<QRGallery />} />
          <Route path="/ar-viewer" element={<ARViewer />} />
          <Route path="/model-preview" element={<ModelPreview />} />
        </Routes>
      </div>
    </>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
};

export default App;
