import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white p-6">
      <div className="text-center max-w-lg">
        <h1 className="text-5xl font-bold mb-4">Web AR App</h1>
        <p className="text-gray-400 mb-10">
          Tampilkan QR code di satu device, scan dengan device lain untuk
          melihat objek 3D secara AR
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/qr-gallery"
            className="px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-full font-semibold text-lg transition-colors"
          >
            Tampilkan QR Code
          </Link>
          <Link
            to="/ar-viewer"
            className="px-8 py-4 bg-green-600 hover:bg-green-700 rounded-full font-semibold text-lg transition-colors"
          >
            Buka AR Scanner
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
