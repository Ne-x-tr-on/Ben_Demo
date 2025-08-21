import { ReactNode } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: ReactNode;
  trend?: {
    value: number;
    label?: string;
  };
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'destructive';
}

const StatCard = ({ title, value, subtitle, icon, trend, variant = 'default' }: StatCardProps) => {
  const getTrendIcon = () => {
    if (!trend) return null;
    
    if (trend.value > 0) return <TrendingUp className="w-3 h-3" />;
    if (trend.value < 0) return <TrendingDown className="w-3 h-3" />;
    return <Minus className="w-3 h-3" />;
  };

  const getTrendColor = () => {
    if (!trend) return '';
    
    if (trend.value > 0) return 'text-success';
    if (trend.value < 0) return 'text-destructive';
    return 'text-muted-foreground';
  };

  const getVariantStyles = () => {
    const styles = {
      default: 'border-border',
      primary: 'border-primary/20 bg-gradient-to-br from-primary/5 to-transparent',
      success: 'border-success/20 bg-gradient-to-br from-success/5 to-transparent',
      warning: 'border-warning/20 bg-gradient-to-br from-warning/5 to-transparent',
      destructive: 'border-destructive/20 bg-gradient-to-br from-destructive/5 to-transparent'
    };
    return styles[variant];
  };

  return (
    <Card className={`hover-lift ${getVariantStyles()}`}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        {icon && (
          <div className="text-muted-foreground">
            {icon}
          </div>
        )}
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          <div>
            <div className="text-2xl font-bold">{value}</div>
            {subtitle && (
              <p className="text-xs text-muted-foreground mt-1">
                {subtitle}
              </p>
            )}
          </div>
          
          {trend && (
            <Badge variant="outline" className={`${getTrendColor()} border-current/20`}>
              {getTrendIcon()}
              <span className="ml-1">
                {Math.abs(trend.value)}%
              </span>
            </Badge>
          )}
        </div>
        
        {trend?.label && (
          <p className="text-xs text-muted-foreground mt-2">
            {trend.label}
          </p>
        )}
      </CardContent>
    </Card>
  );
};

export default StatCard;