import { useState } from 'react';
import { Search, Filter, Star, Truck, Phone, MapPin, Mail, MoreVertical, UserPlus, Eye, Edit } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import { Label } from './ui/label';
import { toast } from 'sonner@2.0.3';
import DashboardLayout from './DashboardLayout';
import StatCard from './StatCard';

export default function AdminDrivers() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedDriver, setSelectedDriver] = useState<any>(null);
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false);

  // Mock drivers data
  const allDrivers = [
    {
      id: 'D001',
      name: 'Rajesh Kumar',
      email: 'rajesh.kumar@recyclehub.com',
      phone: '+91 98765 43210',
      location: 'Andheri East, Mumbai',
      vehicleType: 'Mini Truck',
      vehicleNumber: 'MH 12 AB 1234',
      rating: 4.8,
      totalPickups: 342,
      completedToday: 3,
      totalEarnings: 45650,
      status: 'active',
      joinedDate: '2024-03-15',
      license: 'MH12 20220045678',
    },
    {
      id: 'D002',
      name: 'Amit Singh',
      email: 'amit.singh@recyclehub.com',
      phone: '+91 98765 43211',
      location: 'Bandra West, Mumbai',
      vehicleType: 'Pickup Van',
      vehicleNumber: 'MH 01 CD 5678',
      rating: 4.9,
      totalPickups: 285,
      completedToday: 2,
      totalEarnings: 38200,
      status: 'active',
      joinedDate: '2024-04-20',
      license: 'MH01 20210034567',
    },
    {
      id: 'D003',
      name: 'Vijay Sharma',
      email: 'vijay.sharma@recyclehub.com',
      phone: '+91 98765 43212',
      location: 'Dadar, Mumbai',
      vehicleType: 'Mini Truck',
      vehicleNumber: 'MH 03 EF 9012',
      rating: 4.7,
      totalPickups: 410,
      completedToday: 4,
      totalEarnings: 52800,
      status: 'active',
      joinedDate: '2024-02-10',
      license: 'MH03 20190012345',
    },
    {
      id: 'D004',
      name: 'Suresh Patel',
      email: 'suresh.patel@recyclehub.com',
      phone: '+91 98765 43213',
      location: 'Goregaon, Mumbai',
      vehicleType: 'Small Truck',
      vehicleNumber: 'MH 04 GH 3456',
      rating: 4.6,
      totalPickups: 198,
      completedToday: 0,
      totalEarnings: 26400,
      status: 'inactive',
      joinedDate: '2024-06-05',
      license: 'MH04 20220067890',
    },
    {
      id: 'D005',
      name: 'Karan Malhotra',
      email: 'karan.malhotra@recyclehub.com',
      phone: '+91 98765 43214',
      location: 'Powai, Mumbai',
      vehicleType: 'Pickup Van',
      vehicleNumber: 'MH 02 IJ 7890',
      rating: 4.5,
      totalPickups: 156,
      completedToday: 1,
      totalEarnings: 19800,
      status: 'on-leave',
      joinedDate: '2024-07-12',
      license: 'MH02 20230045678',
    },
  ];

  // Filter drivers
  const filteredDrivers = allDrivers.filter(driver => {
    const matchesSearch = driver.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         driver.phone.includes(searchQuery) ||
                         driver.vehicleNumber.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || driver.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    const variants: Record<string, string> = {
      active: 'bg-green-100 text-green-700 border-green-200',
      inactive: 'bg-gray-100 text-gray-700 border-gray-200',
      'on-leave': 'bg-yellow-100 text-yellow-700 border-yellow-200',
    };
    return <Badge className={variants[status]}>{status.replace('-', ' ')}</Badge>;
  };

  const stats = {
    total: allDrivers.length,
    active: allDrivers.filter(d => d.status === 'active').length,
    onDuty: allDrivers.filter(d => d.completedToday > 0).length,
    avgRating: (allDrivers.reduce((sum, d) => sum + d.rating, 0) / allDrivers.length).toFixed(1),
  };

  const handleViewDetails = (driver: any) => {
    setSelectedDriver(driver);
    setDetailsDialogOpen(true);
  };

  return (
    <DashboardLayout userRole="admin" userName="Admin User">
      <div className="space-y-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl text-[#212529] mb-2">Manage Drivers</h1>
            <p className="text-gray-600">View and manage all registered drivers</p>
          </div>
          <Button className="bg-[#2D6A4F] hover:bg-[#2D6A4F]/90">
            <UserPlus className="w-4 h-4 mr-2" />
            Add New Driver
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Total Drivers"
            value={stats.total.toString()}
            icon={Truck}
            color="#2D6A4F"
          />
          <StatCard
            title="Active Drivers"
            value={stats.active.toString()}
            icon={Truck}
            color="#10B981"
          />
          <StatCard
            title="On Duty Today"
            value={stats.onDuty.toString()}
            icon={Truck}
            color="#0077B6"
          />
          <StatCard
            title="Average Rating"
            value={stats.avgRating}
            icon={Star}
            color="#FFA500"
          />
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="p-4">
            <div className="grid md:grid-cols-3 gap-4">
              <div className="relative md:col-span-2">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search by name, phone, or vehicle number..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                  <SelectItem value="on-leave">On Leave</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Drivers Table */}
        <Card>
          <CardHeader>
            <CardTitle>All Drivers ({filteredDrivers.length})</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Driver</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead>Vehicle</TableHead>
                  <TableHead>Rating</TableHead>
                  <TableHead>Pickups</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredDrivers.map((driver) => (
                  <TableRow key={driver.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#2D6A4F] rounded-full flex items-center justify-center text-white flex-shrink-0">
                          {driver.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <p>{driver.name}</p>
                          <p className="text-sm text-gray-600">{driver.id}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1 text-sm">
                        <div className="flex items-center gap-1">
                          <Phone className="w-3 h-3 text-gray-400" />
                          <span>{driver.phone}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-gray-400" />
                          <span className="text-gray-600">{driver.location}</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="text-sm">{driver.vehicleType}</p>
                        <p className="text-sm text-gray-600">{driver.vehicleNumber}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span>{driver.rating}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p>{driver.totalPickups} total</p>
                        <p className="text-sm text-gray-600">{driver.completedToday} today</p>
                      </div>
                    </TableCell>
                    <TableCell>{getStatusBadge(driver.status)}</TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleViewDetails(driver)}>
                            <Eye className="w-4 h-4 mr-2" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Edit className="w-4 h-4 mr-2" />
                            Edit Profile
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Phone className="w-4 h-4 mr-2" />
                            Call Driver
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Driver Details Dialog */}
        <Dialog open={detailsDialogOpen} onOpenChange={setDetailsDialogOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Driver Details - {selectedDriver?.name}</DialogTitle>
              <DialogDescription>Complete information about this driver</DialogDescription>
            </DialogHeader>
            {selectedDriver && (
              <div className="space-y-6">
                {/* Performance Stats */}
                <div className="grid grid-cols-3 gap-4">
                  <Card>
                    <CardContent className="p-4 text-center">
                      <p className="text-2xl text-[#2D6A4F] mb-1">{selectedDriver.totalPickups}</p>
                      <p className="text-sm text-gray-600">Total Pickups</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <p className="text-2xl text-[#0077B6] mb-1">{selectedDriver.rating}</p>
                      <p className="text-sm text-gray-600">Rating</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <p className="text-2xl text-[#10B981] mb-1">₹{selectedDriver.totalEarnings.toLocaleString()}</p>
                      <p className="text-sm text-gray-600">Total Earnings</p>
                    </CardContent>
                  </Card>
                </div>

                {/* Driver Info */}
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <Label>Email</Label>
                    <p className="mt-1">{selectedDriver.email}</p>
                  </div>
                  <div>
                    <Label>Phone</Label>
                    <p className="mt-1">{selectedDriver.phone}</p>
                  </div>
                  <div>
                    <Label>Location</Label>
                    <p className="mt-1">{selectedDriver.location}</p>
                  </div>
                  <div>
                    <Label>License Number</Label>
                    <p className="mt-1">{selectedDriver.license}</p>
                  </div>
                  <div>
                    <Label>Vehicle Type</Label>
                    <p className="mt-1">{selectedDriver.vehicleType}</p>
                  </div>
                  <div>
                    <Label>Vehicle Number</Label>
                    <p className="mt-1">{selectedDriver.vehicleNumber}</p>
                  </div>
                  <div>
                    <Label>Status</Label>
                    <div className="mt-1">{getStatusBadge(selectedDriver.status)}</div>
                  </div>
                  <div>
                    <Label>Joined Date</Label>
                    <p className="mt-1">{new Date(selectedDriver.joinedDate).toLocaleDateString()}</p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1">
                    <Phone className="w-4 h-4 mr-2" />
                    Call Driver
                  </Button>
                  <Button variant="outline" className="flex-1">
                    <Mail className="w-4 h-4 mr-2" />
                    Send Email
                  </Button>
                  <Button className="flex-1 bg-[#2D6A4F] hover:bg-[#2D6A4F]/90">
                    <Edit className="w-4 h-4 mr-2" />
                    Edit Profile
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
}
