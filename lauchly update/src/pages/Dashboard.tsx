import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import Navigation from "@/components/Navigation";
import { Plus, TrendingUp, Users, Trophy } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Dashboard = () => {
  const { toast } = useToast();
  const [showCreateForm, setShowCreateForm] = useState(false);

  const handleCreateCampaign = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Campaign Created!",
      description: "Your campaign has been successfully created and is now live.",
    });
    setShowCreateForm(false);
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <div className="container mx-auto px-4 pt-24 pb-12">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Project <span className="gradient-text">Dashboard</span>
          </h1>
          <p className="text-xl text-muted-foreground">
            Manage your campaigns and track performance
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="glass-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Total Campaigns</CardTitle>
              <TrendingUp className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold gradient-text">12</div>
              <p className="text-xs text-muted-foreground mt-1">+2 from last month</p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Total Participants</CardTitle>
              <Users className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold gradient-text">2,453</div>
              <p className="text-xs text-muted-foreground mt-1">+18% from last month</p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Rewards Distributed</CardTitle>
              <Trophy className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold gradient-text">$45,230</div>
              <p className="text-xs text-muted-foreground mt-1">Across all campaigns</p>
            </CardContent>
          </Card>
        </div>

        {/* Create Campaign Section */}
        {!showCreateForm ? (
          <Card className="glass-card mb-8">
            <CardHeader>
              <CardTitle>Create New Campaign</CardTitle>
              <CardDescription>Launch a new campaign to engage your community</CardDescription>
            </CardHeader>
            <CardContent>
              <Button 
                variant="glow" 
                onClick={() => setShowCreateForm(true)}
                className="gap-2"
              >
                <Plus className="w-4 h-4" />
                Create Campaign
              </Button>
            </CardContent>
          </Card>
        ) : (
          <Card className="glass-card mb-8">
            <CardHeader>
              <CardTitle>New Campaign Details</CardTitle>
              <CardDescription>Fill in the information below to create your campaign</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleCreateCampaign} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Campaign Name</Label>
                    <Input id="name" placeholder="Enter campaign name" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="reward">Reward Amount</Label>
                    <Input id="reward" placeholder="e.g., 500 TOKENS" required />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea 
                    id="description" 
                    placeholder="Describe your campaign objectives..."
                    className="min-h-[100px]"
                    required
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="startDate">Start Date</Label>
                    <Input id="startDate" type="date" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="endDate">End Date</Label>
                    <Input id="endDate" type="date" required />
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <Button type="submit" variant="glow">
                    Create Campaign
                  </Button>
                  <Button 
                    type="button" 
                    variant="ghost" 
                    onClick={() => setShowCreateForm(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Active Campaigns */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle>Your Active Campaigns</CardTitle>
            <CardDescription>Monitor and manage your running campaigns</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-lg bg-muted/20 border border-border/50">
                  <div>
                    <h4 className="font-semibold mb-1">Campaign #{i}</h4>
                    <p className="text-sm text-muted-foreground">152 participants • Ends in 5 days</p>
                  </div>
                  <Button variant="outline" size="sm">View Details</Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
