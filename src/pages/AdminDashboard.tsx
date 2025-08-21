import { useState } from 'react';
import Layout from '@/components/Layout';
import StatCard from '@/components/StatCard';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Shield, 
  Users, 
  DollarSign, 
  Truck, 
  Settings, 
  BarChart3,
  Globe,
  Target,
  AlertTriangle,
  TrendingUp
} from 'lucide-react';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const adminStats = {
    totalUsers: 1247,
    platformRevenue: 2850000,
    activeRoutes: 28,
    systemHealth: 98
  };

  const sidebarItems = [
    { href: '#overview', icon: Shield, label: 'Overview', id: 'overview' },
    { href: '#users', icon: Users, label: 'User Management', id: 'users' },
    { href: '#pricing', icon: DollarSign, label: 'Pricing Control', id: 'pricing' },
    { href: '#logistics', icon: Truck, label: 'Logistics Panel', id: 'logistics' },
    { href: '#reports', icon: BarChart3, label: 'Global Reports', id: 'reports' },
    { href: '#settings', icon: Settings, label: 'Settings', id: 'settings' }
  ];

  const sidebarContent = (
    <div className="space-y-2">
      {sidebarItems.map((item) => (
        <Button
          key={item.id}
          variant={activeTab === item.id ? 'secondary' : 'ghost'}
          className="w-full justify-start"
          onClick={() => setActiveTab(item.id)}
        >
          <item.icon className="w-4 h-4 mr-3" />
          {item.label}
        </Button>
      ))}
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard
                title="Total Users"
                value={adminStats.totalUsers.toLocaleString()}
                icon={<Users className="w-4 h-4" />}
                variant="primary"
                trend={{ value: 15, label: 'Growth this month' }}
              />
              <StatCard
                title="Platform Revenue"
                value={`KSh ${(adminStats.platformRevenue / 1000000).toFixed(1)}M`}
                icon={<DollarSign className="w-4 h-4" />}
                variant="success"
                trend={{ value: 22, label: 'vs last month' }}
              />
              <StatCard
                title="Active Routes"
                value={adminStats.activeRoutes}
                icon={<Truck className="w-4 h-4" />}
                subtitle="Distribution routes"
              />
              <StatCard
                title="System Health"
                value={`${adminStats.systemHealth}%`}
                icon={<Target className="w-4 h-4" />}
                variant="success"
                subtitle="Uptime"
              />
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle>Platform Overview</CardTitle>
                  <CardDescription>Key metrics and system status</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <h3 className="font-medium mb-3">User Distribution</h3>
                        <div className="space-y-2">
                          {[
                            { type: 'Tenants', count: 856, color: 'bg-primary' },
                            { type: 'Landlords', count: 234, color: 'bg-secondary' },
                            { type: 'Farmers', count: 123, color: 'bg-success' },
                            { type: 'Developers', count: 34, color: 'bg-warning' }
                          ].map((user, index) => (
                            <div key={index} className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <div className={`w-3 h-3 rounded ${user.color}`}></div>
                                <span className="text-sm">{user.type}</span>
                              </div>
                              <Badge variant="outline">{user.count}</Badge>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-medium mb-3">Regional Activity</h3>
                      <div className="space-y-2">
                        {[
                          { region: 'Nairobi', activity: 'High', users: 456 },
                          { region: 'Mombasa', activity: 'Medium', users: 234 },
                          { region: 'Kisumu', activity: 'Medium', users: 198 },
                          { region: 'Nakuru', activity: 'Low', users: 87 }
                        ].map((region, index) => (
                          <div key={index} className="flex items-center justify-between p-2 bg-muted/30 rounded">
                            <div>
                              <p className="font-medium text-sm">{region.region}</p>
                              <p className="text-xs text-muted-foreground">{region.users} users</p>
                            </div>
                            <Badge variant={region.activity === 'High' ? 'default' : region.activity === 'Medium' ? 'secondary' : 'outline'}>
                              {region.activity}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>System Alerts</CardTitle>
                  <CardDescription>Notifications requiring attention</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { type: 'warning', message: 'Route optimization needed', time: '2h ago' },
                      { type: 'info', message: 'New farmer registered', time: '4h ago' },
                      { type: 'success', message: 'System backup completed', time: '6h ago' }
                    ].map((alert, index) => (
                      <div key={index} className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
                        <AlertTriangle className={`w-4 h-4 mt-0.5 ${
                          alert.type === 'warning' ? 'text-warning' : 
                          alert.type === 'success' ? 'text-success' : 'text-muted-foreground'
                        }`} />
                        <div className="flex-1">
                          <p className="text-sm font-medium">{alert.message}</p>
                          <p className="text-xs text-muted-foreground">{alert.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Administrative controls and management tools</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-4 gap-4">
                  <Button className="h-auto p-4 flex flex-col gap-2" onClick={() => setActiveTab('users')}>
                    <Users className="w-6 h-6" />
                    <span>Manage Users</span>
                    <span className="text-xs opacity-70">User accounts</span>
                  </Button>
                  <Button variant="outline" className="h-auto p-4 flex flex-col gap-2" onClick={() => setActiveTab('pricing')}>
                    <DollarSign className="w-6 h-6" />
                    <span>Set Pricing</span>
                    <span className="text-xs opacity-70">Control rates</span>
                  </Button>
                  <Button variant="outline" className="h-auto p-4 flex flex-col gap-2" onClick={() => setActiveTab('logistics')}>
                    <Truck className="w-6 h-6" />
                    <span>Logistics</span>
                    <span className="text-xs opacity-70">Route planning</span>
                  </Button>
                  <Button variant="outline" className="h-auto p-4 flex flex-col gap-2" onClick={() => setActiveTab('reports')}>
                    <BarChart3 className="w-6 h-6" />
                    <span>Reports</span>
                    <span className="text-xs opacity-70">Analytics</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 'users':
        return (
          <Card>
            <CardHeader>
              <CardTitle>User Management</CardTitle>
              <CardDescription>Manage all platform users and their permissions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: 'John Doe', email: 'john@example.com', role: 'Tenant', status: 'Active', joined: '2023-12-01' },
                  { name: 'Sarah Johnson', email: 'sarah@example.com', role: 'Landlord', status: 'Active', joined: '2023-11-15' },
                  { name: 'Michael Chen', email: 'michael@example.com', role: 'Farmer', status: 'Active', joined: '2023-11-20' },
                  { name: 'Admin User', email: 'admin@lydatron.com', role: 'Admin', status: 'Active', joined: '2023-01-01' }
                ].map((user, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <h3 className="font-medium">{user.name}</h3>
                      <p className="text-sm text-muted-foreground">{user.email}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge>{user.role}</Badge>
                      <Badge variant={user.status === 'Active' ? 'default' : 'destructive'}>
                        {user.status}
                      </Badge>
                      <Button variant="outline" size="sm">
                        Manage
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        );

      case 'pricing':
        return (
          <Card>
            <CardHeader>
              <CardTitle>Wholesale Pricing Control</CardTitle>
              <CardDescription>Set and manage biogas pricing across the platform</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Current Rates</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span>Base Rate (per m³)</span>
                        <Badge variant="outline">KSh 20.00</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Wholesale Rate</span>
                        <Badge variant="outline">KSh 15.00</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Farmer Purchase Rate</span>
                        <Badge variant="outline">KSh 12.00</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Update Pricing</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Button>
                      <DollarSign className="w-4 h-4 mr-2" />
                      Adjust Rates
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        );

      default:
        return (
          <Card>
            <CardHeader>
              <CardTitle>{sidebarItems.find(item => item.id === activeTab)?.label}</CardTitle>
              <CardDescription>Feature coming soon...</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">This section is under development.</p>
            </CardContent>
          </Card>
        );
    }
  };

  return (
    <Layout
      sidebarContent={sidebarContent}
      userRole="admin"
      userName="Admin User"
    >
      <div className="p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">Lydatron Super Admin</h1>
          <p className="text-muted-foreground">
            Platform administration and global management
          </p>
        </div>
        
        {renderContent()}
      </div>
    </Layout>
  );
};

export default AdminDashboard;