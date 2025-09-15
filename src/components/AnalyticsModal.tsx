import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  BarChart3, 
  MousePointer, 
  Globe, 
  Smartphone,
  Calendar,
  TrendingUp 
} from "lucide-react";
import type { ShortenedUrl } from "@/types/url";

interface AnalyticsModalProps {
  isOpen: boolean;
  onClose: () => void;
  url: ShortenedUrl | null;
}

export default function AnalyticsModal({ isOpen, onClose, url }: AnalyticsModalProps) {
  if (!url) return null;

  // Generate some sample analytics data for demo
  const sampleReferrers = {
    'twitter.com': Math.floor(Math.random() * 50) + 10,
    'facebook.com': Math.floor(Math.random() * 40) + 5,
    'direct': Math.floor(Math.random() * 30) + 20,
    'google.com': Math.floor(Math.random() * 25) + 15,
  };

  const sampleLocations = {
    'United States': Math.floor(Math.random() * 40) + 20,
    'United Kingdom': Math.floor(Math.random() * 20) + 10,
    'Canada': Math.floor(Math.random() * 15) + 8,
    'Germany': Math.floor(Math.random() * 12) + 5,
  };

  const sampleDevices = {
    'Desktop': Math.floor(Math.random() * 50) + 30,
    'Mobile': Math.floor(Math.random() * 40) + 25,
    'Tablet': Math.floor(Math.random() * 10) + 5,
  };

  const StatCard = ({ 
    title, 
    value, 
    icon: Icon, 
    trend 
  }: { 
    title: string; 
    value: string | number; 
    icon: any; 
    trend?: string;
  }) => (
    <Card className="bg-card border-border">
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">{title}</p>
            <p className="text-2xl font-bold text-foreground">{value}</p>
            {trend && (
              <p className="text-xs text-success flex items-center mt-1">
                <TrendingUp className="w-3 h-3 mr-1" />
                {trend}
              </p>
            )}
          </div>
          <Icon className="w-8 h-8 text-primary" />
        </div>
      </CardContent>
    </Card>
  );

  const DataList = ({ 
    title, 
    data, 
    icon: Icon 
  }: { 
    title: string; 
    data: { [key: string]: number }; 
    icon: any;
  }) => (
    <Card className="bg-card border-border">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium flex items-center gap-2">
          <Icon className="w-4 h-4 text-primary" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {Object.entries(data)
          .sort(([,a], [,b]) => b - a)
          .slice(0, 5)
          .map(([key, value]) => (
            <div key={key} className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground truncate">{key}</span>
              <Badge variant="secondary" className="ml-2">
                {value}
              </Badge>
            </div>
          ))}
      </CardContent>
    </Card>
  );

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-4xl bg-card border-border max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-primary" />
            Analytics for {url.shortUrl}
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* URL Info */}
          <Card className="bg-muted/50 border-border">
            <CardContent className="p-4">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Original URL</p>
                <p className="font-mono text-sm bg-background px-3 py-2 rounded border break-all">
                  {url.originalUrl}
                </p>
                <p className="text-xs text-muted-foreground">
                  Created on {new Date(url.createdAt).toLocaleDateString()}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <StatCard
              title="Total Clicks"
              value={url.clicks}
              icon={MousePointer}
              trend="+12% this week"
            />
            <StatCard
              title="Unique Visitors"
              value={Math.floor(url.clicks * 0.8)}
              icon={Globe}
              trend="+8% this week"
            />
            <StatCard
              title="Top Referrer"
              value={Object.keys(sampleReferrers)[0] || 'None'}
              icon={BarChart3}
            />
            <StatCard
              title="Days Active"
              value={Math.ceil((Date.now() - new Date(url.createdAt).getTime()) / (1000 * 60 * 60 * 24)) || 1}
              icon={Calendar}
            />
          </div>

          {/* Detailed Analytics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <DataList
              title="Top Referrers"
              data={sampleReferrers}
              icon={Globe}
            />
            <DataList
              title="Top Locations"
              data={sampleLocations}
              icon={MousePointer}
            />
            <DataList
              title="Device Types"
              data={sampleDevices}
              icon={Smartphone}
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}