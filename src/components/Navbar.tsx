import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();
  const isARMode =
    location.pathname === "/ar-viewer" && location.search.includes("model");

  if (isARMode) return null;

  return (
    <nav className="fixed top-0 w-full bg-gray-800 text-white p-4 z-50">
      <div className="max-w-4xl mx-auto flex justify-between items-center">
        <Link to="/" className="text-xl font-bold">
          WebAR
        </Link>
        <div className="flex gap-4">
          <Link
            to="/qr-gallery"
            className="hover:text-blue-400 transition-colors"
          >
            QR Gallery
          </Link>
          <Link
            to="/ar-viewer"
            className="hover:text-blue-400 transition-colors"
          >
            AR Viewer
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
