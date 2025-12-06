import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { trpc } from "@/lib/trpc";
import { getLoginUrl } from "@/const";
import { Loader2, Mail, MessageSquare, FileText, Users, RefreshCw } from "lucide-react";
import { toast } from "sonner";

const statusColors: Record<string, string> = {
  new: "bg-blue-100 text-blue-800",
  read: "bg-gray-100 text-gray-800",
  replied: "bg-green-100 text-green-800",
  archived: "bg-yellow-100 text-yellow-800",
  pending: "bg-blue-100 text-blue-800",
  quoted: "bg-purple-100 text-purple-800",
  accepted: "bg-green-100 text-green-800",
  rejected: "bg-red-100 text-red-800",
  completed: "bg-emerald-100 text-emerald-800",
};

export default function Admin() {
  const { user, loading: authLoading, isAuthenticated } = useAuth();
  const utils = trpc.useUtils();

  const { data: contacts, isLoading: contactsLoading } = trpc.contact.list.useQuery(undefined, {
    enabled: isAuthenticated && user?.role === "admin",
  });

  const { data: quotations, isLoading: quotationsLoading } = trpc.quotation.list.useQuery(undefined, {
    enabled: isAuthenticated && user?.role === "admin",
  });

  const { data: subscribers, isLoading: subscribersLoading } = trpc.newsletter.list.useQuery(undefined, {
    enabled: isAuthenticated && user?.role === "admin",
  });

  const updateContactStatus = trpc.contact.updateStatus.useMutation({
    onSuccess: () => {
      toast.success("Contact status updated");
      utils.contact.list.invalidate();
    },
    onError: () => toast.error("Failed to update status"),
  });

  const updateQuotationStatus = trpc.quotation.updateStatus.useMutation({
    onSuccess: () => {
      toast.success("Quotation status updated");
      utils.quotation.list.invalidate();
    },
    onError: () => toast.error("Failed to update status"),
  });

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="max-w-md w-full mx-4">
          <CardHeader className="text-center">
            <CardTitle>Admin Access Required</CardTitle>
            <CardDescription>Please sign in to access the admin dashboard.</CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <a href={getLoginUrl()}>
              <Button>Sign In</Button>
            </a>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (user?.role !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="max-w-md w-full mx-4">
          <CardHeader className="text-center">
            <CardTitle>Access Denied</CardTitle>
            <CardDescription>You don't have permission to access this page.</CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-muted-foreground mb-4">
              Only administrators can access the dashboard.
            </p>
            <a href="/">
              <Button variant="outline">Go Home</Button>
            </a>
          </CardContent>
        </Card>
      </div>
    );
  }

  const newContacts = contacts?.filter((c) => c.status === "new").length || 0;
  const pendingQuotations = quotations?.filter((q) => q.status === "pending").length || 0;

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <div className="gradient-hero text-white py-8">
        <div className="container">
          <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-white/80">Manage inquiries, quotations, and subscribers</p>
        </div>
      </div>

      <div className="container py-8">
        {/* Stats Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
                  <Mail className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{contacts?.length || 0}</p>
                  <p className="text-sm text-muted-foreground">Total Contacts</p>
                </div>
              </div>
              {newContacts > 0 && (
                <Badge className="mt-2 bg-blue-100 text-blue-800">{newContacts} new</Badge>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center">
                  <FileText className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{quotations?.length || 0}</p>
                  <p className="text-sm text-muted-foreground">Total Quotations</p>
                </div>
              </div>
              {pendingQuotations > 0 && (
                <Badge className="mt-2 bg-purple-100 text-purple-800">{pendingQuotations} pending</Badge>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center">
                  <Users className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{subscribers?.length || 0}</p>
                  <p className="text-sm text-muted-foreground">Subscribers</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-amber-100 flex items-center justify-center">
                  <MessageSquare className="w-6 h-6 text-amber-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{newContacts + pendingQuotations}</p>
                  <p className="text-sm text-muted-foreground">Action Required</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="contacts" className="space-y-4">
          <TabsList>
            <TabsTrigger value="contacts" className="gap-2">
              <Mail className="w-4 h-4" />
              Contacts
              {newContacts > 0 && (
                <Badge variant="secondary" className="ml-1">{newContacts}</Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="quotations" className="gap-2">
              <FileText className="w-4 h-4" />
              Quotations
              {pendingQuotations > 0 && (
                <Badge variant="secondary" className="ml-1">{pendingQuotations}</Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="subscribers" className="gap-2">
              <Users className="w-4 h-4" />
              Subscribers
            </TabsTrigger>
          </TabsList>

          {/* Contacts Tab */}
          <TabsContent value="contacts">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Contact Submissions</CardTitle>
                  <CardDescription>Messages from the contact form</CardDescription>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => utils.contact.list.invalidate()}
                  className="gap-2"
                >
                  <RefreshCw className="w-4 h-4" />
                  Refresh
                </Button>
              </CardHeader>
              <CardContent>
                {contactsLoading ? (
                  <div className="flex justify-center py-8">
                    <Loader2 className="w-6 h-6 animate-spin" />
                  </div>
                ) : contacts?.length === 0 ? (
                  <p className="text-center text-muted-foreground py-8">No contacts yet</p>
                ) : (
                  <div className="space-y-4">
                    {contacts?.map((contact) => (
                      <div key={contact.id} className="border rounded-lg p-4">
                        <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
                          <div>
                            <h4 className="font-semibold">{contact.name}</h4>
                            <p className="text-sm text-muted-foreground">{contact.email}</p>
                            {contact.phone && (
                              <p className="text-sm text-muted-foreground">{contact.phone}</p>
                            )}
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge className={statusColors[contact.status]}>{contact.status}</Badge>
                            <Select
                              value={contact.status}
                              onValueChange={(value) =>
                                updateContactStatus.mutate({
                                  id: contact.id,
                                  status: value as "new" | "read" | "replied" | "archived",
                                })
                              }
                            >
                              <SelectTrigger className="w-32">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="new">New</SelectItem>
                                <SelectItem value="read">Read</SelectItem>
                                <SelectItem value="replied">Replied</SelectItem>
                                <SelectItem value="archived">Archived</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                        {contact.subject && (
                          <p className="text-sm font-medium mb-2">Subject: {contact.subject}</p>
                        )}
                        <p className="text-sm text-muted-foreground whitespace-pre-wrap">{contact.message}</p>
                        <p className="text-xs text-muted-foreground mt-3">
                          {new Date(contact.createdAt).toLocaleString()}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Quotations Tab */}
          <TabsContent value="quotations">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Quotation Requests</CardTitle>
                  <CardDescription>Quote requests from customers</CardDescription>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => utils.quotation.list.invalidate()}
                  className="gap-2"
                >
                  <RefreshCw className="w-4 h-4" />
                  Refresh
                </Button>
              </CardHeader>
              <CardContent>
                {quotationsLoading ? (
                  <div className="flex justify-center py-8">
                    <Loader2 className="w-6 h-6 animate-spin" />
                  </div>
                ) : quotations?.length === 0 ? (
                  <p className="text-center text-muted-foreground py-8">No quotations yet</p>
                ) : (
                  <div className="space-y-4">
                    {quotations?.map((quote) => (
                      <div key={quote.id} className="border rounded-lg p-4">
                        <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
                          <div>
                            <h4 className="font-semibold">{quote.name}</h4>
                            <p className="text-sm text-muted-foreground">{quote.email}</p>
                            {quote.company && (
                              <p className="text-sm text-muted-foreground">{quote.company}</p>
                            )}
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge className={statusColors[quote.status]}>{quote.status}</Badge>
                            <Select
                              value={quote.status}
                              onValueChange={(value) =>
                                updateQuotationStatus.mutate({
                                  id: quote.id,
                                  status: value as "pending" | "quoted" | "accepted" | "rejected" | "completed",
                                })
                              }
                            >
                              <SelectTrigger className="w-32">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="pending">Pending</SelectItem>
                                <SelectItem value="quoted">Quoted</SelectItem>
                                <SelectItem value="accepted">Accepted</SelectItem>
                                <SelectItem value="rejected">Rejected</SelectItem>
                                <SelectItem value="completed">Completed</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm mb-3">
                          <div>
                            <span className="text-muted-foreground">Product:</span>{" "}
                            <span className="font-medium">{quote.productType}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Quantity:</span>{" "}
                            <span className="font-medium">{quote.quantity}</span>
                          </div>
                          {quote.stickerShape && (
                            <div>
                              <span className="text-muted-foreground">Shape:</span>{" "}
                              <span className="font-medium">{quote.stickerShape}</span>
                            </div>
                          )}
                          {quote.stickerMaterial && (
                            <div>
                              <span className="text-muted-foreground">Material:</span>{" "}
                              <span className="font-medium">{quote.stickerMaterial}</span>
                            </div>
                          )}
                          {quote.deadline && (
                            <div>
                              <span className="text-muted-foreground">Deadline:</span>{" "}
                              <span className="font-medium">{quote.deadline}</span>
                            </div>
                          )}
                          {quote.budget && (
                            <div>
                              <span className="text-muted-foreground">Budget:</span>{" "}
                              <span className="font-medium">{quote.budget}</span>
                            </div>
                          )}
                        </div>
                        {quote.description && (
                          <p className="text-sm text-muted-foreground whitespace-pre-wrap mb-3">
                            {quote.description}
                          </p>
                        )}
                        <p className="text-xs text-muted-foreground">
                          {new Date(quote.createdAt).toLocaleString()}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Subscribers Tab */}
          <TabsContent value="subscribers">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Newsletter Subscribers</CardTitle>
                  <CardDescription>Email subscribers list</CardDescription>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => utils.newsletter.list.invalidate()}
                  className="gap-2"
                >
                  <RefreshCw className="w-4 h-4" />
                  Refresh
                </Button>
              </CardHeader>
              <CardContent>
                {subscribersLoading ? (
                  <div className="flex justify-center py-8">
                    <Loader2 className="w-6 h-6 animate-spin" />
                  </div>
                ) : subscribers?.length === 0 ? (
                  <p className="text-center text-muted-foreground py-8">No subscribers yet</p>
                ) : (
                  <div className="space-y-2">
                    {subscribers?.map((sub) => (
                      <div key={sub.id} className="flex items-center justify-between border rounded-lg p-3">
                        <div>
                          <p className="font-medium">{sub.email}</p>
                          {sub.name && <p className="text-sm text-muted-foreground">{sub.name}</p>}
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {new Date(sub.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
