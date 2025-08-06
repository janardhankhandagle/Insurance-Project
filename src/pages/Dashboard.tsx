import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Label } from "@/components/ui/label";
import { 
  User, 
  Shield, 
  FileText, 
  CreditCard, 
  Download, 
  Edit,
  Plus,
  Bell,
  Calendar,
  Clock,
  CheckCircle,
  AlertCircle,
  DollarSign,
  TrendingUp
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");

  // Mock user data
  const user = {
    name: "John Doe",
    email: "john.doe@email.com",
    phone: "+1-555-0123",
    memberSince: "March 2023",
    totalPolicies: 3,
    totalCoverage: "₹85 Lakhs",
    nextPayment: "Nov 15, 2024",
    nextPaymentAmount: "₹12,450"
  };

  // Mock policies data
  const policies = [
    {
      id: "POL001",
      type: "Health Insurance",
      planName: "Family Health Plus",
      status: "Active",
      sumAssured: "₹10 Lakhs",
      premium: "₹199/month",
      nextDue: "2024-11-15",
      validTill: "2025-10-15",
      color: "insurance-health"
    },
    {
      id: "POL002",
      type: "Life Insurance",
      planName: "Life Secure Plus",
      status: "Active",
      sumAssured: "₹50 Lakhs",
      premium: "₹75/month",
      nextDue: "2024-11-20",
      validTill: "2044-10-20",
      color: "insurance-life"
    },
    {
      id: "POL003",
      type: "Vehicle Insurance",
      planName: "Comprehensive Auto",
      status: "Expiring Soon",
      sumAssured: "₹25 Lakhs",
      premium: "₹12,000/year",
      nextDue: "2024-11-30",
      validTill: "2024-12-15",
      color: "insurance-vehicle"
    }
  ];

  // Mock claims data
  const claims = [
    {
      id: "CLM001",
      policyId: "POL001",
      type: "Health",
      amount: "₹45,000",
      status: "Approved",
      submittedDate: "2024-10-10",
      approvedDate: "2024-10-12"
    },
    {
      id: "CLM002",
      policyId: "POL003",
      type: "Vehicle",
      amount: "₹15,000",
      status: "Under Review",
      submittedDate: "2024-10-25",
      approvedDate: null
    }
  ];

  // Mock transactions
  const transactions = [
    {
      id: "TXN001",
      type: "Premium Payment",
      policy: "Family Health Plus",
      amount: "₹199",
      date: "2024-10-15",
      status: "Success"
    },
    {
      id: "TXN002",
      type: "Premium Payment",
      policy: "Life Secure Plus",
      amount: "₹75",
      date: "2024-10-20",
      status: "Success"
    },
    {
      id: "TXN003",
      type: "Claim Payout",
      policy: "Family Health Plus",
      amount: "₹45,000",
      date: "2024-10-12",
      status: "Credit"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "active": return "success";
      case "expiring soon": return "warning";
      case "expired": return "destructive";
      case "approved": return "success";
      case "under review": return "warning";
      case "rejected": return "destructive";
      default: return "secondary";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="border-b bg-secondary/30">
        <div className="container py-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold">Welcome back, {user.name}! 👋</h1>
              <p className="text-muted-foreground mt-2">
                Manage your insurance policies and track your claims here.
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline">
                <Bell className="mr-2 h-4 w-4" />
                Notifications
              </Button>
              <Button onClick={() => navigate("/plans")}>
                <Plus className="mr-2 h-4 w-4" />
                Add Policy
              </Button>
            </div>
          </div>
        </div>
      </section>

      <div className="container py-8">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <Shield className="h-12 w-12 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Total Policies</p>
                  <p className="text-2xl font-bold">{user.totalPolicies}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <TrendingUp className="h-12 w-12 text-success" />
                <div>
                  <p className="text-sm text-muted-foreground">Total Coverage</p>
                  <p className="text-2xl font-bold">{user.totalCoverage}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <Calendar className="h-12 w-12 text-warning" />
                <div>
                  <p className="text-sm text-muted-foreground">Next Payment</p>
                  <p className="text-2xl font-bold">{user.nextPaymentAmount}</p>
                  <p className="text-xs text-muted-foreground">{user.nextPayment}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <Clock className="h-12 w-12 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Member Since</p>
                  <p className="text-2xl font-bold">{user.memberSince}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="policies">My Policies</TabsTrigger>
            <TabsTrigger value="claims">Claims</TabsTrigger>
            <TabsTrigger value="payments">Payments</TabsTrigger>
            <TabsTrigger value="profile">Profile</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Activity */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                  <CardDescription>Your latest insurance activities</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3 p-3 bg-success/10 rounded-lg">
                    <CheckCircle className="h-5 w-5 text-success" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">Health claim approved</p>
                      <p className="text-xs text-muted-foreground">₹45,000 - Oct 12, 2024</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 p-3 bg-primary/10 rounded-lg">
                    <DollarSign className="h-5 w-5 text-primary" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">Premium payment successful</p>
                      <p className="text-xs text-muted-foreground">Life Insurance - Oct 20, 2024</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 bg-warning/10 rounded-lg">
                    <AlertCircle className="h-5 w-5 text-warning" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">Vehicle policy expiring soon</p>
                      <p className="text-xs text-muted-foreground">Expires Dec 15, 2024</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Upcoming Payments */}
              <Card>
                <CardHeader>
                  <CardTitle>Upcoming Payments</CardTitle>
                  <CardDescription>Your next premium due dates</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {policies.map((policy) => (
                    <div key={policy.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">{policy.planName}</p>
                        <p className="text-sm text-muted-foreground">Due: {policy.nextDue}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">{policy.premium}</p>
                        <Button size="sm" variant="outline">Pay Now</Button>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Policies Tab */}
          <TabsContent value="policies" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">My Policies</h2>
              <Button onClick={() => navigate("/plans")}>
                <Plus className="mr-2 h-4 w-4" />
                Add New Policy
              </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {policies.map((policy) => (
                <Card key={policy.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{policy.planName}</CardTitle>
                        <CardDescription>{policy.type}</CardDescription>
                      </div>
                      <Badge variant={getStatusColor(policy.status) as any}>
                        {policy.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Policy ID</p>
                        <p className="font-medium">{policy.id}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Sum Assured</p>
                        <p className="font-medium">{policy.sumAssured}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Premium</p>
                        <p className="font-medium">{policy.premium}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Valid Till</p>
                        <p className="font-medium">{policy.validTill}</p>
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="flex-1">
                        <Download className="mr-2 h-4 w-4" />
                        Download
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1">
                        <Edit className="mr-2 h-4 w-4" />
                        Modify
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Claims Tab */}
          <TabsContent value="claims" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Claims History</h2>
              <Button onClick={() => navigate("/claims")}>
                <Plus className="mr-2 h-4 w-4" />
                File New Claim
              </Button>
            </div>

            <div className="space-y-4">
              {claims.map((claim) => (
                <Card key={claim.id}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-4 mb-2">
                          <h3 className="font-semibold">Claim #{claim.id}</h3>
                          <Badge variant={getStatusColor(claim.status) as any}>
                            {claim.status}
                          </Badge>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                          <div>
                            <p className="text-muted-foreground">Type</p>
                            <p className="font-medium">{claim.type} Insurance</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Amount</p>
                            <p className="font-medium">{claim.amount}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Submitted</p>
                            <p className="font-medium">{claim.submittedDate}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">
                              {claim.status === "Approved" ? "Approved" : "Status"}
                            </p>
                            <p className="font-medium">
                              {claim.approvedDate || "Under review"}
                            </p>
                          </div>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                    </div>
                    
                    {claim.status === "Under Review" && (
                      <div className="mt-4">
                        <div className="flex justify-between text-sm mb-2">
                          <span>Processing Progress</span>
                          <span>60%</span>
                        </div>
                        <Progress value={60} className="h-2" />
                        <p className="text-xs text-muted-foreground mt-1">
                          Estimated completion: 2-3 business days
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Payments Tab */}
          <TabsContent value="payments" className="space-y-6">
            <h2 className="text-2xl font-bold">Payment History</h2>
            
            <Card>
              <CardHeader>
                <CardTitle>Recent Transactions</CardTitle>
                <CardDescription>Your payment and claim transaction history</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {transactions.map((txn) => (
                    <div key={txn.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className={`p-2 rounded-full ${
                          txn.type === "Claim Payout" ? "bg-success/10" : "bg-primary/10"
                        }`}>
                          {txn.type === "Claim Payout" ? (
                            <TrendingUp className={`h-4 w-4 ${
                              txn.type === "Claim Payout" ? "text-success" : "text-primary"
                            }`} />
                          ) : (
                            <DollarSign className={`h-4 w-4 ${
                              txn.type === "Claim Payout" ? "text-success" : "text-primary"
                            }`} />
                          )}
                        </div>
                        <div>
                          <p className="font-medium">{txn.type}</p>
                          <p className="text-sm text-muted-foreground">{txn.policy}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`font-medium ${
                          txn.type === "Claim Payout" ? "text-success" : "text-foreground"
                        }`}>
                          {txn.type === "Claim Payout" ? "+" : "-"}{txn.amount}
                        </p>
                        <p className="text-sm text-muted-foreground">{txn.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-6">
            <h2 className="text-2xl font-bold">Profile Settings</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Personal Information</CardTitle>
                  <CardDescription>Manage your account details</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Full Name</Label>
                      <p className="font-medium">{user.name}</p>
                    </div>
                    <div>
                      <Label>Email</Label>
                      <p className="font-medium">{user.email}</p>
                    </div>
                    <div>
                      <Label>Phone</Label>
                      <p className="font-medium">{user.phone}</p>
                    </div>
                    <div>
                      <Label>Member Since</Label>
                      <p className="font-medium">{user.memberSince}</p>
                    </div>
                  </div>
                  <Button>
                    <Edit className="mr-2 h-4 w-4" />
                    Edit Profile
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Account Security</CardTitle>
                  <CardDescription>Manage your security settings</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Button variant="outline" className="w-full justify-start">
                      Change Password
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      Enable Two-Factor Authentication
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      Download My Data
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Dashboard;