import { useState } from 'react';
import { Download, Calendar, TrendingUp, Package, Users, IndianRupee, FileText, BarChart3 } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import DashboardLayout from './DashboardLayout';
import StatCard from './StatCard';

export default function AdminReports() {
  const [dateRange, setDateRange] = useState('this-month');

  // Mock data for reports
  const monthlyRevenue = [
    { month: 'Jan', revenue: 45000, expenses: 28000, profit: 17000 },
    { month: 'Feb', revenue: 52000, expenses: 31000, profit: 21000 },
    { month: 'Mar', revenue: 61000, expenses: 35000, profit: 26000 },
    { month: 'Apr', revenue: 58000, expenses: 33000, profit: 25000 },
    { month: 'May', revenue: 75000, expenses: 42000, profit: 33000 },
    { month: 'Jun', revenue: 82000, expenses: 45000, profit: 37000 },
  ];

  const materialCollection = [
    { material: 'Plastic', collected: 4500, sold: 4200, revenue: 147000 },
    { material: 'Paper', collected: 6800, sold: 6500, revenue: 117000 },
    { material: 'Cardboard', collected: 3200, sold: 3000, revenue: 66000 },
    { material: 'Electronics', collected: 1800, sold: 1700, revenue: 81600 },
    { material: 'Metals', collected: 2400, sold: 2300, revenue: 126500 },
    { material: 'Glass', collected: 1500, sold: 1400, revenue: 21000 },
  ];

  const driverPerformance = [
    { name: 'Rajesh Kumar', pickups: 342, rating: 4.8, earnings: 45650, efficiency: 98 },
    { name: 'Vijay Sharma', pickups: 410, rating: 4.7, earnings: 52800, efficiency: 96 },
    { name: 'Amit Singh', pickups: 285, rating: 4.9, earnings: 38200, efficiency: 99 },
    { name: 'Suresh Patel', pickups: 198, rating: 4.6, earnings: 26400, efficiency: 94 },
    { name: 'Karan Malhotra', pickups: 156, rating: 4.5, earnings: 19800, efficiency: 92 },
  ];

  const requestStatusData = [
    { name: 'Completed', value: 1240, color: '#10B981' },
    { name: 'Pending', value: 85, color: '#FFA500' },
    { name: 'In Progress', value: 145, color: '#0077B6' },
    { name: 'Rejected', value: 32, color: '#EF4444' },
  ];

  const userGrowth = [
    { month: 'Jan', individuals: 120, drivers: 8, factories: 3 },
    { month: 'Feb', individuals: 145, drivers: 10, factories: 4 },
    { month: 'Mar', individuals: 180, drivers: 12, factories: 5 },
    { month: 'Apr', individuals: 220, drivers: 13, factories: 6 },
    { month: 'May', individuals: 275, drivers: 15, factories: 7 },
    { month: 'Jun', individuals: 340, drivers: 17, factories: 8 },
  ];

  const topCustomers = [
    { name: 'ABC Industries', orders: 45, amount: 442500, material: 'Plastic' },
    { name: 'Green Manufacturing', orders: 38, amount: 380000, material: 'Mixed' },
    { name: 'EcoPlast Ltd', orders: 32, amount: 336000, material: 'Plastic' },
    { name: 'RecycleTech', orders: 28, amount: 294000, material: 'Electronics' },
    { name: 'Paper Mills Co', orders: 25, amount: 262500, material: 'Paper' },
  ];

  const summaryStats = {
    totalRevenue: 82000,
    totalOrders: 1502,
    totalWeight: 24200,
    activeUsers: 365,
  };

  return (
    <DashboardLayout userRole="admin" userName="Admin User">
      <div className="space-y-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl text-[#212529] mb-2">Reports & Analytics</h1>
            <p className="text-gray-600">Comprehensive business insights and performance metrics</p>
          </div>
          <div className="flex gap-2">
            <Select value={dateRange} onValueChange={setDateRange}>
              <SelectTrigger className="w-40">
                <Calendar className="w-4 h-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="today">Today</SelectItem>
                <SelectItem value="this-week">This Week</SelectItem>
                <SelectItem value="this-month">This Month</SelectItem>
                <SelectItem value="last-month">Last Month</SelectItem>
                <SelectItem value="this-year">This Year</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Total Revenue"
            value={`₹${summaryStats.totalRevenue.toLocaleString()}`}
            icon={IndianRupee}
            trend={{ value: 12.5, isPositive: true }}
            color="#2D6A4F"
          />
          <StatCard
            title="Total Orders"
            value={summaryStats.totalOrders.toString()}
            icon={FileText}
            trend={{ value: 8.3, isPositive: true }}
            color="#0077B6"
          />
          <StatCard
            title="Materials Collected"
            value={`${summaryStats.totalWeight} kg`}
            icon={Package}
            trend={{ value: 15.2, isPositive: true }}
            color="#10B981"
          />
          <StatCard
            title="Active Users"
            value={summaryStats.activeUsers.toString()}
            icon={Users}
            trend={{ value: 22.8, isPositive: true }}
            color="#FFA500"
          />
        </div>

        {/* Tabs for Different Reports */}
        <Tabs defaultValue="financial" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="financial">Financial</TabsTrigger>
            <TabsTrigger value="materials">Materials</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
          </TabsList>

          {/* Financial Report */}
          <TabsContent value="financial" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Revenue vs Profit Trend</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={monthlyRevenue}>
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
                        <Line type="monotone" dataKey="revenue" stroke="#2D6A4F" strokeWidth={3} name="Revenue" />
                        <Line type="monotone" dataKey="profit" stroke="#10B981" strokeWidth={3} name="Profit" />
                        <Line type="monotone" dataKey="expenses" stroke="#EF4444" strokeWidth={2} strokeDasharray="5 5" name="Expenses" />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Top Factory Customers</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {topCustomers.map((customer, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-[#F8F9FA] rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-[#2D6A4F] rounded-full flex items-center justify-center text-white text-sm">
                            {index + 1}
                          </div>
                          <div>
                            <p>{customer.name}</p>
                            <p className="text-sm text-gray-600">{customer.orders} orders</p>
                          </div>
                        </div>
                        <p className="text-[#2D6A4F]">₹{customer.amount.toLocaleString()}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Monthly Financial Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Month</TableHead>
                      <TableHead className="text-right">Revenue</TableHead>
                      <TableHead className="text-right">Expenses</TableHead>
                      <TableHead className="text-right">Profit</TableHead>
                      <TableHead className="text-right">Margin</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {monthlyRevenue.map((row) => (
                      <TableRow key={row.month}>
                        <TableCell>{row.month}</TableCell>
                        <TableCell className="text-right">₹{row.revenue.toLocaleString()}</TableCell>
                        <TableCell className="text-right">₹{row.expenses.toLocaleString()}</TableCell>
                        <TableCell className="text-right text-[#2D6A4F]">₹{row.profit.toLocaleString()}</TableCell>
                        <TableCell className="text-right">{((row.profit / row.revenue) * 100).toFixed(1)}%</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Materials Report */}
          <TabsContent value="materials" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Material Collection by Type</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={materialCollection}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                        <XAxis dataKey="material" stroke="#6B7280" />
                        <YAxis stroke="#6B7280" />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: 'white',
                            border: '1px solid #E5E7EB',
                            borderRadius: '8px',
                          }}
                        />
                        <Legend />
                        <Bar dataKey="collected" fill="#2D6A4F" radius={[8, 8, 0, 0]} name="Collected (kg)" />
                        <Bar dataKey="sold" fill="#0077B6" radius={[8, 8, 0, 0]} name="Sold (kg)" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Request Status Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={requestStatusData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                          outerRadius={100}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {requestStatusData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Material Collection Details</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Material Type</TableHead>
                      <TableHead className="text-right">Collected (kg)</TableHead>
                      <TableHead className="text-right">Sold (kg)</TableHead>
                      <TableHead className="text-right">Inventory (kg)</TableHead>
                      <TableHead className="text-right">Revenue</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {materialCollection.map((row) => (
                      <TableRow key={row.material}>
                        <TableCell>{row.material}</TableCell>
                        <TableCell className="text-right">{row.collected.toLocaleString()}</TableCell>
                        <TableCell className="text-right">{row.sold.toLocaleString()}</TableCell>
                        <TableCell className="text-right">{(row.collected - row.sold).toLocaleString()}</TableCell>
                        <TableCell className="text-right text-[#2D6A4F]">₹{row.revenue.toLocaleString()}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Performance Report */}
          <TabsContent value="performance" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Driver Performance Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Driver Name</TableHead>
                      <TableHead className="text-right">Total Pickups</TableHead>
                      <TableHead className="text-right">Rating</TableHead>
                      <TableHead className="text-right">Earnings</TableHead>
                      <TableHead className="text-right">Efficiency</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {driverPerformance.map((driver, index) => (
                      <TableRow key={index}>
                        <TableCell>{driver.name}</TableCell>
                        <TableCell className="text-right">{driver.pickups}</TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-1">
                            <span>{driver.rating}</span>
                            <span className="text-yellow-400">★</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-right text-[#2D6A4F]">₹{driver.earnings.toLocaleString()}</TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-2">
                            <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-[#10B981]" 
                                style={{ width: `${driver.efficiency}%` }}
                              />
                            </div>
                            <span className="text-sm">{driver.efficiency}%</span>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            <div className="grid lg:grid-cols-3 gap-6">
              <Card className="bg-gradient-to-br from-[#2D6A4F] to-[#1e4d37] text-white">
                <CardContent className="p-6 text-center">
                  <TrendingUp className="w-12 h-12 mx-auto mb-3 opacity-80" />
                  <p className="text-3xl mb-2">96.5%</p>
                  <p className="text-sm opacity-90">Average Efficiency</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-[#0077B6] to-[#005a8c] text-white">
                <CardContent className="p-6 text-center">
                  <BarChart3 className="w-12 h-12 mx-auto mb-3 opacity-80" />
                  <p className="text-3xl mb-2">1,391</p>
                  <p className="text-sm opacity-90">Total Pickups</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-[#10B981] to-[#059669] text-white">
                <CardContent className="p-6 text-center">
                  <IndianRupee className="w-12 h-12 mx-auto mb-3 opacity-80" />
                  <p className="text-3xl mb-2">₹1.83L</p>
                  <p className="text-sm opacity-90">Total Driver Earnings</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Users Report */}
          <TabsContent value="users" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>User Growth Trend</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={userGrowth}>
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
                      <Line type="monotone" dataKey="individuals" stroke="#2D6A4F" strokeWidth={3} name="Individuals" />
                      <Line type="monotone" dataKey="drivers" stroke="#0077B6" strokeWidth={3} name="Drivers" />
                      <Line type="monotone" dataKey="factories" stroke="#FFA500" strokeWidth={3} name="Factories" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Individuals</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Total Users</span>
                      <span>340</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Active This Month</span>
                      <span className="text-[#2D6A4F]">285</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">New This Month</span>
                      <span className="text-[#10B981]">+65</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Avg Requests/User</span>
                      <span>4.2</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Drivers</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Total Drivers</span>
                      <span>17</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Active Today</span>
                      <span className="text-[#2D6A4F]">13</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">New This Month</span>
                      <span className="text-[#10B981]">+2</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Avg Rating</span>
                      <span>4.7 ★</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Factories</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Total Factories</span>
                      <span>8</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Active This Month</span>
                      <span className="text-[#2D6A4F]">7</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">New This Month</span>
                      <span className="text-[#10B981]">+1</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Avg Order Value</span>
                      <span>₹9,850</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
