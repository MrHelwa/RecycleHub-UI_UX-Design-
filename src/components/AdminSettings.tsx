import { useState } from 'react';
import { Save, Settings, Bell, Shield, DollarSign, Truck, Package, Globe, Mail, Clock } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { Textarea } from './ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { toast } from 'sonner@2.0.3';
import DashboardLayout from './DashboardLayout';

export default function AdminSettings() {
  // Platform Settings
  const [platformSettings, setPlatformSettings] = useState({
    platformName: 'RecycleHub',
    platformEmail: 'support@recyclehub.com',
    platformPhone: '+91 22 1234 5678',
    timezone: 'Asia/Kolkata',
    currency: 'INR',
    language: 'en',
  });

  // Pricing Settings
  const [pricingSettings, setPricingSettings] = useState({
    plasticPrice: 25,
    paperPrice: 18,
    cardboardPrice: 22,
    electronicsPrice: 48,
    metalsPrice: 40,
    glassPrice: 15,
    commissionRate: 10,
    minimumOrderValue: 500,
  });

  // Notification Settings
  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    smsNotifications: true,
    pushNotifications: true,
    newRequestAlert: true,
    pickupCompleteAlert: true,
    lowInventoryAlert: true,
    newOrderAlert: true,
  });

  // Operational Settings
  const [operationalSettings, setOperationalSettings] = useState({
    autoApproveRequests: false,
    autoAssignDrivers: false,
    workingHoursStart: '08:00',
    workingHoursEnd: '20:00',
    maxPickupsPerDriver: 10,
    pickupSlotDuration: 120,
    minimumPickupWeight: 5,
  });

  // Payment Settings
  const [paymentSettings, setPaymentSettings] = useState({
    paymentCycle: 'weekly',
    paymentMethod: 'bank-transfer',
    paymentGatewayFee: 2.5,
    processingTime: 3,
  });

  const handleSaveSettings = (section: string) => {
    toast.success(`${section} settings saved successfully!`);
  };

  return (
    <DashboardLayout userRole="admin" userName="Admin User">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl text-[#212529] mb-2">Platform Settings</h1>
          <p className="text-gray-600">Configure and manage platform settings</p>
        </div>

        <Tabs defaultValue="platform" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="platform">
              <Settings className="w-4 h-4 mr-2" />
              Platform
            </TabsTrigger>
            <TabsTrigger value="pricing">
              <DollarSign className="w-4 h-4 mr-2" />
              Pricing
            </TabsTrigger>
            <TabsTrigger value="notifications">
              <Bell className="w-4 h-4 mr-2" />
              Notifications
            </TabsTrigger>
            <TabsTrigger value="operations">
              <Truck className="w-4 h-4 mr-2" />
              Operations
            </TabsTrigger>
            <TabsTrigger value="payment">
              <Shield className="w-4 h-4 mr-2" />
              Payment
            </TabsTrigger>
          </TabsList>

          {/* Platform Settings */}
          <TabsContent value="platform" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>General Information</CardTitle>
                <CardDescription>Basic platform configuration and contact details</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="platformName">Platform Name *</Label>
                    <Input
                      id="platformName"
                      value={platformSettings.platformName}
                      onChange={(e) => setPlatformSettings({ ...platformSettings, platformName: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="platformEmail">Support Email *</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <Input
                        id="platformEmail"
                        type="email"
                        value={platformSettings.platformEmail}
                        onChange={(e) => setPlatformSettings({ ...platformSettings, platformEmail: e.target.value })}
                        className="pl-10"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="platformPhone">Support Phone *</Label>
                    <Input
                      id="platformPhone"
                      value={platformSettings.platformPhone}
                      onChange={(e) => setPlatformSettings({ ...platformSettings, platformPhone: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="timezone">Timezone *</Label>
                    <Select 
                      value={platformSettings.timezone}
                      onValueChange={(value) => setPlatformSettings({ ...platformSettings, timezone: value })}
                    >
                      <SelectTrigger>
                        <Globe className="w-4 h-4 mr-2" />
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Asia/Kolkata">Asia/Kolkata (IST)</SelectItem>
                        <SelectItem value="America/New_York">America/New_York (EST)</SelectItem>
                        <SelectItem value="Europe/London">Europe/London (GMT)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="currency">Currency *</Label>
                    <Select 
                      value={platformSettings.currency}
                      onValueChange={(value) => setPlatformSettings({ ...platformSettings, currency: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="INR">INR (₹)</SelectItem>
                        <SelectItem value="USD">USD ($)</SelectItem>
                        <SelectItem value="EUR">EUR (€)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="language">Default Language *</Label>
                    <Select 
                      value={platformSettings.language}
                      onValueChange={(value) => setPlatformSettings({ ...platformSettings, language: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="en">English</SelectItem>
                        <SelectItem value="hi">Hindi</SelectItem>
                        <SelectItem value="mr">Marathi</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-end">
              <Button 
                className="bg-[#2D6A4F] hover:bg-[#2D6A4F]/90"
                onClick={() => handleSaveSettings('Platform')}
              >
                <Save className="w-4 h-4 mr-2" />
                Save Platform Settings
              </Button>
            </div>
          </TabsContent>

          {/* Pricing Settings */}
          <TabsContent value="pricing" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Material Pricing</CardTitle>
                <CardDescription>Set prices per kg for different material types</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="plasticPrice">Plastic (per kg)</Label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">₹</span>
                      <Input
                        id="plasticPrice"
                        type="number"
                        value={pricingSettings.plasticPrice}
                        onChange={(e) => setPricingSettings({ ...pricingSettings, plasticPrice: parseFloat(e.target.value) })}
                        className="pl-8"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="paperPrice">Paper (per kg)</Label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">₹</span>
                      <Input
                        id="paperPrice"
                        type="number"
                        value={pricingSettings.paperPrice}
                        onChange={(e) => setPricingSettings({ ...pricingSettings, paperPrice: parseFloat(e.target.value) })}
                        className="pl-8"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="cardboardPrice">Cardboard (per kg)</Label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">₹</span>
                      <Input
                        id="cardboardPrice"
                        type="number"
                        value={pricingSettings.cardboardPrice}
                        onChange={(e) => setPricingSettings({ ...pricingSettings, cardboardPrice: parseFloat(e.target.value) })}
                        className="pl-8"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="electronicsPrice">Electronics (per kg)</Label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">₹</span>
                      <Input
                        id="electronicsPrice"
                        type="number"
                        value={pricingSettings.electronicsPrice}
                        onChange={(e) => setPricingSettings({ ...pricingSettings, electronicsPrice: parseFloat(e.target.value) })}
                        className="pl-8"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="metalsPrice">Metals (per kg)</Label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">₹</span>
                      <Input
                        id="metalsPrice"
                        type="number"
                        value={pricingSettings.metalsPrice}
                        onChange={(e) => setPricingSettings({ ...pricingSettings, metalsPrice: parseFloat(e.target.value) })}
                        className="pl-8"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="glassPrice">Glass (per kg)</Label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">₹</span>
                      <Input
                        id="glassPrice"
                        type="number"
                        value={pricingSettings.glassPrice}
                        onChange={(e) => setPricingSettings({ ...pricingSettings, glassPrice: parseFloat(e.target.value) })}
                        className="pl-8"
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Business Pricing</CardTitle>
                <CardDescription>Configure commission rates and minimum values</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="commissionRate">Platform Commission (%)</Label>
                    <Input
                      id="commissionRate"
                      type="number"
                      value={pricingSettings.commissionRate}
                      onChange={(e) => setPricingSettings({ ...pricingSettings, commissionRate: parseFloat(e.target.value) })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="minimumOrderValue">Minimum Order Value (₹)</Label>
                    <Input
                      id="minimumOrderValue"
                      type="number"
                      value={pricingSettings.minimumOrderValue}
                      onChange={(e) => setPricingSettings({ ...pricingSettings, minimumOrderValue: parseFloat(e.target.value) })}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-end">
              <Button 
                className="bg-[#2D6A4F] hover:bg-[#2D6A4F]/90"
                onClick={() => handleSaveSettings('Pricing')}
              >
                <Save className="w-4 h-4 mr-2" />
                Save Pricing Settings
              </Button>
            </div>
          </TabsContent>

          {/* Notification Settings */}
          <TabsContent value="notifications" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Notification Channels</CardTitle>
                <CardDescription>Enable or disable notification channels</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-[#F8F9FA] rounded-lg">
                    <div>
                      <p>Email Notifications</p>
                      <p className="text-sm text-gray-600">Send notifications via email</p>
                    </div>
                    <Switch
                      checked={notificationSettings.emailNotifications}
                      onCheckedChange={(checked) => 
                        setNotificationSettings({ ...notificationSettings, emailNotifications: checked })
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-[#F8F9FA] rounded-lg">
                    <div>
                      <p>SMS Notifications</p>
                      <p className="text-sm text-gray-600">Send notifications via SMS</p>
                    </div>
                    <Switch
                      checked={notificationSettings.smsNotifications}
                      onCheckedChange={(checked) => 
                        setNotificationSettings({ ...notificationSettings, smsNotifications: checked })
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-[#F8F9FA] rounded-lg">
                    <div>
                      <p>Push Notifications</p>
                      <p className="text-sm text-gray-600">Send push notifications to mobile apps</p>
                    </div>
                    <Switch
                      checked={notificationSettings.pushNotifications}
                      onCheckedChange={(checked) => 
                        setNotificationSettings({ ...notificationSettings, pushNotifications: checked })
                      }
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Alert Preferences</CardTitle>
                <CardDescription>Configure what events trigger admin notifications</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-[#F8F9FA] rounded-lg">
                    <div>
                      <p>New Request Alert</p>
                      <p className="text-sm text-gray-600">Get notified when new pickup request is submitted</p>
                    </div>
                    <Switch
                      checked={notificationSettings.newRequestAlert}
                      onCheckedChange={(checked) => 
                        setNotificationSettings({ ...notificationSettings, newRequestAlert: checked })
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-[#F8F9FA] rounded-lg">
                    <div>
                      <p>Pickup Complete Alert</p>
                      <p className="text-sm text-gray-600">Get notified when driver completes a pickup</p>
                    </div>
                    <Switch
                      checked={notificationSettings.pickupCompleteAlert}
                      onCheckedChange={(checked) => 
                        setNotificationSettings({ ...notificationSettings, pickupCompleteAlert: checked })
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-[#F8F9FA] rounded-lg">
                    <div>
                      <p>Low Inventory Alert</p>
                      <p className="text-sm text-gray-600">Get notified when material inventory is low</p>
                    </div>
                    <Switch
                      checked={notificationSettings.lowInventoryAlert}
                      onCheckedChange={(checked) => 
                        setNotificationSettings({ ...notificationSettings, lowInventoryAlert: checked })
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-[#F8F9FA] rounded-lg">
                    <div>
                      <p>New Order Alert</p>
                      <p className="text-sm text-gray-600">Get notified when factory places new order</p>
                    </div>
                    <Switch
                      checked={notificationSettings.newOrderAlert}
                      onCheckedChange={(checked) => 
                        setNotificationSettings({ ...notificationSettings, newOrderAlert: checked })
                      }
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-end">
              <Button 
                className="bg-[#2D6A4F] hover:bg-[#2D6A4F]/90"
                onClick={() => handleSaveSettings('Notification')}
              >
                <Save className="w-4 h-4 mr-2" />
                Save Notification Settings
              </Button>
            </div>
          </TabsContent>

          {/* Operational Settings */}
          <TabsContent value="operations" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Automation Settings</CardTitle>
                <CardDescription>Configure automatic processes</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-[#F8F9FA] rounded-lg">
                    <div>
                      <p>Auto-Approve Requests</p>
                      <p className="text-sm text-gray-600">Automatically approve pickup requests without manual review</p>
                    </div>
                    <Switch
                      checked={operationalSettings.autoApproveRequests}
                      onCheckedChange={(checked) => 
                        setOperationalSettings({ ...operationalSettings, autoApproveRequests: checked })
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-[#F8F9FA] rounded-lg">
                    <div>
                      <p>Auto-Assign Drivers</p>
                      <p className="text-sm text-gray-600">Automatically assign nearest available driver</p>
                    </div>
                    <Switch
                      checked={operationalSettings.autoAssignDrivers}
                      onCheckedChange={(checked) => 
                        setOperationalSettings({ ...operationalSettings, autoAssignDrivers: checked })
                      }
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Operational Limits</CardTitle>
                <CardDescription>Set operational constraints and working hours</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="workingHoursStart">Working Hours Start</Label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <Input
                        id="workingHoursStart"
                        type="time"
                        value={operationalSettings.workingHoursStart}
                        onChange={(e) => setOperationalSettings({ ...operationalSettings, workingHoursStart: e.target.value })}
                        className="pl-10"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="workingHoursEnd">Working Hours End</Label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <Input
                        id="workingHoursEnd"
                        type="time"
                        value={operationalSettings.workingHoursEnd}
                        onChange={(e) => setOperationalSettings({ ...operationalSettings, workingHoursEnd: e.target.value })}
                        className="pl-10"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="maxPickupsPerDriver">Max Pickups per Driver</Label>
                    <Input
                      id="maxPickupsPerDriver"
                      type="number"
                      value={operationalSettings.maxPickupsPerDriver}
                      onChange={(e) => setOperationalSettings({ ...operationalSettings, maxPickupsPerDriver: parseInt(e.target.value) })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="pickupSlotDuration">Pickup Slot Duration (minutes)</Label>
                    <Input
                      id="pickupSlotDuration"
                      type="number"
                      value={operationalSettings.pickupSlotDuration}
                      onChange={(e) => setOperationalSettings({ ...operationalSettings, pickupSlotDuration: parseInt(e.target.value) })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="minimumPickupWeight">Minimum Pickup Weight (kg)</Label>
                    <Input
                      id="minimumPickupWeight"
                      type="number"
                      value={operationalSettings.minimumPickupWeight}
                      onChange={(e) => setOperationalSettings({ ...operationalSettings, minimumPickupWeight: parseInt(e.target.value) })}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-end">
              <Button 
                className="bg-[#2D6A4F] hover:bg-[#2D6A4F]/90"
                onClick={() => handleSaveSettings('Operational')}
              >
                <Save className="w-4 h-4 mr-2" />
                Save Operational Settings
              </Button>
            </div>
          </TabsContent>

          {/* Payment Settings */}
          <TabsContent value="payment" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Payment Configuration</CardTitle>
                <CardDescription>Configure payment cycles and methods</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="paymentCycle">Payment Cycle</Label>
                    <Select 
                      value={paymentSettings.paymentCycle}
                      onValueChange={(value) => setPaymentSettings({ ...paymentSettings, paymentCycle: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="daily">Daily</SelectItem>
                        <SelectItem value="weekly">Weekly</SelectItem>
                        <SelectItem value="bi-weekly">Bi-Weekly</SelectItem>
                        <SelectItem value="monthly">Monthly</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="paymentMethod">Default Payment Method</Label>
                    <Select 
                      value={paymentSettings.paymentMethod}
                      onValueChange={(value) => setPaymentSettings({ ...paymentSettings, paymentMethod: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="bank-transfer">Bank Transfer</SelectItem>
                        <SelectItem value="upi">UPI</SelectItem>
                        <SelectItem value="wallet">Digital Wallet</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="gatewayFee">Payment Gateway Fee (%)</Label>
                    <Input
                      id="gatewayFee"
                      type="number"
                      value={paymentSettings.paymentGatewayFee}
                      onChange={(e) => setPaymentSettings({ ...paymentSettings, paymentGatewayFee: parseFloat(e.target.value) })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="processingTime">Processing Time (days)</Label>
                    <Input
                      id="processingTime"
                      type="number"
                      value={paymentSettings.processingTime}
                      onChange={(e) => setPaymentSettings({ ...paymentSettings, processingTime: parseInt(e.target.value) })}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-[#2D6A4F]">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#2D6A4F]/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Shield className="w-6 h-6 text-[#2D6A4F]" />
                  </div>
                  <div>
                    <h3 className="mb-2">Security Notice</h3>
                    <p className="text-sm text-gray-600 mb-3">
                      Payment settings affect financial transactions. Ensure all changes are reviewed carefully. 
                      All payment data is encrypted and stored securely according to industry standards.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-end">
              <Button 
                className="bg-[#2D6A4F] hover:bg-[#2D6A4F]/90"
                onClick={() => handleSaveSettings('Payment')}
              >
                <Save className="w-4 h-4 mr-2" />
                Save Payment Settings
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
