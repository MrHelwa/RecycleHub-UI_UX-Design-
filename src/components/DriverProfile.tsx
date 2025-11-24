import { useState } from 'react';
import { User, Mail, Phone, MapPin, Truck, Calendar, Star, Edit, Save, X, FileText } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { toast } from 'sonner@2.0.3';
import DashboardLayout from './DashboardLayout';
import StatCard from './StatCard';

export default function DriverProfile() {
  const [isEditing, setIsEditing] = useState(false);
  
  // Mock driver data
  const [profileData, setProfileData] = useState({
    name: 'Rajesh Kumar',
    email: 'rajesh.kumar@recyclehub.com',
    phone: '+91 98765 43210',
    address: '42, Green Valley Apartments, Andheri East, Mumbai 400069',
    licenseNumber: 'MH12 20220045678',
    vehicleType: 'Mini Truck',
    vehicleRegistration: 'MH 12 AB 1234',
    vehicleCapacity: '500 kg',
    joinedDate: '2024-03-15',
    bio: 'Experienced driver with 5+ years in logistics. Committed to timely pickups and excellent customer service.',
  });

  const [editData, setEditData] = useState(profileData);

  const stats = {
    totalPickups: 342,
    rating: 4.8,
    completionRate: 98.5,
    totalEarnings: 45650,
  };

  const handleEdit = () => {
    setIsEditing(true);
    setEditData(profileData);
  };

  const handleSave = () => {
    setProfileData(editData);
    setIsEditing(false);
    toast.success('Profile updated successfully!');
  };

  const handleCancel = () => {
    setEditData(profileData);
    setIsEditing(false);
  };

  return (
    <DashboardLayout userRole="driver" userName={profileData.name}>
      <div className="space-y-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl text-[#212529] mb-2">Driver Profile</h1>
            <p className="text-gray-600">View and manage your profile information</p>
          </div>
          {!isEditing && (
            <Button onClick={handleEdit} className="bg-[#2D6A4F] hover:bg-[#2D6A4F]/90">
              <Edit className="w-4 h-4 mr-2" />
              Edit Profile
            </Button>
          )}
        </div>

        {/* Performance Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Total Pickups"
            value={stats.totalPickups.toString()}
            icon={Truck}
            color="#2D6A4F"
          />
          <StatCard
            title="Rating"
            value={stats.rating.toString()}
            icon={Star}
            color="#FFA500"
          />
          <StatCard
            title="Completion Rate"
            value={`${stats.completionRate}%`}
            icon={FileText}
            color="#10B981"
          />
          <StatCard
            title="Total Earnings"
            value={`₹${stats.totalEarnings.toLocaleString()}`}
            icon={Calendar}
            color="#0077B6"
          />
        </div>

        {/* Personal Information */}
        <Card>
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name *</Label>
                {isEditing ? (
                  <Input
                    id="name"
                    value={editData.name}
                    onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                  />
                ) : (
                  <div className="flex items-center gap-2 p-3 bg-[#F8F9FA] rounded-lg">
                    <User className="w-4 h-4 text-gray-400" />
                    <p>{profileData.name}</p>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address *</Label>
                {isEditing ? (
                  <Input
                    id="email"
                    type="email"
                    value={editData.email}
                    onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                  />
                ) : (
                  <div className="flex items-center gap-2 p-3 bg-[#F8F9FA] rounded-lg">
                    <Mail className="w-4 h-4 text-gray-400" />
                    <p>{profileData.email}</p>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                {isEditing ? (
                  <Input
                    id="phone"
                    value={editData.phone}
                    onChange={(e) => setEditData({ ...editData, phone: e.target.value })}
                  />
                ) : (
                  <div className="flex items-center gap-2 p-3 bg-[#F8F9FA] rounded-lg">
                    <Phone className="w-4 h-4 text-gray-400" />
                    <p>{profileData.phone}</p>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="license">Driver's License Number *</Label>
                {isEditing ? (
                  <Input
                    id="license"
                    value={editData.licenseNumber}
                    onChange={(e) => setEditData({ ...editData, licenseNumber: e.target.value })}
                  />
                ) : (
                  <div className="flex items-center gap-2 p-3 bg-[#F8F9FA] rounded-lg">
                    <FileText className="w-4 h-4 text-gray-400" />
                    <p>{profileData.licenseNumber}</p>
                  </div>
                )}
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="address">Address *</Label>
                {isEditing ? (
                  <Textarea
                    id="address"
                    value={editData.address}
                    onChange={(e) => setEditData({ ...editData, address: e.target.value })}
                    rows={2}
                  />
                ) : (
                  <div className="flex items-start gap-2 p-3 bg-[#F8F9FA] rounded-lg">
                    <MapPin className="w-4 h-4 text-gray-400 mt-0.5" />
                    <p>{profileData.address}</p>
                  </div>
                )}
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="bio">Bio</Label>
                {isEditing ? (
                  <Textarea
                    id="bio"
                    value={editData.bio}
                    onChange={(e) => setEditData({ ...editData, bio: e.target.value })}
                    rows={3}
                  />
                ) : (
                  <div className="p-3 bg-[#F8F9FA] rounded-lg">
                    <p>{profileData.bio}</p>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Vehicle Information */}
        <Card>
          <CardHeader>
            <CardTitle>Vehicle Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="vehicleType">Vehicle Type *</Label>
                {isEditing ? (
                  <Input
                    id="vehicleType"
                    value={editData.vehicleType}
                    onChange={(e) => setEditData({ ...editData, vehicleType: e.target.value })}
                  />
                ) : (
                  <div className="flex items-center gap-2 p-3 bg-[#F8F9FA] rounded-lg">
                    <Truck className="w-4 h-4 text-gray-400" />
                    <p>{profileData.vehicleType}</p>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="vehicleReg">Vehicle Registration *</Label>
                {isEditing ? (
                  <Input
                    id="vehicleReg"
                    value={editData.vehicleRegistration}
                    onChange={(e) => setEditData({ ...editData, vehicleRegistration: e.target.value })}
                  />
                ) : (
                  <div className="flex items-center gap-2 p-3 bg-[#F8F9FA] rounded-lg">
                    <FileText className="w-4 h-4 text-gray-400" />
                    <p>{profileData.vehicleRegistration}</p>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="capacity">Vehicle Capacity *</Label>
                {isEditing ? (
                  <Input
                    id="capacity"
                    value={editData.vehicleCapacity}
                    onChange={(e) => setEditData({ ...editData, vehicleCapacity: e.target.value })}
                  />
                ) : (
                  <div className="flex items-center gap-2 p-3 bg-[#F8F9FA] rounded-lg">
                    <Truck className="w-4 h-4 text-gray-400" />
                    <p>{profileData.vehicleCapacity}</p>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="joinedDate">Member Since</Label>
                <div className="flex items-center gap-2 p-3 bg-[#F8F9FA] rounded-lg">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <p>{new Date(profileData.joinedDate).toLocaleDateString('en-IN', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Certifications & Documents */}
        <Card>
          <CardHeader>
            <CardTitle>Certifications & Documents</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-4 bg-[#F8F9FA] rounded-lg">
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-[#2D6A4F]" />
                  <div>
                    <p>Driver's License</p>
                    <p className="text-sm text-gray-600">Expires: 2028-03-15</p>
                  </div>
                </div>
                <Badge className="bg-green-100 text-green-700 border-green-200">Verified</Badge>
              </div>

              <div className="flex items-center justify-between p-4 bg-[#F8F9FA] rounded-lg">
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-[#2D6A4F]" />
                  <div>
                    <p>Vehicle Registration</p>
                    <p className="text-sm text-gray-600">Expires: 2026-12-31</p>
                  </div>
                </div>
                <Badge className="bg-green-100 text-green-700 border-green-200">Verified</Badge>
              </div>

              <div className="flex items-center justify-between p-4 bg-[#F8F9FA] rounded-lg">
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-[#2D6A4F]" />
                  <div>
                    <p>Insurance Certificate</p>
                    <p className="text-sm text-gray-600">Expires: 2025-06-30</p>
                  </div>
                </div>
                <Badge className="bg-green-100 text-green-700 border-green-200">Verified</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons (when editing) */}
        {isEditing && (
          <div className="flex gap-4">
            <Button 
              variant="outline" 
              className="flex-1"
              onClick={handleCancel}
            >
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
            <Button 
              className="flex-1 bg-[#2D6A4F] hover:bg-[#2D6A4F]/90"
              onClick={handleSave}
            >
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </Button>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
