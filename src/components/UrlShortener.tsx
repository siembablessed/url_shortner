import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { toast } from "@/hooks/use-toast";
import { Copy, Link, Zap } from "lucide-react";
import type { ShortenedUrl } from "@/types/url";
import QRCode from "qrcode";
interface UrlShortenerProps {
  onUrlShortened: (url: ShortenedUrl) => void;
}
export default function UrlShortener({
  onUrlShortened
}: UrlShortenerProps) {
  const [url, setUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const generateShortCode = () => {
    return Math.random().toString(36).substring(2, 8);
  };
  const isValidUrl = (string: string) => {
    try {
      new URL(string);
      return true;
    } catch (_) {
      return false;
    }
  };
  const handleShorten = async () => {
    if (!url.trim()) {
      toast({
        title: "Error",
        description: "Please enter a URL to shorten.",
        variant: "destructive"
      });
      return;
    }
    if (!isValidUrl(url)) {
      toast({
        title: "Invalid URL",
        description: "Please enter a valid URL (include http:// or https://).",
        variant: "destructive"
      });
      return;
    }
    setIsLoading(true);
    try {
      const shortCode = generateShortCode();
      const shortUrl = `https://short.ly/${shortCode}`;
      const qrCodeDataUrl = await QRCode.toDataURL(shortUrl);
      const newUrl: ShortenedUrl = {
        id: Math.random().toString(36).substring(2, 15),
        originalUrl: url,
        shortCode,
        shortUrl,
        createdAt: new Date().toISOString(),
        clicks: 0,
        qrCode: qrCodeDataUrl,
        analytics: {
          clicksByDate: {},
          referrers: {},
          locations: {},
          devices: {}
        }
      };
      onUrlShortened(newUrl);
      setUrl("");
      toast({
        title: "Success!",
        description: "Your URL has been shortened successfully.",
        variant: "default"
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to shorten URL. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };
  return <Card className="bg-card shadow-card border-border">
      <CardHeader className="text-center space-y-4">
        
        <CardTitle className="text-2xl font-bold bg-gradient-hero bg-clip-text text-transparent">
          Shorten Your Links
        </CardTitle>
        <p className="text-muted-foreground">
          Create short, trackable links with detailed analytics and QR codes
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <Input type="url" placeholder="Enter your long URL here..." value={url} onChange={e => setUrl(e.target.value)} onKeyPress={e => e.key === "Enter" && handleShorten()} className="flex-1 bg-input border-border focus:ring-primary" />
          <Button onClick={handleShorten} disabled={isLoading} variant="premium" className="px-8">
            {isLoading ? <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" /> : <>
                <Zap className="w-4 h-4 mr-2" />
                Shorten
              </>}
          </Button>
        </div>
      </CardContent>
    </Card>;
}