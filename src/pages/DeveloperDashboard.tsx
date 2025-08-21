import { useState } from 'react';
import Layout from '@/components/Layout';
import StatCard from '@/components/StatCard';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Code, 
  Database, 
  Shield, 
  Monitor, 
  Settings, 
  Bug,
  Cpu,
  Activity,
  AlertTriangle,
  CheckCircle,
  Clock
} from 'lucide-react';

const DeveloperDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const devStats = {
    systemUptime: 99.8,
    apiCalls: 45230,
    activeUsers: 1247,
    errorRate: 0.02
  };

  const sidebarItems = [
    { href: '#overview', icon: Code, label: 'System Overview', id: 'overview' },
    { href: '#logs', icon: Monitor, label: 'AI System Logs', id: 'logs' },
    { href: '#security', icon: Shield, label: 'Security Settings', id: 'security' },
    { href: '#database', icon: Database, label: 'Database Admin', id: 'database' },
    { href: '#updates', icon: Bug, label: 'Platform Updates', id: 'updates' },
    { href: '#settings', icon: Settings, label: 'System Settings', id: 'settings' }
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
                title="System Uptime"
                value={`${devStats.systemUptime}%`}
                icon={<Activity className="w-4 h-4" />}
                variant="success"
                subtitle="Last 30 days"
              />
              <StatCard
                title="API Calls"
                value={`${(devStats.apiCalls / 1000).toFixed(1)}K`}
                icon={<Cpu className="w-4 h-4" />}
                variant="primary"
                trend={{ value: 18, label: 'Today' }}
              />
              <StatCard
                title="Active Users"
                value={devStats.activeUsers}
                icon={<Monitor className="w-4 h-4" />}
                subtitle="Currently online"
              />
              <StatCard
                title="Error Rate"
                value={`${devStats.errorRate}%`}
                icon={<Bug className="w-4 h-4" />}
                variant="success"
                trend={{ value: -15, label: 'Improved' }}
              />
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>System Status</CardTitle>
                  <CardDescription>Critical platform components</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { service: 'Authentication Service', status: 'online', uptime: '99.9%' },
                      { service: 'Payment Processing', status: 'online', uptime: '99.7%' },
                      { service: 'AI Detection Module', status: 'online', uptime: '98.5%' },
                      { service: 'Database Cluster', status: 'online', uptime: '99.8%' },
                      { service: 'Real-time Analytics', status: 'maintenance', uptime: '95.2%' }
                    ].map((service, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className={`w-2 h-2 rounded-full ${
                            service.status === 'online' ? 'bg-success' : 
                            service.status === 'maintenance' ? 'bg-warning' : 'bg-destructive'
                          }`}></div>
                          <span className="font-medium">{service.service}</span>
                        </div>
                        <div className="text-right">
                          <Badge variant={service.status === 'online' ? 'default' : 'secondary'}>
                            {service.status}
                          </Badge>
                          <p className="text-xs text-muted-foreground mt-1">{service.uptime}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Recent Activities</CardTitle>
                  <CardDescription>System events and modifications</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { 
                        action: 'Security patch deployed', 
                        time: '2 hours ago', 
                        status: 'success',
                        icon: CheckCircle
                      },
                      { 
                        action: 'AI model updated', 
                        time: '4 hours ago', 
                        status: 'success',
                        icon: Cpu
                      },
                      { 
                        action: 'Database backup completed', 
                        time: '6 hours ago', 
                        status: 'success',
                        icon: Database
                      },
                      { 
                        action: 'Payment gateway maintenance', 
                        time: '1 day ago', 
                        status: 'warning',
                        icon: AlertTriangle
                      }
                    ].map((activity, index) => (
                      <div key={index} className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
                        <activity.icon className={`w-4 h-4 mt-0.5 ${
                          activity.status === 'success' ? 'text-success' : 'text-warning'
                        }`} />
                        <div className="flex-1">
                          <p className="text-sm font-medium">{activity.action}</p>
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Clock className="w-3 h-3" />
                            {activity.time}
                          </div>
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
                <CardDescription>Development and maintenance tools</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-4 gap-4">
                  <Button className="h-auto p-4 flex flex-col gap-2" onClick={() => setActiveTab('logs')}>
                    <Monitor className="w-6 h-6" />
                    <span>View Logs</span>
                    <span className="text-xs opacity-70">System diagnostics</span>
                  </Button>
                  <Button variant="outline" className="h-auto p-4 flex flex-col gap-2" onClick={() => setActiveTab('security')}>
                    <Shield className="w-6 h-6" />
                    <span>Security</span>
                    <span className="text-xs opacity-70">Configure settings</span>
                  </Button>
                  <Button variant="outline" className="h-auto p-4 flex flex-col gap-2" onClick={() => setActiveTab('database')}>
                    <Database className="w-6 h-6" />
                    <span>Database</span>
                    <span className="text-xs opacity-70">Admin panel</span>
                  </Button>
                  <Button variant="outline" className="h-auto p-4 flex flex-col gap-2" onClick={() => setActiveTab('updates')}>
                    <Code className="w-6 h-6" />
                    <span>Deploy</span>
                    <span className="text-xs opacity-70">Platform updates</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 'logs':
        return (
          <Card>
            <CardHeader>
              <CardTitle>AI System Logs</CardTitle>
              <CardDescription>Monitor AI detection modules and system events</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex gap-2 mb-4">
                  <Badge>Real-time</Badge>
                  <Badge variant="outline">Last 24h: 2,847 events</Badge>
                </div>
                
                <div className="bg-black text-green-400 p-4 rounded-lg font-mono text-sm space-y-1 max-h-96 overflow-y-auto">
                  {[
                    '[2024-01-20 14:32:15] INFO: AI Detection - Tank level: 78% (Tank A)',
                    '[2024-01-20 14:31:58] INFO: Payment processed - Tenant: John Doe, Amount: KSh 1000',
                    '[2024-01-20 14:31:45] INFO: AI Detection - Normal operation detected (Tank B)',
                    '[2024-01-20 14:31:22] WARN: Low balance alert - Tenant: Jane Smith',
                    '[2024-01-20 14:30:55] INFO: User login - Role: Farmer, User: Michael Chen',
                    '[2024-01-20 14:30:33] INFO: AI Detection - Production recorded: 42.5 m³',
                    '[2024-01-20 14:30:18] INFO: Route optimization completed - 12 routes updated',
                    '[2024-01-20 14:29:45] INFO: Database backup initiated',
                    '[2024-01-20 14:29:22] INFO: API rate limit check passed',
                    '[2024-01-20 14:28:55] INFO: Security scan completed - No threats detected'
                  ].map((log, index) => (
                    <div key={index}>{log}</div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        );

      case 'security':
        return (
          <Card>
            <CardHeader>
              <CardTitle>Security Settings</CardTitle>
              <CardDescription>Configure platform security and access controls</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Access Controls</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span>Two-Factor Authentication</span>
                        <Badge variant="default">Enabled</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>API Rate Limiting</span>
                        <Badge variant="default">Active</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Encryption</span>
                        <Badge variant="default">AES-256</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Recent Security Events</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="text-sm">Failed login attempts: 0</div>
                      <div className="text-sm">Last security scan: 2 hours ago</div>
                      <div className="text-sm">SSL certificate: Valid</div>
                    </div>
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
      userRole="developer"
      userName="Neza Developer"
    >
      <div className="p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">Neza Developer Panel</h1>
          <p className="text-muted-foreground">
            Technical platform management and AI system monitoring
          </p>
        </div>
        
        {renderContent()}
      </div>
    </Layout>
  );
};

export default DeveloperDashboard;