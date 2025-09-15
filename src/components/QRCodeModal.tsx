import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Download, Copy } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import type { ShortenedUrl } from "@/types/url";

interface QRCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
  url: ShortenedUrl | null;
}

export default function QRCodeModal({ isOpen, onClose, url }: QRCodeModalProps) {
  const downloadQR = () => {
    if (!url?.qrCode) return;
    
    const link = document.createElement('a');
    link.download = `qr-${url.shortCode}.png`;
    link.href = url.qrCode;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    toast({
      title: "Downloaded!",
      description: "QR code saved to your device.",
    });
  };

  const copyQR = async () => {
    if (!url?.qrCode) return;
    
    try {
      const response = await fetch(url.qrCode);
      const blob = await response.blob();
      const item = new ClipboardItem({ "image/png": blob });
      await navigator.clipboard.write([item]);
      
      toast({
        title: "Copied!",
        description: "QR code copied to clipboard.",
      });
    } catch (err) {
      toast({
        title: "Error",
        description: "Failed to copy QR code.",
        variant: "destructive",
      });
    }
  };

  if (!url) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-card border-border">
        <DialogHeader>
          <DialogTitle className="text-center">QR Code</DialogTitle>
        </DialogHeader>
        <div className="space-y-6">
          <div className="flex flex-col items-center space-y-4">
            <div className="bg-white p-4 rounded-lg">
              <img 
                src={url.qrCode} 
                alt="QR Code" 
                className="w-48 h-48"
              />
            </div>
            <div className="text-center">
              <p className="font-mono text-sm text-primary bg-muted px-3 py-1 rounded">
                {url.shortUrl}
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                Scan to visit: {url.originalUrl}
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button 
              onClick={downloadQR}
              variant="premium"
              className="flex-1"
            >
              <Download className="w-4 h-4 mr-2" />
              Download
            </Button>
            <Button 
              onClick={copyQR}
              variant="outline"
              className="flex-1 hover:bg-accent hover:border-primary/50"
            >
              <Copy className="w-4 h-4 mr-2" />
              Copy
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}