import { useNavigate } from 'react-router-dom';
import { FileText, Truck, Package, IndianRupee, AlertCircle, TrendingUp } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Alert, AlertDescription } from './ui/alert';
import { BarChart, Bar, PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import DashboardLayout from './DashboardLayout';
import StatCard from './StatCard';

export default function AdminDashboard() {
  const navigate = useNavigate();

  const materialsData = [
    { name: 'Plastic', value: 450 },
    { name: 'Paper', value: 680 },
    { name: 'Metal', value: 320 },
    { name: 'Electronics', value: 180 },
  ];

  const statusData = [
    { name: 'Pending', value: 15, color: '#FFA500' },
    { name: 'Approved', value: 25, color: '#0077B6' },
    { name: 'Completed', value: 120, color: '#10B981' },
    { name: 'Rejected', value: 5, color: '#EF4444' },
  ];

  const revenueData = [
    { month: 'Jan', revenue: 45000 },
    { month: 'Feb', revenue: 52000 },
    { month: 'Mar', revenue: 61000 },
    { month: 'Apr', revenue: 58000 },
    { month: 'May', revenue: 75000 },
    { month: 'Jun', revenue: 82000 },
  ];

  const recentActivities = [
    { id: 1, type: 'request', message: 'New pickup request from Priya Sharma', time: '5 min ago' },
    { id: 2, type: 'pickup', message: 'Driver Rajesh completed pickup REQ089', time: '12 min ago' },
    { id: 3, type: 'order', message: 'Factory ABC Industries placed order for 500kg plastic', time: '25 min ago' },
    { id: 4, type: 'payment', message: 'Payment processed for user Amit Patel - ₹450', time: '1 hour ago' },
    { id: 5, type: 'request', message: 'Request REQ090 approved by admin', time: '2 hours ago' },
  ];

  return (
    <DashboardLayout userRole="admin" userName="Admin User">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl text-[#212529] mb-2">Admin Dashboard</h1>
            <p className="text-gray-600">Overview of all platform activities</p>
          </div>
        </div>

        {/* Alert for pending requests */}
        <Alert className="border-orange-200 bg-orange-50">
          <AlertCircle className="w-4 h-4 text-orange-600" />
          <AlertDescription className="text-orange-800">
            You have <span className="font-semibold">8 pending requests</span> that need review.{' '}
            <Button 
              variant="link" 
              className="p-0 h-auto text-orange-600 hover:text-orange-700"
              onClick={() => navigate('/admin/review-requests')}
            >
              Review now
            </Button>
          </AlertDescription>
        </Alert>

        {/* Statistics Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Pending Requests"
            value="8"
            icon={FileText}
            color="#FFA500"
          />
          <StatCard
            title="Today's Pickups"
            value="12"
            icon={Truck}
            trend={{ value: 5.2, isPositive: true }}
            color="#0077B6"
          />
          <StatCard
            title="Current Inventory"
            value="1,630 kg"
            icon={Package}
            color="#2D6A4F"
          />
          <StatCard
            title="Monthly Revenue"
            value="₹82,000"
            icon={IndianRupee}
            trend={{ value: 12.5, isPositive: true }}
            color="#10B981"
          />
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-3 gap-4">
              <Button 
                className="h-auto py-4 bg-[#2D6A4F] hover:bg-[#2D6A4F]/90"
                onClick={() => navigate('/admin/review-requests')}
              >
                <div className="text-center">
                  <FileText className="w-8 h-8 mx-auto mb-2" />
                  <p>Review Requests</p>
                </div>
              </Button>
              <Button 
                className="h-auto py-4 bg-[#0077B6] hover:bg-[#0077B6]/90"
                onClick={() => navigate('/admin/inventory')}
              >
                <div className="text-center">
                  <Package className="w-8 h-8 mx-auto mb-2" />
                  <p>Manage Inventory</p>
                </div>
              </Button>
              <Button 
                className="h-auto py-4 bg-[#FFA500] hover:bg-[#FFA500]/90"
                onClick={() => navigate('/admin/materials')}
              >
                <div className="text-center">
                  <TrendingUp className="w-8 h-8 mx-auto mb-2" />
                  <p>Add Material</p>
                </div>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Charts Section */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Materials Collected */}
          <Card>
            <CardHeader>
              <CardTitle>Materials Collected (kg)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={materialsData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis dataKey="name" stroke="#6B7280" />
                    <YAxis stroke="#6B7280" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'white',
                        border: '1px solid #E5E7EB',
                        borderRadius: '8px',
                      }}
                    />
                    <Bar dataKey="value" fill="#2D6A4F" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Request Status Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Request Status Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={statusData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {statusData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Revenue Trend */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Revenue Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis dataKey="month" stroke="#6B7280" />
                    <YAxis stroke="#6B7280" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'white',
                        border: '1px solid #E5E7EB',
                        borderRadius: '8px',
                      }}
                    />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="revenue"
                      stroke="#2D6A4F"
                      strokeWidth={3}
                      dot={{ fill: '#2D6A4F', r: 5 }}
                      name="Revenue (₹)"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activities */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activities</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-start gap-3 pb-4 border-b last:border-0">
                  <div className={`w-2 h-2 rounded-full mt-2 ${
                    activity.type === 'request' ? 'bg-blue-500' :
                    activity.type === 'pickup' ? 'bg-green-500' :
                    activity.type === 'order' ? 'bg-purple-500' : 'bg-yellow-500'
                  }`} />
                  <div className="flex-1">
                    <p className="text-sm">{activity.message}</p>
                    <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
