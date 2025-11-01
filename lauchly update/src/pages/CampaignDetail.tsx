import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/Navigation";
import { Trophy, Users, Calendar, CheckCircle2, Twitter, ArrowLeft } from "lucide-react";

const CampaignDetail = () => {
  const { id } = useParams();

  // Mock data
  const campaign = {
    id,
    name: "DeFi Protocol Launch",
    project: "SwapX Protocol",
    description: "Help us spread the word about our new DeFi protocol launch. Complete the tasks below to earn rewards!",
    reward: "500 SWPX",
    participants: 342,
    startDate: "2025-10-28",
    endDate: "2025-11-15",
    status: "active",
    logo: "🔷",
    website: "https://swapx.example.com",
    tasks: [
      { id: 1, title: "Follow @SwapX on Twitter", completed: false },
      { id: 2, title: "Retweet the launch announcement", completed: false },
      { id: 3, title: "Share your wallet address", completed: false },
      { id: 4, title: "Join our Discord community", completed: false },
    ]
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <div className="container mx-auto px-4 pt-24 pb-12">
        <Link to="/campaigns">
          <Button variant="ghost" className="mb-6 gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back to Campaigns
          </Button>
        </Link>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="glass-card">
              <CardHeader>
                <div className="flex items-start gap-4 mb-4">
                  <div className="text-6xl">{campaign.logo}</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <CardTitle className="text-3xl">{campaign.name}</CardTitle>
                      <Badge variant="secondary" className="bg-secondary/20 text-secondary border-secondary/50">
                        Active
                      </Badge>
                    </div>
                    <CardDescription className="text-lg">{campaign.project}</CardDescription>
                  </div>
                </div>
                <p className="text-muted-foreground">{campaign.description}</p>
              </CardHeader>
            </Card>

            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Campaign Tasks</CardTitle>
                <CardDescription>Complete all tasks to be eligible for rewards</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {campaign.tasks.map((task) => (
                  <div key={task.id} className="flex items-center justify-between p-4 rounded-lg bg-muted/20 border border-border/50">
                    <div className="flex items-center gap-3">
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        task.completed ? 'bg-primary border-primary' : 'border-muted-foreground'
                      }`}>
                        {task.completed && <CheckCircle2 className="w-4 h-4 text-primary-foreground" />}
                      </div>
                      <span className={task.completed ? 'text-muted-foreground line-through' : ''}>
                        {task.title}
                      </span>
                    </div>
                    {!task.completed && (
                      <Button size="sm" variant="glow">
                        Complete
                      </Button>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Reward</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2 text-2xl font-bold gradient-text mb-4">
                  <Trophy className="w-6 h-6" />
                  {campaign.reward}
                </div>
                <Button variant="glow" className="w-full mb-3">
                  Join Campaign
                </Button>
                <Button variant="glass" className="w-full gap-2">
                  <Twitter className="w-4 h-4" />
                  Share on Twitter
                </Button>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Campaign Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    Participants
                  </span>
                  <span className="font-semibold">{campaign.participants}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    Start Date
                  </span>
                  <span className="font-semibold">{new Date(campaign.startDate).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    End Date
                  </span>
                  <span className="font-semibold">{new Date(campaign.endDate).toLocaleDateString()}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CampaignDetail;
