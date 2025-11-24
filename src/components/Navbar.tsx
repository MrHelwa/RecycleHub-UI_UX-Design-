import { Link, useNavigate } from 'react-router-dom';
import { Leaf, Bell, Menu, User, LogOut, LayoutDashboard } from 'lucide-react';
import { Button } from './ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { Badge } from './ui/badge';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import { useState } from 'react';

interface NavbarProps {
  isAuthenticated?: boolean;
  userRole?: 'individual' | 'admin' | 'driver';
  userName?: string;
  transparent?: boolean;
}

export default function Navbar({ 
  isAuthenticated = false, 
  userRole = 'individual',
  userName = 'John Doe',
  transparent = false 
}: NavbarProps) {
  const navigate = useNavigate();
  const [notifications] = useState([
    { id: 1, type: 'success', message: 'Pickup request approved', time: '5 min ago', unread: true },
    { id: 2, type: 'info', message: 'Driver assigned to your request', time: '1 hour ago', unread: true },
    { id: 3, type: 'success', message: 'Payment received: ₹250', time: '2 hours ago', unread: false },
  ]);

  const getDashboardLink = () => {
    switch (userRole) {
      case 'admin': return '/admin/dashboard';
      case 'driver': return '/driver/dashboard';
      default: return '/individual/dashboard';
    }
  };

  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <nav className={`sticky top-0 z-50 border-b ${transparent ? 'bg-white/95 backdrop-blur-sm' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[#2D6A4F] rounded-lg flex items-center justify-center">
              <Leaf className="w-6 h-6 text-white" />
            </div>
            <span className="text-[#212529]">RecycleHub</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-[#212529] hover:text-[#2D6A4F] transition-colors">
              Home
            </Link>
            <Link to="/#how-it-works" className="text-[#212529] hover:text-[#2D6A4F] transition-colors">
              How It Works
            </Link>
            <Link to="/#materials" className="text-[#212529] hover:text-[#2D6A4F] transition-colors">
              Materials
            </Link>
            <Link to="/#contact" className="text-[#212529] hover:text-[#2D6A4F] transition-colors">
              Contact
            </Link>
          </div>

          {/* Right side actions */}
          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <>
                {/* Notifications */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="relative">
                      <Bell className="w-5 h-5" />
                      {unreadCount > 0 && (
                        <Badge className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center p-0 bg-[#0077B6]">
                          {unreadCount}
                        </Badge>
                      )}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-80">
                    <div className="p-2">
                      <p className="px-2 py-1.5 text-[#212529]">Notifications</p>
                    </div>
                    <DropdownMenuSeparator />
                    <div className="max-h-96 overflow-y-auto">
                      {notifications.map((notification) => (
                        <DropdownMenuItem key={notification.id} className="p-3 cursor-pointer">
                          <div className="flex-1">
                            <p className={`text-sm ${notification.unread ? '' : 'text-gray-500'}`}>
                              {notification.message}
                            </p>
                            <p className="text-xs text-gray-400 mt-1">{notification.time}</p>
                          </div>
                          {notification.unread && (
                            <div className="w-2 h-2 bg-[#0077B6] rounded-full" />
                          )}
                        </DropdownMenuItem>
                      ))}
                    </div>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="p-2 justify-center text-[#0077B6]">
                      View All Notifications
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                {/* User Menu */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="gap-2">
                      <div className="w-8 h-8 bg-[#2D6A4F] rounded-full flex items-center justify-center text-white">
                        {userName.charAt(0)}
                      </div>
                      <span className="hidden md:inline">{userName}</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <div className="p-2">
                      <p className="text-sm text-gray-500 capitalize">{userRole}</p>
                    </div>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => navigate(getDashboardLink())}>
                      <LayoutDashboard className="w-4 h-4 mr-2" />
                      Dashboard
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <User className="w-4 h-4 mr-2" />
                      Profile
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => navigate('/login')}>
                      <LogOut className="w-4 h-4 mr-2" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <div className="hidden md:flex items-center gap-3">
                <Button variant="ghost" onClick={() => navigate('/login')}>
                  Login
                </Button>
                <Button 
                  className="bg-[#2D6A4F] hover:bg-[#2D6A4F]/90"
                  onClick={() => navigate('/register')}
                >
                  Get Started
                </Button>
              </div>
            )}

            {/* Mobile menu */}
            <Sheet>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="icon">
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <div className="flex flex-col gap-4 mt-8">
                  <Link to="/" className="text-lg">Home</Link>
                  <Link to="/#how-it-works" className="text-lg">How It Works</Link>
                  <Link to="/#materials" className="text-lg">Materials</Link>
                  <Link to="/#contact" className="text-lg">Contact</Link>
                  {!isAuthenticated && (
                    <>
                      <Button variant="outline" onClick={() => navigate('/login')}>
                        Login
                      </Button>
                      <Button 
                        className="bg-[#2D6A4F] hover:bg-[#2D6A4F]/90"
                        onClick={() => navigate('/register')}
                      >
                        Get Started
                      </Button>
                    </>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}