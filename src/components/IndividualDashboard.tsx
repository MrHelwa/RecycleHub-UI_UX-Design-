import { useNavigate } from 'react-router-dom';
import { Wallet, Package, CheckCircle, Plus, TrendingUp } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
import DashboardLayout from './DashboardLayout';
import StatCard from './StatCard';

export default function IndividualDashboard() {
  const navigate = useNavigate();

  const recentRequests = [
    {
      id: 'REQ001',
      date: '2025-10-28',
      material: 'Plastic Bottles',
      weight: '15 kg',
      status: 'completed',
      earnings: '₹375',
    },
    {
      id: 'REQ002',
      date: '2025-10-25',
      material: 'Cardboard',
      weight: '25 kg',
      status: 'completed',
      earnings: '₹375',
    },
    {
      id: 'REQ003',
      date: '2025-10-23',
      material: 'Electronics',
      weight: '8 kg',
      status: 'approved',
      earnings: '₹280',
    },
    {
      id: 'REQ004',
      date: '2025-10-20',
      material: 'Metals',
      weight: '12 kg',
      status: 'pending',
      earnings: '₹480',
    },
  ];

  const getStatusBadge = (status: string) => {
    const variants: Record<string, { className: string; label: string }> = {
      pending: { className: 'bg-yellow-100 text-yellow-700 border-yellow-200', label: 'Pending' },
      approved: { className: 'bg-blue-100 text-blue-700 border-blue-200', label: 'Approved' },
      completed: { className: 'bg-green-100 text-green-700 border-green-200', label: 'Completed' },
      rejected: { className: 'bg-red-100 text-red-700 border-red-200', label: 'Rejected' },
    };

    const variant = variants[status] || variants.pending;

    return (
      <Badge className={variant.className}>
        {variant.label}
      </Badge>
    );
  };

  return (
    <DashboardLayout userRole="individual" userName="Priya Sharma">
      <div className="space-y-6">
        {/* Welcome Header */}
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl text-[#212529] mb-2">Welcome back, Priya!</h1>
            <p className="text-gray-600">Here's what's happening with your recycling activities</p>
          </div>
          <Button 
            className="bg-[#2D6A4F] hover:bg-[#2D6A4F]/90"
            onClick={() => navigate('/individual/submit-request')}
          >
            <Plus className="w-5 h-5 mr-2" />
            Submit New Request
          </Button>
        </div>

        {/* Statistics Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Total Earnings"
            value="₹4,655"
            icon={Wallet}
            trend={{ value: 12.5, isPositive: true }}
            color="#2D6A4F"
          />
          <StatCard
            title="Pending Requests"
            value="1"
            icon={Package}
            color="#FFA500"
          />
          <StatCard
            title="Completed Pickups"
            value="24"
            icon={CheckCircle}
            trend={{ value: 8.2, isPositive: true }}
            color="#10B981"
          />
          <StatCard
            title="This Month"
            value="₹1,200"
            icon={TrendingUp}
            trend={{ value: 15.3, isPositive: true }}
            color="#0077B6"
          />
        </div>

        {/* Recent Requests Table */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Requests</CardTitle>
            <Button 
              variant="outline" 
              onClick={() => navigate('/individual/requests')}
            >
              View All
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Request ID</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Material</TableHead>
                  <TableHead>Weight</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Earnings</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentRequests.map((request) => (
                  <TableRow key={request.id}>
                    <TableCell>{request.id}</TableCell>
                    <TableCell>{new Date(request.date).toLocaleDateString()}</TableCell>
                    <TableCell>{request.material}</TableCell>
                    <TableCell>{request.weight}</TableCell>
                    <TableCell>{getStatusBadge(request.status)}</TableCell>
                    <TableCell className="text-right">{request.earnings}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}