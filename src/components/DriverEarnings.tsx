import { Download } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import DashboardLayout from './DashboardLayout';
import StatCard from './StatCard';
import { Wallet } from 'lucide-react';

export default function DriverEarnings() {
  const earningsData = [
    { date: '01 Nov', earnings: 450 },
    { date: '02 Nov', earnings: 520 },
    { date: '03 Nov', earnings: 380 },
    { date: '04 Nov', earnings: 620 },
    { date: '05 Nov', earnings: 480 },
    { date: '06 Nov', earnings: 550 },
    { date: '07 Nov', earnings: 490 },
  ];

  const pickupHistory = [
    { date: '2025-11-02', pickupId: 'REQ104', material: 'Cardboard', weight: '24 kg', amount: '₹360' },
    { date: '2025-11-02', pickupId: 'REQ103', material: 'Plastic Bottles', weight: '14.5 kg', amount: '₹362.50' },
    { date: '2025-11-01', pickupId: 'REQ099', material: 'Electronics', weight: '7 kg', amount: '₹245' },
    { date: '2025-11-01', pickupId: 'REQ098', material: 'Metals', weight: '11 kg', amount: '₹440' },
    { date: '2025-10-31', pickupId: 'REQ095', material: 'Plastic Bottles', weight: '18 kg', amount: '₹450' },
  ];

  return (
    <DashboardLayout userRole="driver" userName="Rajesh Kumar">
      <div className="space-y-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl text-[#212529] mb-2">Earnings</h1>
            <p className="text-gray-600">Track your pickup earnings and payment history</p>
          </div>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Download Statement
          </Button>
        </div>

        {/* Summary Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Today"
            value="₹490"
            icon={Wallet}
            color="#2D6A4F"
          />
          <StatCard
            title="This Week"
            value="₹3,490"
            icon={Wallet}
            trend={{ value: 12.5, isPositive: true }}
            color="#0077B6"
          />
          <StatCard
            title="This Month"
            value="₹15,200"
            icon={Wallet}
            trend={{ value: 18.3, isPositive: true }}
            color="#10B981"
          />
          <StatCard
            title="Total Earnings"
            value="₹45,650"
            icon={Wallet}
            color="#FFA500"
          />
        </div>

        {/* Earnings Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Daily Earnings (Last 7 Days)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={earningsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis dataKey="date" stroke="#6B7280" />
                  <YAxis stroke="#6B7280" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #E5E7EB',
                      borderRadius: '8px',
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="earnings"
                    stroke="#2D6A4F"
                    strokeWidth={3}
                    dot={{ fill: '#2D6A4F', r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Pickup History */}
        <Card>
          <CardHeader>
            <CardTitle>Earnings Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Pickup ID</TableHead>
                  <TableHead>Material</TableHead>
                  <TableHead>Weight</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pickupHistory.map((pickup, index) => (
                  <TableRow key={index}>
                    <TableCell>{new Date(pickup.date).toLocaleDateString()}</TableCell>
                    <TableCell>{pickup.pickupId}</TableCell>
                    <TableCell>{pickup.material}</TableCell>
                    <TableCell>{pickup.weight}</TableCell>
                    <TableCell className="text-right text-[#2D6A4F]">{pickup.amount}</TableCell>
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
