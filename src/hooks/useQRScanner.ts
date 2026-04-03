import { useEffect, useRef, useState, useCallback } from "react";
import { Html5Qrcode } from "html5-qrcode";

interface UseQRScannerOptions {
  onResult: (decodedText: string) => void;
  onError?: (error: string) => void;
}

const useQRScanner = ({ onResult, onError }: UseQRScannerOptions) => {
  const [isScanning, setIsScanning] = useState(false);
  const [hasPermission, setHasPermission] = useState(false);
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const isStartingRef = useRef(false);

  const startScanner = useCallback(async () => {
    if (isStartingRef.current || scannerRef.current?.isScanning) return;

    isStartingRef.current = true;

    try {
      const scanner = new Html5Qrcode("qr-reader");
      scannerRef.current = scanner;

      await scanner.start(
        { facingMode: "environment" },
        {
          fps: 10,
          qrbox: { width: 250, height: 250 },
        },
        (decodedText) => {
          onResult(decodedText);
        },
        () => {},
      );

      setIsScanning(true);
      setHasPermission(true);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : String(err);
      onError?.(errorMessage);
      setHasPermission(false);
    } finally {
      isStartingRef.current = false;
    }
  }, [onResult, onError]);

  const stopScanner = useCallback(async () => {
    if (scannerRef.current?.isScanning) {
      try {
        await scannerRef.current.stop();
        scannerRef.current.clear();
      } catch (err) {
        console.error("Error stopping scanner:", err);
      }
    }
    setIsScanning(false);
  }, []);

  useEffect(() => {
    return () => {
      if (scannerRef.current?.isScanning) {
        scannerRef.current.stop().catch(console.error);
      }
    };
  }, []);

  return { isScanning, hasPermission, startScanner, stopScanner };
};

export default useQRScanner;
