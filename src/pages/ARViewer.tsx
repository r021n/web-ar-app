import { useState, useCallback, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { models } from "../data/models";
import useQRScanner from "../hooks/useQRScanner";
import ARScene from "../components/ARScene";
import AROverlay from "../components/AROverlay";

const ARViewer = () => {
  const [searchParams] = useSearchParams();
  const modelIdFromUrl = searchParams.get("model");

  const [detectedModelId, setDetectedModelId] = useState<string | null>(
    modelIdFromUrl,
  );
  const [error, setError] = useState<string | null>(null);
  const [scannerReady, setScannerReady] = useState(false);

  const extractModelId = useCallback((url: string): string | null => {
    try {
      const parsedUrl = new URL(url);
      return parsedUrl.searchParams.get("model");
    } catch {
      return null;
    }
  }, []);

  const handleResult = useCallback(
    (decodedText: string) => {
      const modelId = extractModelId(decodedText);
      if (modelId) {
        const exists = models.find((m) => m.id === modelId);
        if (exists) {
          setDetectedModelId(modelId);
          stopScanner();
        }
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  const handleError = useCallback((errorMessage: string) => {
    setError(errorMessage);
  }, []);

  const { isScanning, startScanner, stopScanner } = useQRScanner({
    onResult: handleResult,
    onError: handleError,
  });

  useEffect(() => {
    if (!modelIdFromUrl) {
      setScannerReady(true);
    }
  }, [modelIdFromUrl]);

  useEffect(() => {
    if (scannerReady && !detectedModelId) {
      const timer = setTimeout(() => {
        startScanner();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [scannerReady, detectedModelId, startScanner]);

  const handleReset = async () => {
    await stopScanner();
    setDetectedModelId(null);
    setError(null);
    setScannerReady(true);
  };

  const detectedModel = detectedModelId
    ? models.find((m) => m.id === detectedModelId)
    : null;

  if (error && !detectedModel) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white gap-6 p-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-3 text-red-400">
            Kamera Tidak Tersedia
          </h1>
          <p className="text-gray-400 max-w-md">
            Pastikan kamu mengizinkan akses kamera dan membuka halaman ini
            melalui HTTPS, localhost, atau tunnel HTTPS seperti ngrok.
          </p>
        </div>
        <div className="flex gap-4">
          <button
            onClick={handleReset}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-full transition-colors"
          >
            Coba Lagi
          </button>
          <Link
            to="/"
            className="px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-full transition-colors"
          >
            Kembali
          </Link>
        </div>
      </div>
    );
  }

  if (detectedModel) {
    return (
      <div className="fixed inset-0 bg-gray-900">
        <div className="absolute inset-0 z-10">
          <video
            ref={(video) => {
              if (video) {
                navigator.mediaDevices
                  .getUserMedia({ video: { facingMode: "environment" } })
                  .then((stream) => {
                    video.srcObject = stream;
                  })
                  .catch(console.error);
              }
            }}
            autoPlay
            playsInline
            muted
            className="w-full h-full object-cover"
          />
        </div>

        <ARScene modelPath={detectedModel.modelPath} />

        <AROverlay
          modelName={detectedModel.name}
          isScanning={false}
          onReset={handleReset}
        />
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black">
      <div id="qr-reader" className="w-full h-full" />

      <AROverlay
        modelName={null}
        isScanning={isScanning}
        onReset={handleReset}
      />

      {!isScanning && !error && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 z-30">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-white border-t-transparent" />
          <p className="text-white font-semibold">Memulai kamera...</p>
        </div>
      )}
    </div>
  );
};

export default ARViewer;
