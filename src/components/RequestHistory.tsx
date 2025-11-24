import { useState } from 'react';
import { Search, Filter, Grid, List, Eye } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './ui/dialog';
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from './ui/pagination';
import DashboardLayout from './DashboardLayout';
import { ImageWithFallback } from './figma/ImageWithFallback';

export default function RequestHistory() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list');
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const requests = [
    {
      id: 'REQ001',
      date: '2025-10-28',
      material: 'Plastic Bottles',
      icon: '♻️',
      weight: { estimated: '15 kg', actual: '14.5 kg' },
      status: 'completed',
      earnings: '₹362.50',
      driver: 'Rajesh Kumar',
      photos: ['https://images.unsplash.com/photo-1557344252-4d5c9909579c?w=200'],
    },
    {
      id: 'REQ002',
      date: '2025-10-25',
      material: 'Cardboard',
      icon: '📄',
      weight: { estimated: '25 kg', actual: '24 kg' },
      status: 'completed',
      earnings: '₹360',
      driver: 'Amit Singh',
      photos: ['https://images.unsplash.com/photo-1719600804011-3bff3909b183?w=200'],
    },
    {
      id: 'REQ003',
      date: '2025-10-23',
      material: 'Electronics',
      icon: '💻',
      weight: { estimated: '8 kg', actual: '-' },
      status: 'approved',
      earnings: '₹280',
      driver: 'Assigned: Rajesh Kumar',
      photos: ['https://images.unsplash.com/photo-1612965110667-4175024b0dcc?w=200'],
    },
    {
      id: 'REQ004',
      date: '2025-10-20',
      material: 'Metals',
      icon: '🔧',
      weight: { estimated: '12 kg', actual: '-' },
      status: 'pending',
      earnings: '₹480',
      driver: '-',
      photos: ['https://images.unsplash.com/photo-1625662276901-4a7ec44fbeed?w=200'],
    },
    {
      id: 'REQ005',
      date: '2025-10-18',
      material: 'Plastic Bottles',
      icon: '♻️',
      weight: { estimated: '10 kg', actual: '-' },
      status: 'rejected',
      earnings: '-',
      driver: '-',
      photos: ['https://images.unsplash.com/photo-1557344252-4d5c9909579c?w=200'],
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

    return <Badge className={variant.className}>{variant.label}</Badge>;
  };

  const filteredRequests = requests.filter(request => {
    const matchesStatus = statusFilter === 'all' || request.status === statusFilter;
    const matchesSearch = request.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          request.material.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <DashboardLayout userRole="individual" userName="Priya Sharma">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl text-[#212529] mb-2">Request History</h1>
          <p className="text-gray-600">View and manage all your pickup requests</p>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search by ID or material..."
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full md:w-48">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>

              <div className="flex gap-2">
                <Button
                  variant={viewMode === 'list' ? 'default' : 'outline'}
                  size="icon"
                  onClick={() => setViewMode('list')}
                >
                  <List className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'outline'}
                  size="icon"
                  onClick={() => setViewMode('grid')}
                >
                  <Grid className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* List View */}
        {viewMode === 'list' && (
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Request ID</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Material</TableHead>
                    <TableHead>Weight (Est/Actual)</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Driver</TableHead>
                    <TableHead className="text-right">Earnings</TableHead>
                    <TableHead></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredRequests.map((request) => (
                    <TableRow key={request.id}>
                      <TableCell>{request.id}</TableCell>
                      <TableCell>{new Date(request.date).toLocaleDateString()}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <span className="text-xl">{request.icon}</span>
                          <span>{request.material}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        {request.weight.estimated}
                        {request.weight.actual !== '-' && ` / ${request.weight.actual}`}
                      </TableCell>
                      <TableCell>{getStatusBadge(request.status)}</TableCell>
                      <TableCell className="text-sm">{request.driver}</TableCell>
                      <TableCell className="text-right">{request.earnings}</TableCell>
                      <TableCell>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <Eye className="w-4 h-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl">
                            <DialogHeader>
                              <DialogTitle>Request Details - {request.id}</DialogTitle>
                              <DialogDescription>Complete information about this pickup request</DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4">
                              <div className="grid grid-cols-2 gap-4 text-sm">
                                <div>
                                  <p className="text-gray-600">Date Submitted</p>
                                  <p>{new Date(request.date).toLocaleDateString()}</p>
                                </div>
                                <div>
                                  <p className="text-gray-600">Status</p>
                                  {getStatusBadge(request.status)}
                                </div>
                                <div>
                                  <p className="text-gray-600">Material Type</p>
                                  <p className="flex items-center gap-2">
                                    <span className="text-xl">{request.icon}</span>
                                    {request.material}
                                  </p>
                                </div>
                                <div>
                                  <p className="text-gray-600">Estimated Weight</p>
                                  <p>{request.weight.estimated}</p>
                                </div>
                                {request.weight.actual !== '-' && (
                                  <div>
                                    <p className="text-gray-600">Actual Weight</p>
                                    <p>{request.weight.actual}</p>
                                  </div>
                                )}
                                <div>
                                  <p className="text-gray-600">Driver</p>
                                  <p>{request.driver}</p>
                                </div>
                                <div>
                                  <p className="text-gray-600">Earnings</p>
                                  <p className="text-[#2D6A4F]">{request.earnings}</p>
                                </div>
                              </div>
                              <div>
                                <p className="text-gray-600 mb-2">Photos</p>
                                <div className="grid grid-cols-3 gap-2">
                                  {request.photos.map((photo, index) => (
                                    <ImageWithFallback
                                      key={index}
                                      src={photo}
                                      alt={`Material photo ${index + 1}`}
                                      className="w-full h-32 object-cover rounded"
                                    />
                                  ))}
                                </div>
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        )}

        {/* Grid View */}
        {viewMode === 'grid' && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRequests.map((request) => (
              <Card key={request.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <p className="text-sm text-gray-600">Request ID</p>
                      <p>{request.id}</p>
                    </div>
                    {getStatusBadge(request.status)}
                  </div>

                  <div className="aspect-video bg-gray-100 rounded-lg mb-4 overflow-hidden">
                    <ImageWithFallback
                      src={request.photos[0]}
                      alt={request.material}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="space-y-2 text-sm mb-4">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{request.icon}</span>
                      <span>{request.material}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Date:</span>
                      <span>{new Date(request.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Weight:</span>
                      <span>{request.weight.estimated}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Earnings:</span>
                      <span className="text-[#2D6A4F]">{request.earnings}</span>
                    </div>
                  </div>

                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" className="w-full">
                        <Eye className="w-4 h-4 mr-2" />
                        View Details
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                      <DialogHeader>
                        <DialogTitle>Request Details - {request.id}</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-gray-600">Material</p>
                            <p>{request.material}</p>
                          </div>
                          <div>
                            <p className="text-gray-600">Status</p>
                            {getStatusBadge(request.status)}
                          </div>
                          <div>
                            <p className="text-gray-600">Weight</p>
                            <p>{request.weight.estimated}</p>
                          </div>
                          <div>
                            <p className="text-gray-600">Earnings</p>
                            <p className="text-[#2D6A4F]">{request.earnings}</p>
                          </div>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Pagination */}
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious href="#" />
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#" isActive>1</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#">2</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#">3</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationNext href="#" />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </DashboardLayout>
  );
}
