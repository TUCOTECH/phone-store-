import { useState, useEffect } from "react";
import { useAuth } from "@workspace/replit-auth-web";
import { useGetUserProfile, useUpdateUserProfile, getGetUserProfileQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useToast } from "@/components/ui/use-toast";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { User, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "wouter";

const profileSchema = z.object({
  phone: z.string().min(10, "Phone number is too short").max(20, "Phone number is too long").optional().or(z.literal("")),
  address: z.string().min(5, "Address must be at least 5 characters").optional().or(z.literal("")),
});

type ProfileValues = z.infer<typeof profileSchema>;

export default function AccountPage() {
  const { user, isAuthenticated, isLoading: authLoading, login } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: profile, isLoading: profileLoading } = useGetUserProfile({
    query: { 
      enabled: isAuthenticated,
      queryKey: getGetUserProfileQueryKey()
    }
  });

  const updateProfile = useUpdateUserProfile();

  const form = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      phone: "",
      address: "",
    },
  });

  useEffect(() => {
    if (profile) {
      form.reset({
        phone: profile.phone || "",
        address: profile.address || "",
      });
    }
  }, [profile, form]);

  const onSubmit = (data: ProfileValues) => {
    updateProfile.mutate({ data }, {
      onSuccess: (updatedProfile) => {
        queryClient.setQueryData(getGetUserProfileQueryKey(), updatedProfile);
        toast({
          title: "Profile updated",
          description: "Your delivery details have been saved successfully.",
        });
      },
      onError: () => {
        toast({
          title: "Error",
          description: "Failed to update profile. Please try again.",
          variant: "destructive",
        });
      }
    });
  };

  if (authLoading || (isAuthenticated && profileLoading)) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="h-8 w-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 bg-accent/20">
        <div className="h-24 w-24 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6">
          <User className="h-12 w-12" />
        </div>
        <h1 className="text-3xl font-display font-bold mb-4 text-center">Your Account</h1>
        <p className="text-muted-foreground text-center mb-8 max-w-md">
          Log in to track orders, manage your delivery addresses, and securely speed up checkout.
        </p>
        <Button size="lg" className="rounded-full px-12 h-14 text-lg font-bold shadow-lg shadow-primary/20" onClick={login}>
          Log In or Register
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-accent/20 pb-24">
      <div className="bg-primary pt-12 pb-24 px-4">
        <div className="container mx-auto flex items-center gap-6">
          <div className="h-24 w-24 rounded-full bg-white border-4 border-white/20 shadow-xl overflow-hidden flex items-center justify-center shrink-0">
            {user?.profileImageUrl ? (
              <img src={user.profileImageUrl} alt={user.firstName || 'User'} className="w-full h-full object-cover" />
            ) : (
              <User className="h-10 w-10 text-primary" />
            )}
          </div>
          <div className="text-white">
            <h1 className="text-3xl md:text-4xl font-display font-bold mb-1">
              Welcome, {user?.firstName || 'Customer'}
            </h1>
            <p className="text-white/80 font-medium flex items-center gap-2">
              <Mail className="h-4 w-4" /> {user?.email}
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 -mt-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-1 space-y-4">
            <Card className="shadow-lg shadow-black/5 border-none">
              <CardContent className="p-0">
                <nav className="flex flex-col py-2">
                  <div className="px-6 py-4 border-l-4 border-primary bg-primary/5 text-primary font-medium">
                    Profile Details
                  </div>
                  <Link href="/products" className="px-6 py-4 text-muted-foreground hover:bg-accent transition-colors">
                    Order History
                  </Link>
                  <Link href="/customer-care" className="px-6 py-4 text-muted-foreground hover:bg-accent transition-colors">
                    Customer Support
                  </Link>
                </nav>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-2">
            <Card className="shadow-lg shadow-black/5 border-none">
              <CardHeader className="border-b border-border/50 pb-6 mb-6">
                <CardTitle className="text-2xl font-display">Delivery Information</CardTitle>
                <CardDescription>
                  Keep your phone and address up to date for fast and accurate deliveries in Kano.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center gap-2">
                            <Phone className="h-4 w-4 text-primary" /> Phone Number
                          </FormLabel>
                          <FormControl>
                            <Input placeholder="+234 800 000 0000" className="bg-accent/50 h-12" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="address"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center gap-2">
                            <MapPin className="h-4 w-4 text-primary" /> Delivery Address (Kano)
                          </FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="House number, Street, Area/Landmark, Kano State" 
                              className="bg-accent/50 resize-none" 
                              {...field} 
                            />
                          </FormControl>
                          <FormDescription>We currently offer prime delivery within Kano State.</FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button 
                      type="submit" 
                      className="w-full md:w-auto h-12 px-8 font-bold"
                      disabled={updateProfile.isPending}
                    >
                      {updateProfile.isPending ? "Saving..." : "Save Delivery Details"}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>

        </div>
      </div>
    </div>
  );
}
