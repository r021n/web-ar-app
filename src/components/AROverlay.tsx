interface AROverlayProps {
  modelName: string | null;
  isScanning: boolean;
  onReset: () => void;
}

const AROverlay = ({ modelName, isScanning, onReset }: AROverlayProps) => {
  if (modelName) {
    return (
      <div className="absolute bottom-0 left-0 right-0 z-30 p-6">
        <div className="bg-black/70 backdrop-blur-md rounded-2xl p-4 flex items-center justify-between">
          <div>
            <p className="text-green-400 text-sm font-semibold">
              Model Terdeteksi
            </p>
            <p className="text-white text-xl font-bold">{modelName}</p>
          </div>
          <button
            onClick={onReset}
            className="px-5 py-2 bg-red-600 hover:bg-red-700 rounded-full text-white font-semibold transition-colors"
          >
            Scan Ulang
          </button>
        </div>
      </div>
    );
  }

  if (isScanning) {
    return (
      <div className="absolute top-20 left-0 right-0 z-30 flex justify-center">
        <div className="bg-black/70 backdrop-blur-md rounded-full px-6 py-3">
          <p className="text-white text-sm font-semibold animate-pulse">
            Arahkan kamera ke QR Code...
          </p>
        </div>
      </div>
    );
  }

  return null;
};

export default AROverlay;
