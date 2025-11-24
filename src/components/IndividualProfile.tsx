import { useState } from 'react';
import { User, Mail, Phone, MapPin, Calendar, Edit, Save, X, Leaf, Award, Wallet } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Switch } from './ui/switch';
import { toast } from 'sonner@2.0.3';
import DashboardLayout from './DashboardLayout';
import StatCard from './StatCard';

export default function IndividualProfile() {
  const [isEditing, setIsEditing] = useState(false);
  
  // Mock user data
  const [profileData, setProfileData] = useState({
    name: 'Priya Sharma',
    email: 'priya.sharma@email.com',
    phone: '+91 98765 43210',
    address: 'Flat 201, Green Apartments, Andheri West, Mumbai 400058',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400058',
    joinedDate: '2024-06-15',
    bio: 'Passionate about environmental conservation and sustainable living. Regular contributor to RecycleHub.',
  });

  const [preferences, setPreferences] = useState({
    emailNotifications: true,
    smsNotifications: false,
    pickupReminders: true,
    marketingEmails: false,
  });

  const [editData, setEditData] = useState(profileData);

  const stats = {
    totalRequests: 28,
    completedPickups: 24,
    totalEarnings: 6195,
    impactScore: 850,
  };

  const achievements = [
    { title: 'First Pickup', description: 'Completed your first recycling pickup', date: '2024-06-18', icon: '🎉' },
    { title: 'Green Warrior', description: 'Recycled over 100kg of materials', date: '2024-08-22', icon: '🌱' },
    { title: 'Top Contributor', description: 'Top 10% contributor this month', date: '2024-10-15', icon: '⭐' },
    { title: 'Eco Champion', description: '6 months of active recycling', date: '2024-12-15', icon: '🏆' },
  ];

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
    <DashboardLayout userRole="individual" userName={profileData.name}>
      <div className="space-y-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl text-[#212529] mb-2">My Profile</h1>
            <p className="text-gray-600">Manage your account information and preferences</p>
          </div>
          {!isEditing && (
            <Button onClick={handleEdit} className="bg-[#2D6A4F] hover:bg-[#2D6A4F]/90">
              <Edit className="w-4 h-4 mr-2" />
              Edit Profile
            </Button>
          )}
        </div>

        {/* Stats Overview */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Total Requests"
            value={stats.totalRequests.toString()}
            icon={Leaf}
            color="#2D6A4F"
          />
          <StatCard
            title="Completed Pickups"
            value={stats.completedPickups.toString()}
            icon={Award}
            color="#10B981"
          />
          <StatCard
            title="Total Earnings"
            value={`₹${stats.totalEarnings.toLocaleString()}`}
            icon={Wallet}
            color="#0077B6"
          />
          <StatCard
            title="Impact Score"
            value={stats.impactScore.toString()}
            icon={Leaf}
            color="#FFA500"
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

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="address">Complete Address *</Label>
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

              <div className="space-y-2">
                <Label htmlFor="city">City *</Label>
                {isEditing ? (
                  <Input
                    id="city"
                    value={editData.city}
                    onChange={(e) => setEditData({ ...editData, city: e.target.value })}
                  />
                ) : (
                  <div className="p-3 bg-[#F8F9FA] rounded-lg">
                    <p>{profileData.city}</p>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="state">State *</Label>
                {isEditing ? (
                  <Input
                    id="state"
                    value={editData.state}
                    onChange={(e) => setEditData({ ...editData, state: e.target.value })}
                  />
                ) : (
                  <div className="p-3 bg-[#F8F9FA] rounded-lg">
                    <p>{profileData.state}</p>
                  </div>
                )}
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="bio">About You</Label>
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

        {/* Notification Preferences */}
        <Card>
          <CardHeader>
            <CardTitle>Notification Preferences</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-[#F8F9FA] rounded-lg">
                <div>
                  <p>Email Notifications</p>
                  <p className="text-sm text-gray-600">Receive updates about your pickups via email</p>
                </div>
                <Switch
                  checked={preferences.emailNotifications}
                  onCheckedChange={(checked) => 
                    setPreferences({ ...preferences, emailNotifications: checked })
                  }
                />
              </div>

              <div className="flex items-center justify-between p-4 bg-[#F8F9FA] rounded-lg">
                <div>
                  <p>SMS Notifications</p>
                  <p className="text-sm text-gray-600">Get text messages for important updates</p>
                </div>
                <Switch
                  checked={preferences.smsNotifications}
                  onCheckedChange={(checked) => 
                    setPreferences({ ...preferences, smsNotifications: checked })
                  }
                />
              </div>

              <div className="flex items-center justify-between p-4 bg-[#F8F9FA] rounded-lg">
                <div>
                  <p>Pickup Reminders</p>
                  <p className="text-sm text-gray-600">Reminders 1 hour before scheduled pickup</p>
                </div>
                <Switch
                  checked={preferences.pickupReminders}
                  onCheckedChange={(checked) => 
                    setPreferences({ ...preferences, pickupReminders: checked })
                  }
                />
              </div>

              <div className="flex items-center justify-between p-4 bg-[#F8F9FA] rounded-lg">
                <div>
                  <p>Marketing Emails</p>
                  <p className="text-sm text-gray-600">Tips, news, and special offers</p>
                </div>
                <Switch
                  checked={preferences.marketingEmails}
                  onCheckedChange={(checked) => 
                    setPreferences({ ...preferences, marketingEmails: checked })
                  }
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Achievements */}
        <Card>
          <CardHeader>
            <CardTitle>Achievements & Badges</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-2 gap-4">
              {achievements.map((achievement, index) => (
                <div key={index} className="flex items-start gap-4 p-4 bg-[#F8F9FA] rounded-lg">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-2xl flex-shrink-0">
                    {achievement.icon}
                  </div>
                  <div className="flex-1">
                    <p className="mb-1">{achievement.title}</p>
                    <p className="text-sm text-gray-600 mb-2">{achievement.description}</p>
                    <p className="text-xs text-gray-500">
                      Earned on {new Date(achievement.date).toLocaleDateString()}
                    </p>
                  </div>
                  <Badge className="bg-green-100 text-green-700 border-green-200 flex-shrink-0">
                    Unlocked
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Environmental Impact */}
        <Card className="bg-gradient-to-br from-[#2D6A4F] to-[#1e4d37] text-white">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                <Leaf className="w-8 h-8" />
              </div>
              <div className="flex-1">
                <h3 className="mb-2">Your Environmental Impact</h3>
                <div className="grid grid-cols-3 gap-4 text-center mt-4">
                  <div>
                    <p className="text-2xl mb-1">156 kg</p>
                    <p className="text-sm opacity-75">Materials Recycled</p>
                  </div>
                  <div>
                    <p className="text-2xl mb-1">78 kg</p>
                    <p className="text-sm opacity-75">CO₂ Saved</p>
                  </div>
                  <div>
                    <p className="text-2xl mb-1">15</p>
                    <p className="text-sm opacity-75">Trees Equivalent</p>
                  </div>
                </div>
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
