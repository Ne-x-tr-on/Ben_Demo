import { useState } from 'react';
import Layout from '@/components/Layout';
import StatCard from '@/components/StatCard';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Building, 
  Users, 
  DollarSign, 
  TrendingUp, 
  Settings, 
  Eye,
  AlertCircle,
  BarChart3,
  Calendar,
  Fuel
} from 'lucide-react';

const LandlordDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const landlordStats = {
    totalTenants: 24,
    monthlyRevenue: 45600,
    tankLevel: 78,
    activeProperties: 3
  };

  const sidebarItems = [
    { href: '#overview', icon: Building, label: 'Overview', id: 'overview' },
    { href: '#tenants', icon: Users, label: 'Tenant Management', id: 'tenants' },
    { href: '#monitoring', icon: Eye, label: 'Tank Monitoring', id: 'monitoring' },
    { href: '#revenue', icon: DollarSign, label: 'Revenue Reports', id: 'revenue' },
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
                title="Total Tenants"
                value={landlordStats.totalTenants}
                icon={<Users className="w-4 h-4" />}
                variant="primary"
                trend={{ value: 8, label: 'New this month' }}
              />
              <StatCard
                title="Monthly Revenue"
                value={`KSh ${landlordStats.monthlyRevenue.toLocaleString()}`}
                icon={<DollarSign className="w-4 h-4" />}
                variant="primary"
                trend={{ value: 15, label: 'vs last month' }}
              />
              <StatCard
                title="Tank Level"
                value={`${landlordStats.tankLevel}%`}
                icon={<Fuel className="w-4 h-4" />}
                variant="success"
                subtitle="Main storage"
              />
              <StatCard
                title="Properties"
                value={landlordStats.activeProperties}
                icon={<Building className="w-4 h-4" />}
                subtitle="Active properties"
              />
            </div>

            {landlordStats.tankLevel < 30 && (
              <Card className="border-warning bg-warning/5">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <AlertCircle className="w-5 h-5 text-warning" />
                    <div className="flex-1">
                      <h3 className="font-medium text-warning">Low Tank Level Alert</h3>
                      <p className="text-sm text-muted-foreground">
                        Main storage tank is below 30%. Consider restocking soon.
                      </p>
                    </div>
                    <Button variant="outline" size="sm">
                      Order Supply
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Tenant Activity</CardTitle>
                  <CardDescription>Recent tenant purchases and usage</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { name: 'John Doe', action: 'Purchased KSh 1,000', time: '2 hours ago', status: 'success' },
                      { name: 'Jane Smith', action: 'Low balance alert', time: '4 hours ago', status: 'warning' },
                      { name: 'Bob Wilson', action: 'Purchased KSh 500', time: '1 day ago', status: 'success' }
                    ].map((activity, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                        <div>
                          <p className="font-medium">{activity.name}</p>
                          <p className="text-sm text-muted-foreground">{activity.action}</p>
                        </div>
                        <div className="text-right">
                          <Badge variant={activity.status === 'success' ? 'default' : 'secondary'}>
                            {activity.time}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Tank Monitoring</CardTitle>
                  <CardDescription>Real-time biogas storage levels</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { name: 'Main Tank A', level: 78, capacity: '1000 L', status: 'good' },
                      { name: 'Tank B', level: 45, capacity: '500 L', status: 'medium' },
                      { name: 'Reserve Tank', level: 92, capacity: '800 L', status: 'good' }
                    ].map((tank, index) => (
                      <div key={index} className="p-3 border rounded-lg">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-medium">{tank.name}</span>
                          <Badge variant={tank.level > 60 ? 'default' : tank.level > 30 ? 'secondary' : 'destructive'}>
                            {tank.level}%
                          </Badge>
                        </div>
                        <div className="text-sm text-muted-foreground">{tank.capacity} capacity</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        );

      case 'tenants':
        return (
          <Card>
            <CardHeader>
              <CardTitle>Tenant Management</CardTitle>
              <CardDescription>Manage tenant accounts and track their usage</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: 'John Doe', apt: 'A-101', balance: 2850, usage: '45.2 m³', status: 'active' },
                  { name: 'Jane Smith', apt: 'A-102', balance: 450, usage: '38.1 m³', status: 'low_balance' },
                  { name: 'Bob Wilson', apt: 'B-201', balance: 1200, usage: '52.3 m³', status: 'active' },
                  { name: 'Sarah Davis', apt: 'B-202', balance: 3200, usage: '41.7 m³', status: 'active' }
                ].map((tenant, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <h3 className="font-medium">{tenant.name}</h3>
                      <p className="text-sm text-muted-foreground">Apartment {tenant.apt}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">KSh {tenant.balance.toLocaleString()}</p>
                      <p className="text-sm text-muted-foreground">{tenant.usage} this month</p>
                    </div>
                    <Badge variant={tenant.status === 'active' ? 'default' : 'destructive'}>
                      {tenant.status === 'active' ? 'Active' : 'Low Balance'}
                    </Badge>
                  </div>
                ))}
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
      userRole="landlord"
      userName="Sarah Johnson"
    >
      <div className="p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">Landlord Dashboard</h1>
          <p className="text-muted-foreground">
            Manage tenants and monitor biogas distribution
          </p>
        </div>
        
        {renderContent()}
      </div>
    </Layout>
  );
};

export default LandlordDashboard;