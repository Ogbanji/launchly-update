import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Rocket, Trophy, Shield, Zap } from "lucide-react";
import Navigation from "@/components/Navigation";

const Home = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>
        
        <div className="container mx-auto text-center max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Launch <span className="gradient-text">Web3 Campaigns</span><br />
            Earn Real Rewards
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Connect your wallet and Twitter to participate in exciting Web3 campaigns. 
            Complete tasks, verify your contributions, and earn rewards.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/campaigns">
              <Button variant="glow" size="lg" className="gap-2 text-lg px-8">
                <Rocket className="w-5 h-5" />
                Explore Campaigns
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button variant="glass" size="lg" className="gap-2 text-lg px-8">
                <Trophy className="w-5 h-5" />
                Create Campaign
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">
            How <span className="gradient-text">Launchly</span> Works
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="glass-card p-8 rounded-2xl hover:scale-105 transition-transform">
              <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Connect & Verify</h3>
              <p className="text-muted-foreground">
                Connect your wallet and Twitter account securely. All connections are verified on-chain.
              </p>
            </div>

            <div className="glass-card p-8 rounded-2xl hover:scale-105 transition-transform">
              <div className="w-12 h-12 rounded-lg bg-secondary/20 flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Complete Tasks</h3>
              <p className="text-muted-foreground">
                Browse campaigns and complete social tasks like tweeting, sharing, and engaging.
              </p>
            </div>

            <div className="glass-card p-8 rounded-2xl hover:scale-105 transition-transform">
              <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-4">
                <Trophy className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Earn Rewards</h3>
              <p className="text-muted-foreground">
                Get verified and receive tokens directly to your connected wallet.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-transparent to-card/20">
        <div className="container mx-auto">
          <div className="glass-card rounded-2xl p-12 max-w-4xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold gradient-text mb-2">1,500+</div>
                <div className="text-sm text-muted-foreground">Active Users</div>
              </div>
              <div>
                <div className="text-4xl font-bold gradient-text mb-2">250+</div>
                <div className="text-sm text-muted-foreground">Campaigns</div>
              </div>
              <div>
                <div className="text-4xl font-bold gradient-text mb-2">$2M+</div>
                <div className="text-sm text-muted-foreground">Rewards Paid</div>
              </div>
              <div>
                <div className="text-4xl font-bold gradient-text mb-2">50+</div>
                <div className="text-sm text-muted-foreground">Projects</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border/50">
        <div className="container mx-auto text-center text-muted-foreground">
          <p>&copy; 2025 Launchly. Powered by Web3.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
