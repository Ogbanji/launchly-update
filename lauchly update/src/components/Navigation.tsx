import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Wallet, Twitter, Check } from "lucide-react";
import logo from "@/assets/logo.png";
import { useAuth } from "./AuthProvider";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { useState, useEffect } from "react";

const Navigation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { toast } = useToast();
  const [isConnecting, setIsConnecting] = useState(false);
  const [isTwitterConnected, setIsTwitterConnected] = useState(false);
  
  const isActive = (path: string) => location.pathname === path;

  // Check Twitter connection status
  useEffect(() => {
    const checkTwitterConnection = async () => {
      if (!user) return;
      
      const { data } = await supabase
        .from('twitter_connections')
        .select('*')
        .eq('user_id', user.id)
        .eq('is_active', true)
        .single();
      
      setIsTwitterConnected(!!data);
    };

    checkTwitterConnection();
  }, [user]);

  const handleTwitterConnect = async () => {
    if (!user) {
      toast({
        title: "Authentication required",
        description: "Please sign in to connect your Twitter account.",
        variant: "destructive",
      });
      navigate('/auth');
      return;
    }

    setIsConnecting(true);
    try {
      const { data, error } = await supabase.functions.invoke('verify-twitter', {
        headers: {
          Authorization: `Bearer ${(await supabase.auth.getSession()).data.session?.access_token}`,
        },
      });

      if (error) throw error;

      setIsTwitterConnected(true);
      toast({
        title: "Twitter Connected!",
        description: `Successfully connected to @${data.twitter_username}`,
      });
    } catch (error: any) {
      console.error('Twitter connection error:', error);
      toast({
        title: "Connection failed",
        description: error.message || "Failed to connect Twitter account. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsConnecting(false);
    }
  };
  
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-border/50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <img src={logo} alt="Launchly" className="w-8 h-8 object-contain brightness-0 invert" />
            <span className="text-2xl font-bold gradient-text">Launchly</span>
          </Link>
          
          <div className="hidden md:flex items-center gap-6">
            <Link 
              to="/campaigns" 
              className={`text-sm font-medium transition-colors hover:text-primary ${
                isActive('/campaigns') ? 'text-primary' : 'text-muted-foreground'
              }`}
            >
              Campaigns
            </Link>
            <Link 
              to="/dashboard" 
              className={`text-sm font-medium transition-colors hover:text-primary ${
                isActive('/dashboard') ? 'text-primary' : 'text-muted-foreground'
              }`}
            >
              Dashboard
            </Link>
            <Link 
              to="/profile" 
              className={`text-sm font-medium transition-colors hover:text-primary ${
                isActive('/profile') ? 'text-primary' : 'text-muted-foreground'
              }`}
            >
              Profile
            </Link>
          </div>
          
          <div className="flex items-center gap-3">
            <Button 
              variant={isTwitterConnected ? "default" : "glass"} 
              size="sm" 
              className="hidden sm:flex gap-2"
              onClick={handleTwitterConnect}
              disabled={isConnecting || isTwitterConnected}
            >
              {isTwitterConnected ? (
                <>
                  <Check className="w-4 h-4" />
                  Twitter Connected
                </>
              ) : (
                <>
                  <Twitter className="w-4 h-4" />
                  {isConnecting ? "Connecting..." : "Connect Twitter"}
                </>
              )}
            </Button>
            <Button variant="glow" size="sm" className="gap-2">
              <Wallet className="w-4 h-4" />
              Connect Wallet
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
