import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Leaf, Zap, BarChart3, Users, Shield, Globe } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Landing = () => {
  const navigate = useNavigate();
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setTimeout(() => setIsLoaded(true), 100);
  }, []);

  const features = [
    {
      icon: Leaf,
      title: 'Sustainable Energy',
      description: 'Track and manage biogas production from farm to consumption'
    },
    {
      icon: Zap,
      title: 'Smart Distribution',
      description: 'AI-powered monitoring and efficient delivery systems'
    },
    {
      icon: BarChart3,
      title: 'Analytics & Reports',
      description: 'Real-time insights into consumption and production patterns'
    },
    {
      icon: Users,
      title: 'Multi-Role Access',
      description: 'Tailored dashboards for tenants, landlords, farmers, and admins'
    }
  ];

  const roles = [
    { name: 'Tenant', desc: 'Purchase biogas & track consumption', color: 'bg-primary' },
    { name: 'Landlord', desc: 'Monitor tenants & revenue tracking', color: 'bg-secondary' },
    { name: 'Farmer', desc: 'Track production & sell surplus', color: 'bg-success' },
    { name: 'Admin', desc: 'Platform management & oversight', color: 'bg-warning' }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <span className="font-semibold text-xl">Methane</span>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={() => navigate('/auth')}>
              Sign In
            </Button>
            <Button onClick={() => navigate('/auth?mode=register')}>
              Get Started <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className={`py-20 px-4 ${isLoaded ? 'animate-fade-in' : 'opacity-0'}`}>
        <div className="container mx-auto text-center">
          {/* <Badge variant="secondary" className="mb-6">
            <Globe className="w-3 h-3 mr-1" />
            Powered by Lydatron & Repp Integration
          </Badge> */}
          
          <h1 className="text-5xl lg:text-7xl font-bold mb-6 bg-gradient-hero bg-clip-text text-transparent">
            Sustainable Energy
            <br />
            Management Platform
          </h1>
          
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Revolutionizing biogas distribution with AI-powered monitoring, 
            seamless payments, and comprehensive analytics for all stakeholders.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8" onClick={() => navigate('/auth?mode=register')}>
              Start Your Journey
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8">
              <Shield className="w-5 h-5 mr-2" />
              View Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto">
          <h2 className="text-3xl font-semibold text-center mb-12">Platform Features</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="hover-lift border-0 shadow-elegant">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="w-6 h-6 text-accent-foreground" />
                  </div>
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Role-Based Access */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl font-semibold text-center mb-12">Role-Based Access</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {roles.map((role, index) => (
              <Card key={index} className="hover-lift cursor-pointer group" 
                    onClick={() => navigate(`/auth?role=${role.name.toLowerCase()}`)}>
                <CardContent className="p-6">
                  <div className={`w-8 h-8 ${role.color} rounded-lg mb-4 group-hover:scale-110 transition-transform`}></div>
                  <h3 className="font-semibold mb-2">{role.name}</h3>
                  <p className="text-sm text-muted-foreground">{role.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8 px-4 bg-card">
        <div className="container mx-auto text-center text-muted-foreground">
          <p>&copy; 2025 BiogasHub. Built with sustainability in mind.</p> 
          <Badge variant="secondary" className="mb-6">
            <Globe className="w-3 h-3 mr-1" />
            Powered by Lydatron | Neza
          </Badge>
        </div>
      </footer>
    </div>
  );
};

export default Landing;