import { QRCodeSVG } from "qrcode.react";
import { Link } from "react-router-dom";
import type { ModelData } from "../data/models";

interface QRCardProps {
  model: ModelData;
  baseUrl: string;
  onSelect: (model: ModelData) => void;
}

const QRCard = ({ model, baseUrl, onSelect }: QRCardProps) => {
  const arUrl = `${baseUrl}/ar-viewer?model=${model.id}`;

  return (
    <div
      onClick={() => onSelect(model)}
      className="bg-gray-800 rounded-2xl p-6 cursor-pointer hover:bg-gray-700 transition-all hover:scale-105 flex flex-col items-center gap-4"
    >
      <div className="bg-white p-4 rounded-xl">
        <QRCodeSVG
          value={arUrl}
          size={160}
          bgColor="#ffffff"
          fgColor="#000000"
          level="H"
        />
      </div>
      <div className="text-center">
        <h3 className="text-xl font-bold text-white">{model.name}</h3>
        <p className="text-gray-400 text-sm mt-1">{model.description}</p>
      </div>

      <Link
        to={`/model-preview?model=${model.id}`}
        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-full text-sm font-semibold transition-colors text-white"
      >
        Preview 3D
      </Link>
    </div>
  );
};

export default QRCard;
