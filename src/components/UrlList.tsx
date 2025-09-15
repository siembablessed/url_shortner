import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Copy, ExternalLink, QrCode, BarChart } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import type { ShortenedUrl } from "@/types/url";

interface UrlListProps {
  urls: ShortenedUrl[];
  onShowQR: (url: ShortenedUrl) => void;
  onShowAnalytics: (url: ShortenedUrl) => void;
}

export default function UrlList({ urls, onShowQR, onShowAnalytics }: UrlListProps) {
  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast({
        title: "Copied!",
        description: "URL copied to clipboard.",
      });
    } catch (err) {
      toast({
        title: "Error",
        description: "Failed to copy URL.",
        variant: "destructive",
      });
    }
  };

  if (urls.length === 0) {
    return (
      <Card className="bg-card border-border shadow-elevated">
        <CardContent className="text-center py-12">
          <div className="text-muted-foreground">
            <div className="w-16 h-16 mx-auto mb-6 bg-gradient-accent rounded-2xl flex items-center justify-center opacity-20">
              <QrCode className="w-8 h-8" />
            </div>
            <p className="text-lg font-medium mb-2 text-foreground">No shortened URLs yet</p>
            <p className="text-sm">Start by shortening your first URL above!</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-semibold bg-gradient-hero bg-clip-text text-transparent mb-6">Your Shortened URLs</h3>
      {urls.map((url) => (
        <Card key={url.id} className="bg-card border-border shadow-elevated hover:shadow-glow transition-bounce group">
          <CardContent className="p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <h4 className="font-medium text-foreground truncate group-hover:text-primary transition-colors">
                    {url.originalUrl}
                  </h4>
                  <Badge variant="secondary" className="flex items-center gap-1 bg-gradient-accent text-primary-foreground">
                    <BarChart className="w-3 h-3" />
                    {url.clicks} clicks
                  </Badge>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span className="font-mono bg-muted px-3 py-1.5 rounded-lg text-primary font-semibold">
                    {url.shortUrl}
                  </span>
                  <span>•</span>
                  <span>{new Date(url.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => copyToClipboard(url.shortUrl)}
                  className="hover:bg-accent hover:border-primary/50 hover:scale-105 transition-bounce"
                >
                  <Copy className="w-4 h-4" />
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => onShowQR(url)}
                  className="hover:bg-accent hover:border-primary/50 hover:scale-105 transition-bounce"
                >
                  <QrCode className="w-4 h-4" />
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => onShowAnalytics(url)}
                  className="hover:bg-accent hover:border-primary/50 hover:scale-105 transition-bounce"
                >
                  <BarChart className="w-4 h-4" />
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => window.open(url.originalUrl, '_blank')}
                  className="hover:bg-accent hover:border-primary/50 hover:scale-105 transition-bounce"
                >
                  <ExternalLink className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}