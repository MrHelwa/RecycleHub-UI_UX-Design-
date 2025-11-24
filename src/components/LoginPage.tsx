import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Leaf } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Checkbox } from './ui/checkbox';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { toast } from 'sonner@2.0.3';

interface LoginPageProps {
  setIsAuthenticated: (value: boolean) => void;
  setUserRole: (role: 'individual' | 'admin' | 'driver') => void;
}

export default function LoginPage({ setIsAuthenticated, setUserRole }: LoginPageProps) {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [loginMethod, setLoginMethod] = useState<'email' | 'username'>('email');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mock login logic - in real app, this would call an API
    if (email && password) {
      setIsAuthenticated(true);
      
      // Route based on email domain (mock logic)
      if (email.includes('admin')) {
        setUserRole('admin');
        navigate('/admin/dashboard');
      } else if (email.includes('driver')) {
        setUserRole('driver');
        navigate('/driver/dashboard');
      } else {
        setUserRole('individual');
        navigate('/individual/dashboard');
      }
      
      toast.success('Welcome back!');
    } else {
      toast.error('Please enter your credentials');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#2D6A4F] to-[#1e4d38] flex items-center justify-center p-4">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-64 h-64 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-white rounded-full blur-3xl" />
      </div>

      <Card className="w-full max-w-md relative z-10 shadow-2xl">
        <CardHeader className="text-center pb-6">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-[#2D6A4F] rounded-2xl flex items-center justify-center">
              <Leaf className="w-10 h-10 text-white" />
            </div>
          </div>
          <CardTitle className="text-2xl text-[#212529]">Welcome to RecycleHub</CardTitle>
          <CardDescription>Sign in to your account to continue</CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            {/* Login Method Toggle */}
            <div className="flex gap-2 p-1 bg-gray-100 rounded-lg">
              <button
                type="button"
                className={`flex-1 py-2 px-4 rounded-md transition-all ${
                  loginMethod === 'email'
                    ? 'bg-white shadow-sm text-[#2D6A4F]'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
                onClick={() => setLoginMethod('email')}
              >
                Email
              </button>
              <button
                type="button"
                className={`flex-1 py-2 px-4 rounded-md transition-all ${
                  loginMethod === 'username'
                    ? 'bg-white shadow-sm text-[#2D6A4F]'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
                onClick={() => setLoginMethod('username')}
              >
                Username
              </button>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">
                {loginMethod === 'email' ? 'Email Address' : 'Username'}
              </Label>
              <Input
                id="email"
                type={loginMethod === 'email' ? 'email' : 'text'}
                placeholder={loginMethod === 'email' ? 'you@example.com' : 'yourusername'}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="remember" 
                  checked={rememberMe}
                  onCheckedChange={(checked) => setRememberMe(checked as boolean)}
                />
                <label
                  htmlFor="remember"
                  className="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Remember me
                </label>
              </div>
              <Link to="/forgot-password" className="text-sm text-[#0077B6] hover:underline">
                Forgot password?
              </Link>
            </div>

            <Button 
              type="submit" 
              className="w-full bg-[#2D6A4F] hover:bg-[#2D6A4F]/90"
            >
              Sign In
            </Button>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">Or</span>
              </div>
            </div>

            <div className="text-center">
              <p className="text-sm text-gray-600">
                Don't have an account?{' '}
                <Link to="/register" className="text-[#2D6A4F] hover:underline">
                  Register here
                </Link>
              </p>
            </div>

            <div className="mt-6 p-4 bg-[#F8F9FA] rounded-lg">
              <p className="text-xs text-gray-600 mb-2">Quick login demo:</p>
              <ul className="text-xs text-gray-500 space-y-1">
                <li>• Individual: user@email.com or user123</li>
                <li>• Admin: admin@recyclehub.com or admin</li>
                <li>• Driver: driver@recyclehub.com or driver123</li>
                <li className="mt-2 text-gray-400">Password: any</li>
              </ul>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}