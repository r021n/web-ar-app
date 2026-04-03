import { QRCodeSVG } from "qrcode.react";
import type { ModelData } from "../data/models";

interface QRFullscreenProps {
  model: ModelData;
  baseUrl: string;
  onClose: () => void;
}

const QRFullscreen = ({ model, baseUrl, onClose }: QRFullscreenProps) => {
  const arUrl = `${baseUrl}/ar-viewer?model=${model.id}`;

  return (
    <div
      className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center gap-8 p-6"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex flex-col items-center gap-6"
      >
        <h2 className="text-3xl font-bold text-white">{model.name}</h2>
        <p className="text-gray-400">{model.description}</p>

        <div className="bg-white p-8 rounded-2xl">
          <QRCodeSVG
            value={arUrl}
            size={280}
            bgColor="#ffffff"
            fgColor="#000000"
            level="H"
          />
        </div>

        <p className="text-gray-500 text-sm text-center max-w-xs">
          Scan QR code ini dengan device lain menggunakan halaman AR Viewer
        </p>

        <p className="text-gray-600 text-xs break-all text-center max-w-sm">
          {arUrl}
        </p>

        <button
          onClick={onClose}
          className="mt-4 px-8 py-3 bg-red-600 hover:bg-red-700 text-white rounded-full font-semibold transition-colors"
        >
          Tutup
        </button>
      </div>
    </div>
  );
};

export default QRFullscreen;
