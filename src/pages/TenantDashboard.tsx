import { useState } from 'react';
import Layout from '@/components/Layout';
import StatCard from '@/components/StatCard';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { 
  Home, 
  Zap, 
  CreditCard, 
  History, 
  Settings, 
  ShoppingCart,
  AlertTriangle,
  BarChart3,
  Calendar,
  Fuel
} from 'lucide-react';
import { NavLink } from 'react-router-dom';

const TenantDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  // Mock data
  const tenantStats = {
    currentBalance: 2850,
    monthlyConsumption: 45.2,
    lastPurchase: '2 days ago',
    avgDailyCost: 95
  };

  const sidebarItems = [
    { href: '#overview', icon: Home, label: 'Overview', id: 'overview' },
    { href: '#purchase', icon: ShoppingCart, label: 'Purchase Biogas', id: 'purchase' },
    { href: '#consumption', icon: BarChart3, label: 'Consumption', id: 'consumption' },
    { href: '#payments', icon: CreditCard, label: 'Payment History', id: 'payments' },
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
            {/* Stats Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard
                title="Account Balance"
                value={`KSh ${tenantStats.currentBalance.toLocaleString()}`}
                icon={<CreditCard className="w-4 h-4" />}
                variant="primary"
                trend={{ value: 12, label: 'vs last month' }}
              />
              <StatCard
                title="Monthly Usage"
                value={`${tenantStats.monthlyConsumption} m³`}
                icon={<Fuel className="w-4 h-4" />}
                variant="success"
                subtitle="This month"
              />
              <StatCard
                title="Avg Daily Cost"
                value={`KSh ${tenantStats.avgDailyCost}`}
                icon={<Zap className="w-4 h-4" />}
                trend={{ value: -8, label: 'More efficient' }}
              />
              <StatCard
                title="Last Purchase"
                value={tenantStats.lastPurchase}
                icon={<History className="w-4 h-4" />}
                subtitle="KSh 500 top-up"
              />
            </div>

            {/* Low Balance Alert */}
            {tenantStats.currentBalance < 1000 && (
              <Card className="border-warning bg-warning/5">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-warning" />
                    <div className="flex-1">
                      <h3 className="font-medium text-warning">Low Balance Alert</h3>
                      <p className="text-sm text-muted-foreground">
                        Your balance is running low. Consider topping up to avoid service interruption.
                      </p>
                    </div>
                    <Button variant="outline" size="sm">
                      Top Up Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Manage your biogas account</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-4">
                  <Button className="h-auto p-4 flex flex-col gap-2" onClick={() => setActiveTab('purchase')}>
                    <ShoppingCart className="w-6 h-6" />
                    <span>Purchase Biogas</span>
                    <span className="text-xs opacity-70">Add credit to account</span>
                  </Button>
                  <Button variant="outline" className="h-auto p-4 flex flex-col gap-2" onClick={() => setActiveTab('consumption')}>
                    <BarChart3 className="w-6 h-6" />
                    <span>View Usage</span>
                    <span className="text-xs opacity-70">Track consumption</span>
                  </Button>
                  <Button variant="outline" className="h-auto p-4 flex flex-col gap-2" onClick={() => setActiveTab('payments')}>
                    <History className="w-6 h-6" />
                    <span>Payment History</span>
                    <span className="text-xs opacity-70">View transactions</span>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Usage Progress */}
            <Card>
              <CardHeader>
                <CardTitle>Monthly Usage Progress</CardTitle>
                <CardDescription>Track your consumption patterns</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">This Month</span>
                    <Badge variant="secondary">{tenantStats.monthlyConsumption} m³ / 60 m³</Badge>
                  </div>
                  <Progress value={(tenantStats.monthlyConsumption / 60) * 100} className="h-2" />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Usage: {Math.round((tenantStats.monthlyConsumption / 60) * 100)}%</span>
                    <span>{(60 - tenantStats.monthlyConsumption).toFixed(1)} m³ remaining</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 'purchase':
        return (
          <Card>
            <CardHeader>
              <CardTitle>Purchase Biogas</CardTitle>
              <CardDescription>Add credit to your account with flexible payment options</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  { amount: 500, volume: '25 m³', popular: false },
                  { amount: 1000, volume: '50 m³', popular: true },
                  { amount: 2000, volume: '100 m³', popular: false }
                ].map((option, index) => (
                  <Card key={index} className={`cursor-pointer hover-lift ${option.popular ? 'border-primary' : ''}`}>
                    <CardContent className="p-6 text-center">
                      {option.popular && (
                        <Badge className="mb-2">Most Popular</Badge>
                      )}
                      <div className="text-2xl font-bold mb-2">KSh {option.amount}</div>
                      <div className="text-muted-foreground mb-4">{option.volume} biogas</div>
                      <Button className="w-full">
                        Purchase
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
              
              <div className="mt-8 p-4 bg-muted/30 rounded-lg">
                <h3 className="font-medium mb-2">Payment Methods</h3>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline">M-Pesa</Badge>
                  <Badge variant="outline">Stripe</Badge>
                  <Badge variant="outline">Bank Transfer</Badge>
                </div>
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
      userRole="tenant"
      userName="John Doe"
    >
      <div className="p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">Tenant Dashboard</h1>
          <p className="text-muted-foreground">
            Manage your biogas consumption and account
          </p>
        </div>
        
        {renderContent()}
      </div>
    </Layout>
  );
};

export default TenantDashboard;