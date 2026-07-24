import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useCreateSupportTicket } from "@workspace/api-client-react";
import { useToast } from "@/components/ui/use-toast";
import { useAuth } from "@workspace/replit-auth-web";
import { useEffect } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { MessageSquare, MapPin, Phone, CheckCircle2 } from "lucide-react";

const ticketSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().optional(),
  subject: z.string().min(5, "Subject is required"),
  message: z.string().min(10, "Please provide more details in your message"),
});

type TicketValues = z.infer<typeof ticketSchema>;

export default function CustomerCarePage() {
  const { toast } = useToast();
  const { user } = useAuth();
  const createTicket = useCreateSupportTicket();

  const form = useForm<TicketValues>({
    resolver: zodResolver(ticketSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    },
  });

  useEffect(() => {
    if (user) {
      form.setValue("name", `${user.firstName || ''} ${user.lastName || ''}`.trim() || "");
      form.setValue("email", user.email || "");
    }
  }, [user, form]);

  const onSubmit = (data: TicketValues) => {
    createTicket.mutate({ data }, {
      onSuccess: () => {
        form.reset({
          name: user ? `${user.firstName || ''} ${user.lastName || ''}`.trim() : "",
          email: user?.email || "",
          phone: "",
          subject: "",
          message: "",
        });
        toast({
          title: "Message Sent",
          description: "We've received your inquiry and will get back to you within 24 hours.",
        });
      },
      onError: () => {
        toast({
          title: "Error",
          description: "Something went wrong sending your message. Please try again.",
          variant: "destructive",
        });
      }
    });
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="bg-primary pt-16 pb-20 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">How can we help?</h1>
        <p className="text-primary-foreground/80 max-w-xl mx-auto text-lg">
          Whether you have a question about a product, delivery, or returns, the Zage team is here for you.
        </p>
      </div>

      <div className="container mx-auto px-4 md:px-6 -mt-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
          
          {/* Contact Form */}
          <div className="lg:col-span-3 bg-card rounded-2xl shadow-xl shadow-black/5 border border-border p-6 md:p-10">
            {createTicket.isSuccess ? (
              <div className="flex flex-col items-center justify-center text-center py-16 h-full">
                <div className="h-20 w-20 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center text-green-600 dark:text-green-400 mb-6">
                  <CheckCircle2 className="h-10 w-10" />
                </div>
                <h3 className="text-2xl font-display font-bold mb-3">Ticket Submitted</h3>
                <p className="text-muted-foreground mb-8 max-w-sm">
                  Thank you for reaching out. A Zage support representative will review your message and reply to your email shortly.
                </p>
                <Button onClick={() => createTicket.reset()} variant="outline">
                  Send another message
                </Button>
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-display font-bold mb-6 flex items-center gap-3">
                  <MessageSquare className="h-6 w-6 text-primary" /> Send us a message
                </h2>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Full Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Aliyu Ibrahim" className="bg-accent/30" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email Address</FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="aliyu@example.com" className="bg-accent/30" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Phone (Optional)</FormLabel>
                            <FormControl>
                              <Input placeholder="0800 000 0000" className="bg-accent/30" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="subject"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Subject</FormLabel>
                            <FormControl>
                              <Input placeholder="Order inquiry" className="bg-accent/30" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Message</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="How can we help you today?" 
                              className="bg-accent/30 min-h-[150px] resize-none" 
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button 
                      type="submit" 
                      className="w-full h-12 text-base font-bold shadow-md shadow-primary/20 mt-4"
                      disabled={createTicket.isPending}
                    >
                      {createTicket.isPending ? "Sending..." : "Submit Ticket"}
                    </Button>
                  </form>
                </Form>
              </>
            )}
          </div>

          {/* Contact Info & FAQ */}
          <div className="lg:col-span-2 space-y-8">
            
            <div className="bg-secondary rounded-2xl p-8 text-secondary-foreground shadow-lg">
              <h3 className="text-xl font-display font-bold mb-4">Fastest way to reach us</h3>
              <p className="mb-6 opacity-90 font-medium leading-relaxed">
                Need an immediate answer? Chat with us directly on WhatsApp.
              </p>
              <Button asChild className="w-full bg-white text-secondary-foreground hover:bg-white/90 h-14 text-lg font-bold shadow-sm">
                <a href="#" target="_blank" rel="noreferrer">
                  Chat on WhatsApp
                </a>
              </Button>
            </div>

            <div className="bg-card border border-border rounded-2xl p-8 shadow-sm">
              <div className="flex gap-4 mb-6">
                <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold font-display text-lg">Office Location</h4>
                  <p className="text-muted-foreground mt-1">Zage Technologies<br/>Kano State, Nigeria</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold font-display text-lg">Phone Support</h4>
                  <p className="text-muted-foreground mt-1">+234 (0) 800 ZAGE TECH<br/>Mon-Sat: 9AM - 6PM</p>
                </div>
              </div>
            </div>

            <div className="px-2">
              <h3 className="text-xl font-display font-bold mb-4">Common Questions</h3>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1" className="border-border">
                  <AccordionTrigger className="font-semibold">Do you deliver outside Kano?</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">
                    Currently, we focus on providing the fastest, most reliable delivery within Kano State. We plan to expand our shipping zones in the future.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2" className="border-border">
                  <AccordionTrigger className="font-semibold">Are the phones brand new?</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">
                    Yes, all products sold at Zage Technologies are 100% brand new, authentic, and come with standard manufacturer warranties unless explicitly stated otherwise.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3" className="border-border">
                  <AccordionTrigger className="font-semibold">What is your return policy?</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">
                    We accept returns within 7 days of purchase for items that are defective out of the box. Items must be in their original packaging with all accessories.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
