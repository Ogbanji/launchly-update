import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/Navigation";
import { Wallet, Twitter, CheckCircle2, Award, TrendingUp } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Profile = () => {
  const { toast } = useToast();

  const handleConnectWallet = () => {
    toast({
      title: "Wallet Connected",
      description: "Your MetaMask wallet has been successfully connected.",
    });
  };

  const handleConnectTwitter = () => {
    toast({
      title: "Twitter Connected",
      description: "Your Twitter account has been successfully linked.",
    });
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <div className="container mx-auto px-4 pt-24 pb-12">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Your <span className="gradient-text">Profile</span>
          </h1>
          <p className="text-xl text-muted-foreground">
            Manage your connections and view your achievements
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Profile Info */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Account Connections</CardTitle>
                <CardDescription>Connect your wallet and social accounts</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Wallet Connection */}
                <div className="flex items-center justify-between p-4 rounded-lg bg-muted/20 border border-border/50">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                      <Wallet className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Wallet Address</h4>
                      <p className="text-sm text-muted-foreground">Connect your Web3 wallet</p>
                    </div>
                  </div>
                  <Button variant="glow" onClick={handleConnectWallet} className="gap-2">
                    <Wallet className="w-4 h-4" />
                    Connect
                  </Button>
                </div>

                {/* Twitter Connection */}
                <div className="flex items-center justify-between p-4 rounded-lg bg-muted/20 border border-border/50">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-secondary/20 flex items-center justify-center">
                      <Twitter className="w-6 h-6 text-secondary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Twitter Account</h4>
                      <p className="text-sm text-muted-foreground">Link your Twitter profile</p>
                    </div>
                  </div>
                  <Button variant="glass" onClick={handleConnectTwitter} className="gap-2">
                    <Twitter className="w-4 h-4" />
                    Connect
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Campaign History</CardTitle>
                <CardDescription>Your recent campaign participation</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { name: "DeFi Protocol Launch", status: "completed", reward: "500 SWPX" },
                    { name: "NFT Collection Promotion", status: "in-progress", reward: "0.1 ETH" },
                    { name: "Community Growth Campaign", status: "completed", reward: "1000 W3S" },
                  ].map((campaign, i) => (
                    <div key={i} className="flex items-center justify-between p-4 rounded-lg bg-muted/20 border border-border/50">
                      <div className="flex items-center gap-3">
                        <CheckCircle2 className={`w-5 h-5 ${
                          campaign.status === 'completed' ? 'text-primary' : 'text-muted-foreground'
                        }`} />
                        <div>
                          <h4 className="font-semibold text-sm mb-1">{campaign.name}</h4>
                          <p className="text-xs text-muted-foreground">{campaign.reward}</p>
                        </div>
                      </div>
                      <Badge variant={campaign.status === 'completed' ? 'default' : 'secondary'}>
                        {campaign.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar Stats */}
          <div className="space-y-6">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Your Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground flex items-center gap-2">
                    <Award className="w-4 h-4" />
                    Campaigns Joined
                  </span>
                  <span className="font-bold text-xl gradient-text">8</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    Completed
                  </span>
                  <span className="font-bold text-xl gradient-text">5</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground flex items-center gap-2">
                    <TrendingUp className="w-4 h-4" />
                    Total Rewards
                  </span>
                  <span className="font-bold text-xl gradient-text">$2,450</span>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Achievements</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-primary/10 border border-primary/20">
                  <div className="text-2xl">🏆</div>
                  <div>
                    <h4 className="font-semibold text-sm">Early Adopter</h4>
                    <p className="text-xs text-muted-foreground">Joined first 100 users</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/10 border border-secondary/20">
                  <div className="text-2xl">⭐</div>
                  <div>
                    <h4 className="font-semibold text-sm">Campaign Master</h4>
                    <p className="text-xs text-muted-foreground">Completed 5+ campaigns</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
