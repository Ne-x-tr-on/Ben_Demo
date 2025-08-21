import { useState } from 'react';
import Layout from '@/components/Layout';
import StatCard from '@/components/StatCard';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Sprout, 
  TrendingUp, 
  DollarSign, 
  Package, 
  Settings, 
  BarChart3,
  Zap,
  Target,
  Calendar
} from 'lucide-react';

const FarmerDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const farmerStats = {
    monthlyProduction: 1250,
    totalIncome: 185000,
    surplusSold: 340,
    efficiency: 87
  };

  const sidebarItems = [
    { href: '#overview', icon: Sprout, label: 'Overview', id: 'overview' },
    { href: '#production', icon: Package, label: 'Production Tracking', id: 'production' },
    { href: '#sales', icon: DollarSign, label: 'Sales & Income', id: 'sales' },
    { href: '#analytics', icon: BarChart3, label: 'Analytics', id: 'analytics' },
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
                title="Monthly Production"
                value={`${farmerStats.monthlyProduction} m³`}
                icon={<Package className="w-4 h-4" />}
                variant="success"
                trend={{ value: 12, label: 'vs last month' }}
              />
              <StatCard
                title="Total Income"
                value={`KSh ${farmerStats.totalIncome.toLocaleString()}`}
                icon={<DollarSign className="w-4 h-4" />}
                variant="primary"
                trend={{ value: 8, label: 'This month' }}
              />
              <StatCard
                title="Surplus Sold"
                value={`${farmerStats.surplusSold} m³`}
                icon={<Zap className="w-4 h-4" />}
                subtitle="To Lydatron"
              />
              <StatCard
                title="Efficiency"
                value={`${farmerStats.efficiency}%`}
                icon={<Target className="w-4 h-4" />}
                variant="success"
                trend={{ value: 3, label: 'Improved' }}
              />
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Production Overview</CardTitle>
                  <CardDescription>Track your biogas production performance</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-3 bg-muted/30 rounded-lg">
                      <div>
                        <p className="font-medium">Daily Average</p>
                        <p className="text-sm text-muted-foreground">Last 30 days</p>
                      </div>
                      <Badge variant="secondary">{(farmerStats.monthlyProduction / 30).toFixed(1)} m³</Badge>
                    </div>
                    
                    <div className="flex justify-between items-center p-3 bg-muted/30 rounded-lg">
                      <div>
                        <p className="font-medium">Peak Production Day</p>
                        <p className="text-sm text-muted-foreground">This month</p>
                      </div>
                      <Badge variant="default">68.5 m³</Badge>
                    </div>
                    
                    <div className="flex justify-between items-center p-3 bg-muted/30 rounded-lg">
                      <div>
                        <p className="font-medium">Waste Input</p>
                        <p className="text-sm text-muted-foreground">Organic matter</p>
                      </div>
                      <Badge variant="outline">2.1 tons</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Income Breakdown</CardTitle>
                  <CardDescription>Revenue from different sources</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-medium">Direct Sales</p>
                        <p className="text-sm text-muted-foreground">Local distribution</p>
                      </div>
                      <span className="font-semibold">KSh 125,000</span>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-medium">Lydatron Sales</p>
                        <p className="text-sm text-muted-foreground">Surplus biogas</p>
                      </div>
                      <span className="font-semibold">KSh 45,000</span>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-medium">Subsidies</p>
                        <p className="text-sm text-muted-foreground">Government support</p>
                      </div>
                      <span className="font-semibold">KSh 15,000</span>
                    </div>
                    
                    <div className="border-t pt-3">
                      <div className="flex justify-between items-center font-semibold">
                        <span>Total Income</span>
                        <span className="text-primary">KSh {farmerStats.totalIncome.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Manage your biogas operations</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-4">
                  <Button className="h-auto p-4 flex flex-col gap-2" onClick={() => setActiveTab('production')}>
                    <Package className="w-6 h-6" />
                    <span>Record Production</span>
                    <span className="text-xs opacity-70">Log today's output</span>
                  </Button>
                  <Button variant="outline" className="h-auto p-4 flex flex-col gap-2" onClick={() => setActiveTab('sales')}>
                    <TrendingUp className="w-6 h-6" />
                    <span>Sell Surplus</span>
                    <span className="text-xs opacity-70">To Lydatron platform</span>
                  </Button>
                  <Button variant="outline" className="h-auto p-4 flex flex-col gap-2" onClick={() => setActiveTab('analytics')}>
                    <BarChart3 className="w-6 h-6" />
                    <span>View Analytics</span>
                    <span className="text-xs opacity-70">Production insights</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 'production':
        return (
          <Card>
            <CardHeader>
              <CardTitle>Production Tracking</CardTitle>
              <CardDescription>Record and monitor your daily biogas production</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Today's Production</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-bold mb-2">42.5 m³</div>
                      <Badge variant="default">+5% vs yesterday</Badge>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Weekly Target</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-bold mb-2">87%</div>
                      <p className="text-sm text-muted-foreground">295 m³ of 340 m³ target</p>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>Record New Production</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Button>
                      <Package className="w-4 h-4 mr-2" />
                      Add Production Entry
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
      userRole="farmer"
      userName="Michael Chen"
    >
      <div className="p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">Farmer Dashboard</h1>
          <p className="text-muted-foreground">
            Track production and manage biogas sales
          </p>
        </div>
        
        {renderContent()}
      </div>
    </Layout>
  );
};

export default FarmerDashboard;