import {
  Activity,
  BellDot,
  CreditCard,
  FileText,
  LayoutDashboard,
  LifeBuoy,
  LogOut,
  Mail,
  MessageSquareMore,
  Settings,
  ShieldCheck,
  Users,
  Search,
  ChevronRight,
  Plus,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const navItems = [
  { label: "Overview", icon: LayoutDashboard, active: true },
  { label: "Customers", icon: Users },
  { label: "Billing", icon: CreditCard },
  { label: "Automation", icon: Activity },
  { label: "Messages", icon: MessageSquareMore },
  { label: "Settings", icon: Settings },
];

const customerDetails = [
  {
    title: "Customer details",
    items: [
      { label: "Customer ID", value: "104402" },
      { label: "Status", value: "Active", badge: true },
      { label: "Primary contact", value: "Jodi Baldwin" },
      { label: "Phone", value: "(520) 555-0198" },
      { label: "Email", value: "jbaldwin@precisionauto.com" },
      { label: "Website", value: "precisionauto.com" },
    ],
  },
  {
    title: "Account owner",
    items: [
      { label: "Owner", value: "Paul Josiah" },
      { label: "Segment", value: "Premium" },
      { label: "Rep tier", value: "Enterprise" },
      { label: "Last touch", value: "3 days ago" },
    ],
  },
  {
    title: "Support information",
    items: [
      { label: "CSM", value: "Marissa Patel" },
      { label: "Support plan", value: "Priority" },
      { label: "Freshdesk", value: "Open" },
      { label: "Slack space", value: "#precision-auto" },
    ],
  },
];

const budgetChannels = [
  { name: "Craigslist", spend: "$162", limit: 300, status: "on" },
  { name: "Facebook Marketplace Listings", spend: "$395", limit: 800, status: "on" },
  { name: "Google Shop/Network", spend: "$561", limit: 1000, status: "on" },
  { name: "TikTok", spend: "$218", limit: 400, status: "paused" },
];

const services = [
  { name: "Craigslist", active: true, seats: "1M" },
  { name: "Facebook Marketplace Listings", active: true, seats: "1M" },
  { name: "Google Shop/Network", active: true, seats: "1M" },
  { name: "TikTok", active: false, seats: "250k" },
  { name: "Offer Up", active: false, seats: "125k" },
];

const addons = [
  { name: "FBMP Personal App", description: "Field sales bundle" },
  { name: "Lead score dashboard", description: "Surface pipeline risk" },
  { name: "Social media calendar", description: "Schedule content" },
  { name: "Social media collect", description: "Auto collect responses" },
];

const paymentMethods = [
  { brand: "Amex", last4: "4830", exp: "04/26", defaultMethod: true },
  { brand: "Visa", last4: "2143", exp: "08/25", defaultMethod: false },
];

export default function Page() {
  return (
    <div className="flex min-h-screen bg-muted/30">
      <aside className="hidden w-64 flex-col border-r bg-white/90 px-5 py-6 lg:flex">
        <div className="flex items-center gap-2 text-lg font-semibold">
          <ShieldCheck className="h-5 w-5 text-primary" />
          L0GO
        </div>
        <nav className="mt-8 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.label}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition ${
                item.active ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted"
              }`}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </button>
          ))}
        </nav>
        <div className="mt-auto space-y-4 border-t pt-6">
          <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm text-muted-foreground transition hover:bg-muted">
            <LifeBuoy className="h-4 w-4" /> Support
          </button>
          <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm text-muted-foreground transition hover:bg-muted">
            <Settings className="h-4 w-4" /> Billing
          </button>
          <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm text-muted-foreground transition hover:bg-muted">
            <LogOut className="h-4 w-4" /> Logout
          </button>
        </div>
      </aside>
      <div className="flex-1">
        <header className="border-b bg-white/70 backdrop-blur">
          <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-5">
            <div>
              <p className="text-sm text-muted-foreground">Customers</p>
              <div className="flex flex-wrap items-center gap-3 text-balance">
                <h1 className="text-2xl font-semibold leading-tight">104402 · Precision Auto Sales of Tucson</h1>
                <Badge variant="success">Active</Badge>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Compliant
                </span>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Users className="h-4 w-4 text-primary" /> Precision Auto Team
                </span>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
                <span>Updated 15 minutes ago</span>
              </div>
            </div>
            <div className="flex flex-col items-stretch gap-3 sm:flex-row">
              <div className="relative min-w-[220px]">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input placeholder="Search by ID, login, email, name" className="pl-10" />
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" className="gap-2">
                  <Mail className="h-4 w-4" /> Force login
                </Button>
                <Button size="sm" className="gap-2">
                  <Plus className="h-4 w-4" /> New action
                </Button>
              </div>
            </div>
          </div>
        </header>

        <main className="space-y-6 px-6 py-8">
          <div className="grid gap-6 lg:grid-cols-[380px,1fr]">
            <Card className="border-0 bg-white/90 shadow-xl">
              <CardHeader>
                <CardTitle>Customer profile</CardTitle>
                <CardDescription>Everything we know about Precision Auto at a glance.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {customerDetails.map((section, index) => (
                  <div key={section.title} className="space-y-3">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                        {section.title}
                      </p>
                      {index === 0 && (
                        <Button variant="ghost" size="sm" className="h-8 px-2 text-xs">
                          Edit
                        </Button>
                      )}
                    </div>
                    <div className="space-y-3 rounded-2xl bg-secondary/40 p-4">
                      {section.items.map((item) => (
                        <div key={item.label} className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">{item.label}</span>
                          <span className="font-medium text-foreground">
                            {item.badge ? <Badge variant="success">{item.value}</Badge> : item.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <div className="space-y-6">
              <Card className="border-0 bg-white/95 shadow-xl">
                <CardHeader className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div className="space-y-1">
                    <CardTitle>Overview</CardTitle>
                    <CardDescription>Billing, logins and automation health</CardDescription>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary" className="gap-1 text-xs">
                      <BellDot className="h-3.5 w-3.5" />
                      Notifications 3
                    </Badge>
                    <Badge variant="secondary" className="gap-1 text-xs">
                      <FileText className="h-3.5 w-3.5" /> Billing docs
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="rounded-2xl border border-dashed p-4">
                      <p className="text-xs uppercase text-muted-foreground">Recurring spend</p>
                      <p className="text-2xl font-semibold">$3,945.99</p>
                      <p className="text-xs text-muted-foreground">Last 30 days</p>
                    </div>
                    <div className="rounded-2xl border border-dashed p-4">
                      <p className="text-xs uppercase text-muted-foreground">Avg auto-pay</p>
                      <p className="text-2xl font-semibold">$75.00</p>
                      <p className="text-xs text-muted-foreground">7 day avg</p>
                    </div>
                    <div className="rounded-2xl border border-dashed p-4">
                      <p className="text-xs uppercase text-muted-foreground">Previous billing date</p>
                      <p className="text-2xl font-semibold">24 Jan, 2025</p>
                      <p className="text-xs text-muted-foreground">Auto-pay success</p>
                    </div>
                    <div className="rounded-2xl border border-dashed p-4">
                      <p className="text-xs uppercase text-muted-foreground">Next billing date</p>
                      <p className="text-2xl font-semibold">25 Dec, 2024</p>
                      <p className="text-xs text-muted-foreground">Payment method verified</p>
                    </div>
                  </div>
                  <Tabs defaultValue="overview" className="mt-8">
                    <TabsList className="w-full">
                      <TabsTrigger value="overview">Overview</TabsTrigger>
                      <TabsTrigger value="Invoices">Invoices</TabsTrigger>
                      <TabsTrigger value="Configuration">Configuration</TabsTrigger>
                      <TabsTrigger value="Users">Users</TabsTrigger>
                      <TabsTrigger value="RouteOne">RouteOne</TabsTrigger>
                    </TabsList>
                    <TabsContent value="overview">
                      <div className="grid gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                          <p className="text-xs font-semibold uppercase text-muted-foreground">Login health</p>
                          <Progress value={86} />
                          <p className="text-sm text-muted-foreground">12 successful logins in the last 24 hours.</p>
                        </div>
                        <div className="space-y-2">
                          <p className="text-xs font-semibold uppercase text-muted-foreground">Automation success</p>
                          <Progress value={72} />
                          <p className="text-sm text-muted-foreground">3 flows paused · 1 requiring attention</p>
                        </div>
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>

              <Card className="border-0 bg-white/95 shadow-xl">
                <CardHeader>
                  <CardTitle>Budget</CardTitle>
                  <CardDescription>Channel allocations for Q1</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {budgetChannels.map((channel) => (
                    <div key={channel.name} className="rounded-2xl border border-dashed p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-semibold">{channel.name}</p>
                          <p className="text-xs text-muted-foreground">{channel.status === "on" ? "Active" : "Paused"}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-semibold">{channel.spend}</p>
                          <p className="text-xs text-muted-foreground">limit ${channel.limit}</p>
                        </div>
                      </div>
                      <Progress value={(parseInt(channel.spend.replace(/[^0-9]/g, ""), 10) / channel.limit) * 100} className="mt-3" />
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="border-0 bg-white/95 shadow-xl">
                <CardHeader>
                  <CardTitle>Services</CardTitle>
                  <CardDescription>Active marketplace distribution</CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Service</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Reach</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {services.map((service) => (
                        <TableRow key={service.name}>
                          <TableCell className="font-medium">{service.name}</TableCell>
                          <TableCell>
                            {service.active ? (
                              <Badge variant="success" className="text-[10px]">Active</Badge>
                            ) : (
                              <Badge variant="outline" className="text-[10px] text-muted-foreground">
                                Paused
                              </Badge>
                            )}
                          </TableCell>
                          <TableCell className="text-right text-sm text-muted-foreground">{service.seats}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              <div className="grid gap-6 lg:grid-cols-2">
                <Card className="border-0 bg-white/95 shadow-xl">
                  <CardHeader>
                    <CardTitle>Add-ons</CardTitle>
                    <CardDescription>Extend Precision Auto's workspace</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {addons.map((addon) => (
                      <div key={addon.name} className="flex items-center justify-between rounded-2xl border border-dashed p-4">
                        <div>
                          <p className="font-semibold">{addon.name}</p>
                          <p className="text-sm text-muted-foreground">{addon.description}</p>
                        </div>
                        <Switch defaultChecked className="data-[state=unchecked]:bg-muted" />
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card className="border-0 bg-white/95 shadow-xl">
                  <CardHeader>
                    <CardTitle>Payment methods</CardTitle>
                    <CardDescription>Manage saved cards and ACH</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {paymentMethods.map((method) => (
                      <div key={method.last4} className="flex items-center justify-between rounded-2xl border border-dashed p-4">
                        <div>
                          <p className="text-sm font-semibold">
                            {method.brand} ending in {method.last4}
                          </p>
                          <p className="text-xs text-muted-foreground">Expires {method.exp}</p>
                        </div>
                        {method.defaultMethod ? (
                          <Badge variant="success">Default</Badge>
                        ) : (
                          <Button variant="outline" size="sm">
                            Make default
                          </Button>
                        )}
                      </div>
                    ))}
                    <Separator />
                    <div className="space-y-2">
                      <Label htmlFor="payment">Add new payment method</Label>
                      <div className="flex flex-col gap-2 sm:flex-row">
                        <Input id="payment" placeholder="•••• •••• •••• 4163" className="flex-1" />
                        <Button className="gap-2">
                          <Plus className="h-4 w-4" /> Add
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
