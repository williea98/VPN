import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Loader2, ExternalLink } from "lucide-react";

//todo: remove mock functionality
const mockIPData = {
  ip: "8.8.8.8",
  city: "Mountain View",
  region: "California",
  country: "United States",
  org: "Google LLC",
  isp: "Google Public DNS",
  lat: 37.386,
  lon: -122.084,
};

export function IPLookup() {
  const [ip, setIp] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<typeof mockIPData | null>(null);

  const handleLookup = async () => {
    if (!ip.trim()) return;
    
    setLoading(true);
    setTimeout(() => {
      setResult({ ...mockIPData, ip });
      setLoading(false);
    }, 1000);
  };

  return (
    <Card data-testid="card-ip-lookup">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">IP Address Lookup</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <Input
            value={ip}
            onChange={(e) => setIp(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleLookup()}
            placeholder="Enter IP address (e.g., 8.8.8.8)"
            className="font-mono"
            data-testid="input-ip-address"
          />
          <Button onClick={handleLookup} disabled={loading} data-testid="button-lookup">
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Search className="h-4 w-4" />
            )}
          </Button>
        </div>

        {result && (
          <div className="space-y-4">
            <div className="rounded-md border p-4 space-y-3">
              <h4 className="font-medium">Geographical Location</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">City</p>
                  <p className="font-medium" data-testid="text-city">{result.city}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Region</p>
                  <p className="font-medium" data-testid="text-region">{result.region}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Country</p>
                  <p className="font-medium" data-testid="text-country">{result.country}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Coordinates</p>
                  <p className="font-mono text-sm" data-testid="text-coordinates">
                    {result.lat}, {result.lon}
                  </p>
                </div>
              </div>
              <div className="pt-2">
                <div className="rounded-md bg-muted/50 h-[200px] flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-chart-2/10" />
                  <div className="relative text-center">
                    <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-2">
                      <div className="h-6 w-6 rounded-full bg-primary" />
                    </div>
                    <p className="text-sm text-muted-foreground">Map View</p>
                  </div>
                </div>
                <div className="flex gap-2 mt-2">
                  <Button variant="outline" size="sm" className="flex-1" data-testid="button-google-maps">
                    <ExternalLink className="h-3 w-3 mr-1" />
                    Google Maps
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1" data-testid="button-osm">
                    <ExternalLink className="h-3 w-3 mr-1" />
                    OpenStreetMap
                  </Button>
                </div>
              </div>
            </div>

            <div className="rounded-md border p-4 space-y-3">
              <h4 className="font-medium">Technical Details</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">IP Address</p>
                  <p className="font-mono" data-testid="text-ip">{result.ip}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Organization</p>
                  <p className="font-medium" data-testid="text-org">{result.org}</p>
                </div>
              </div>
            </div>

            <div className="rounded-md border p-4 space-y-3">
              <h4 className="font-medium">ISP Information</h4>
              <div className="text-sm">
                <p className="text-muted-foreground">Provider</p>
                <p className="font-medium" data-testid="text-isp">{result.isp}</p>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
