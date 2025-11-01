import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/Navigation";
import { Trophy, Users, Calendar, ExternalLink } from "lucide-react";

// Mock data
const campaigns = [
  {
    id: "1",
    name: "DeFi Protocol Launch",
    project: "SwapX Protocol",
    description: "Help us spread the word about our new DeFi protocol launch",
    reward: "500 SWPX",
    participants: 342,
    endDate: "2025-11-15",
    status: "active",
    logo: "🔷"
  },
  {
    id: "2",
    name: "NFT Collection Promotion",
    project: "MetaArt Studio",
    description: "Promote our exclusive NFT collection drop",
    reward: "0.1 ETH",
    participants: 189,
    endDate: "2025-11-10",
    status: "active",
    logo: "🎨"
  },
  {
    id: "3",
    name: "Community Growth Campaign",
    project: "Web3 Social",
    description: "Join our community and complete engagement tasks",
    reward: "1000 W3S",
    participants: 521,
    endDate: "2025-11-20",
    status: "active",
    logo: "🌐"
  },
  {
    id: "4",
    name: "Gaming Platform Beta",
    project: "ChainGame",
    description: "Test our new gaming platform and share feedback",
    reward: "250 CGT",
    participants: 156,
    endDate: "2025-11-08",
    status: "active",
    logo: "🎮"
  }
];

const Campaigns = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      <div className="container mx-auto px-4 pt-24 pb-12">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Active <span className="gradient-text">Campaigns</span>
          </h1>
          <p className="text-xl text-muted-foreground">
            Browse and join campaigns to earn rewards
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {campaigns.map((campaign) => (
            <Card key={campaign.id} className="glass-card hover:scale-105 transition-transform">
              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <div className="text-4xl">{campaign.logo}</div>
                  <Badge variant="secondary" className="bg-secondary/20 text-secondary border-secondary/50">
                    Active
                  </Badge>
                </div>
                <CardTitle className="text-xl">{campaign.name}</CardTitle>
                <CardDescription className="text-muted-foreground">
                  {campaign.project}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  {campaign.description}
                </p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Trophy className="w-4 h-4 text-primary" />
                    <span className="font-semibold text-primary">{campaign.reward}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Users className="w-4 h-4" />
                    <span>{campaign.participants} participants</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    <span>Ends {new Date(campaign.endDate).toLocaleDateString()}</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Link to={`/campaigns/${campaign.id}`} className="w-full">
                  <Button variant="glow" className="w-full gap-2">
                    View Details
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Campaigns;
