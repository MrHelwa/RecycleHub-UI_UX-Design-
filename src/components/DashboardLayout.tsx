import { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  History, 
  Wallet, 
  User, 
  FileText,
  Users,
  Truck,
  BarChart3,
  Settings,
  ShoppingCart,
  Store,
  ChevronLeft,
  ChevronRight,
  Leaf
} from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { useState } from 'react';
import Navbar from './Navbar';

interface DashboardLayoutProps {
  children: ReactNode;
  userRole: 'individual' | 'admin' | 'driver';
  userName?: string;
}

export default function DashboardLayout({ children, userRole, userName = 'John Doe' }: DashboardLayoutProps) {
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  const menuItems = {
    individual: [
      { icon: LayoutDashboard, label: 'Dashboard', path: '/individual/dashboard' },
      { icon: Package, label: 'Submit Request', path: '/individual/submit-request' },
      { icon: History, label: 'My Requests', path: '/individual/requests' },
      { icon: Wallet, label: 'Earnings', path: '/individual/earnings' },
      { icon: User, label: 'Profile', path: '/individual/profile' },
    ],
    admin: [
      { icon: LayoutDashboard, label: 'Dashboard', path: '/admin/dashboard' },
      { icon: FileText, label: 'Review Requests', path: '/admin/review-requests', badge: 8 },
      { icon: Truck, label: 'Assign Drivers', path: '/admin/assign-driver' },
      { icon: Package, label: 'Manage Materials', path: '/admin/materials' },
      { icon: Store, label: 'Inventory', path: '/admin/inventory' },
      { icon: Users, label: 'Drivers', path: '/admin/drivers' },
      { icon: BarChart3, label: 'Reports', path: '/admin/reports' },
      { icon: Settings, label: 'Settings', path: '/admin/settings' },
    ],
    driver: [
      { icon: LayoutDashboard, label: 'Dashboard', path: '/driver/dashboard' },
      { icon: Truck, label: 'My Pickups', path: '/driver/pickups', badge: 3 },
      { icon: Wallet, label: 'Earnings', path: '/driver/earnings' },
      { icon: User, label: 'Profile', path: '/driver/profile' },
    ],
  };

  const currentMenuItems = menuItems[userRole];

  const getRoleBadgeColor = () => {
    switch (userRole) {
      case 'admin': return 'bg-purple-100 text-purple-700';
      case 'driver': return 'bg-blue-100 text-blue-700';
      default: return 'bg-green-100 text-green-700';
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      <Navbar isAuthenticated={true} userRole={userRole} userName={userName} />
      
      <div className="flex">
        {/* Sidebar */}
        <aside 
          className={`${collapsed ? 'w-20' : 'w-64'} bg-white border-r min-h-[calc(100vh-4rem)] transition-all duration-300 hidden md:block`}
        >
          <div className="p-4">
            {/* User info */}
            {!collapsed && (
              <div className="mb-6 p-4 bg-[#F8F9FA] rounded-lg">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 bg-[#2D6A4F] rounded-full flex items-center justify-center text-white">
                    {userName.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="truncate">{userName}</p>
                    <Badge className={`${getRoleBadgeColor()} mt-1 capitalize border-0`}>
                      {userRole}
                    </Badge>
                  </div>
                </div>
              </div>
            )}

            {collapsed && (
              <div className="mb-6 flex justify-center">
                <div className="w-10 h-10 bg-[#2D6A4F] rounded-full flex items-center justify-center text-white">
                  {userName.charAt(0)}
                </div>
              </div>
            )}

            {/* Menu items */}
            <nav className="space-y-1">
              {currentMenuItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`
                      flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors relative
                      ${isActive 
                        ? 'bg-[#2D6A4F] text-white' 
                        : 'text-[#212529] hover:bg-[#F8F9FA]'
                      }
                      ${collapsed ? 'justify-center' : ''}
                    `}
                  >
                    <Icon className="w-5 h-5 flex-shrink-0" />
                    {!collapsed && (
                      <>
                        <span className="flex-1">{item.label}</span>
                        {item.badge && (
                          <Badge className="bg-[#0077B6] text-white border-0">
                            {item.badge}
                          </Badge>
                        )}
                      </>
                    )}
                    {collapsed && item.badge && (
                      <div className="absolute -top-1 -right-1 w-5 h-5 bg-[#0077B6] rounded-full flex items-center justify-center text-white text-xs">
                        {item.badge}
                      </div>
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Collapse button */}
          <div className="absolute bottom-4 left-4 right-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setCollapsed(!collapsed)}
              className="w-full"
            >
              {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
              {!collapsed && <span className="ml-2">Collapse</span>}
            </Button>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 p-6 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}