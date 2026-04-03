import { useSearchParams, Link } from "react-router-dom";
import { models } from "../data/models";
import ModelViewer from "../components/ModelViewer";

const ModelPreview = () => {
  const [searchParams] = useSearchParams();
  const modelId = searchParams.get("model");

  const model = models.find((m) => m.id === modelId);

  if (!model) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white gap-4">
        <h1 className="text-2xl font-bold">Model tidak ditemukan</h1>
        <Link
          to="/qr-gallery"
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-full transition-colors"
        >
          Kembali ke Gallery
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col">
      <div className="p-6 text-center">
        <h1 className="text-3xl font-bold mb-2">{model.name}</h1>
        <p className="text-gray-400">{model.description}</p>
      </div>

      <div className="flex-1 min-h-[60vh]">
        <ModelViewer modelPath={model.modelPath} />
      </div>

      <div className="p-6 flex justify-center gap-4">
        <Link
          to="/qr-gallery"
          className="px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-full transition-colors"
        >
          Kembali ke Gallery
        </Link>
        <Link
          to={`/ar-viewer?model=${model.id}`}
          className="px-6 py-3 bg-green-600 hover:bg-green-700 rounded-full transition-colors"
        >
          Lihat di AR
        </Link>
      </div>
    </div>
  );
};

export default ModelPreview;
