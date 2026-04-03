import { useState, useEffect } from "react";
import { models, type ModelData } from "../data/models";
import QRCard from "../components/QRCard";
import QRFullscreen from "../components/QRFullscreen";

const QRGallery = () => {
  const [selectedModel, setSelectedModel] = useState<ModelData | null>(null);
  const [baseUrl, setBaseUrl] = useState("");

  useEffect(() => {
    setBaseUrl(window.location.origin);
  }, []);

  const handleSelect = (model: ModelData) => {
    setSelectedModel(model);
  };

  const handleClose = () => {
    setSelectedModel(null);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-3">QR Gallery</h1>
          <p className="text-gray-400">
            Pilih salah satu QR code, tampilkan fullscreen, lalu scan dengan
            device lain
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {models.map((model) => (
            <QRCard
              key={model.id}
              model={model}
              baseUrl={baseUrl}
              onSelect={handleSelect}
            />
          ))}
        </div>
      </div>

      {selectedModel && (
        <QRFullscreen
          model={selectedModel}
          baseUrl={baseUrl}
          onClose={handleClose}
        />
      )}
    </div>
  );
};

export default QRGallery;
