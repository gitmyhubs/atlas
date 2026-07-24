import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Activity, Database, Server, HardDrive, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "System",
  description: "Platform system settings.",
};

const services = [
  { name: "API Server", status: "Operational", uptime: "99.99%", icon: Server, lastChecked: "2 min ago" },
  { name: "Database", status: "Operational", uptime: "99.98%", icon: Database, lastChecked: "2 min ago" },
  { name: "Cache (Redis)", status: "Operational", uptime: "99.99%", icon: HardDrive, lastChecked: "2 min ago" },
  { name: "Worker Queue", status: "Operational", uptime: "99.95%", icon: Activity, lastChecked: "2 min ago" },
];

const recentEvents = [
  { id: "1", event: "Automated backup completed", time: "3 hours ago", type: "success" },
  { id: "2", event: "SSL certificate renewed", time: "1 day ago", type: "success" },
  { id: "3", event: "Database migration applied", time: "2 days ago", type: "default" },
  { id: "4", event: "System restart after update", time: "3 days ago", type: "default" },
];

export default function AdminSystemPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="System"
        description="Platform system configuration and health monitoring."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <Card key={service.name}>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-success/10">
                    <Icon className="h-4 w-4 text-success" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-foreground">{service.name}</p>
                    <div className="flex items-center gap-2">
                      <Badge variant="default" className="h-5 px-1.5 py-0">
                        {service.status}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{service.uptime}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">System Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { label: "Version", value: "2.4.1" },
                { label: "Last Deploy", value: "2 hours ago" },
                { label: "Environment", value: "Production" },
                { label: "Region", value: "US East (Virginia)" },
                { label: "Node.js", value: "20.11.0" },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">{item.label}</span>
                  <span className="text-sm font-medium text-foreground">{item.value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Recent Events</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentEvents.map((event) => (
                <div key={event.id} className="flex items-center gap-3">
                  <Clock className="h-4 w-4 shrink-0 text-muted-foreground" />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-foreground">{event.event}</p>
                    <p className="text-xs text-muted-foreground">{event.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
