import { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link, BarChart3, QrCode, Globe } from "lucide-react";
import UrlShortener from "@/components/UrlShortener";
import UrlList from "@/components/UrlList";
import QRCodeModal from "@/components/QRCodeModal";
import AnalyticsModal from "@/components/AnalyticsModal";
import type { ShortenedUrl } from "@/types/url";

const Index = () => {
  const [urls, setUrls] = useState<ShortenedUrl[]>([]);
  const [selectedUrlForQR, setSelectedUrlForQR] = useState<ShortenedUrl | null>(null);
  const [selectedUrlForAnalytics, setSelectedUrlForAnalytics] = useState<ShortenedUrl | null>(null);

  // Load URLs from localStorage on component mount
  useEffect(() => {
    const savedUrls = localStorage.getItem('shortened-urls');
    if (savedUrls) {
      setUrls(JSON.parse(savedUrls));
    }
  }, []);

  // Save URLs to localStorage whenever urls change
  useEffect(() => {
    localStorage.setItem('shortened-urls', JSON.stringify(urls));
  }, [urls]);

  const handleUrlShortened = (newUrl: ShortenedUrl) => {
    setUrls(prev => [newUrl, ...prev]);
  };

  const totalClicks = urls.reduce((sum, url) => sum + url.clicks, 0);
  const totalUrls = urls.length;
  const averageClicks = totalUrls > 0 ? Math.round(totalClicks / totalUrls) : 0;

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative container mx-auto px-4 py-16">
          <div className="text-center space-y-6 mb-12">
            <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
              Shorten, Track,
              <br />
              <span className="text-white/80">Analyze</span>
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Create short links with powerful analytics, QR codes, and detailed insights into your audience
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 -mt-8 relative z-10">
        {/* URL Shortener Form */}
        <div className="mb-12">
          <UrlShortener onUrlShortened={handleUrlShortened} />
        </div>

        {/* Stats Overview */}
        {urls.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            <Card className="bg-card border-border shadow-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Links</p>
                    <p className="text-3xl font-bold text-foreground">{totalUrls}</p>
                  </div>
                  <Link className="w-10 h-10 text-primary" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-card border-border shadow-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Clicks</p>
                    <p className="text-3xl font-bold text-foreground">{totalClicks}</p>
                  </div>
                  <BarChart3 className="w-10 h-10 text-primary" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-card border-border shadow-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Avg. Clicks</p>
                    <p className="text-3xl font-bold text-foreground">{averageClicks}</p>
                  </div>
                  <Globe className="w-10 h-10 text-primary" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-card border-border shadow-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">QR Codes</p>
                    <p className="text-3xl font-bold text-foreground">{urls.filter(u => u.qrCode).length}</p>
                  </div>
                  <QrCode className="w-10 h-10 text-primary" />
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* URL List */}
        <div className="pb-12">
          <UrlList 
            urls={urls}
            onShowQR={setSelectedUrlForQR}
            onShowAnalytics={setSelectedUrlForAnalytics}
          />
        </div>
      </div>

      {/* Modals */}
      <QRCodeModal
        isOpen={!!selectedUrlForQR}
        onClose={() => setSelectedUrlForQR(null)}
        url={selectedUrlForQR}
      />
      
      <AnalyticsModal
        isOpen={!!selectedUrlForAnalytics}
        onClose={() => setSelectedUrlForAnalytics(null)}
        url={selectedUrlForAnalytics}
      />
    </div>
  );
};

export default Index;