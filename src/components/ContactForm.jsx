import React from 'react';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const formSchema = z.object({
  name: z.string().min(2, { message: "Name required" }),
  email: z.string().email({ message: "Invalid email" }),
  phone: z.string().min(5, { message: "Phone required" }),
  message: z.string().min(10, { message: "Share your vision" }),
});

const ContactForm = () => {
  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", email: "", phone: "", message: "" },
  });

  const onSubmit = (values) => {
    console.log(values);
    alert("Briefing request sent to the concierge.");
  };

  return (
    <section id="contact" className="bg-black py-40 px-6 selection:bg-white selection:text-black relative">
      <div className="container max-w-4xl mx-auto relative z-10">
        
        <div className="text-center mb-20">
          <span className="block text-[var(--fs-xs)] uppercase tracking-[1em] text-white mb-6 font-heading font-bold">The Briefing</span>
          <h2 className="text-[var(--fs-lg)] md:text-[var(--fs-xl)] font-heading uppercase text-white tracking-tighter">Inquire<span className="text-white">.</span></h2>
          <p className="mt-12 text-[10px] text-white uppercase tracking-[0.6em] px-6 max-w-lg mx-auto leading-relaxed font-bold">
            Private viewings by appointment only. Secure your allocation.
          </p>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem className="space-y-4">
                    <FormLabel className="text-[var(--fs-xs)] uppercase tracking-[0.4em] text-white font-heading font-bold">Full Name</FormLabel>
                    <FormControl>
                      <Input placeholder="CLIENT NAME" className="bg-black border-0 border-b-2 border-white rounded-none h-16 text-white focus-visible:ring-0 focus-visible:border-white transition-colors placeholder:text-white/20 font-bold" {...field} />
                    </FormControl>
                    <FormMessage className="text-[10px] text-red-500 uppercase font-bold" />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem className="space-y-4">
                    <FormLabel className="text-[var(--fs-xs)] uppercase tracking-[0.4em] text-white font-heading font-bold">Email Address</FormLabel>
                    <FormControl>
                      <Input placeholder="CLIENT@PRECISION.COM" className="bg-black border-0 border-b-2 border-white rounded-none h-16 text-white focus-visible:ring-0 focus-visible:border-white transition-colors placeholder:text-white/20 font-bold" {...field} />
                    </FormControl>
                    <FormMessage className="text-[10px] text-red-500 uppercase font-bold" />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem className="space-y-4">
                  <FormLabel className="text-[var(--fs-xs)] uppercase tracking-[0.4em] text-white font-heading font-bold">Contact Number</FormLabel>
                  <FormControl>
                    <Input placeholder="+971 -- --- ----" className="bg-black border-0 border-b-2 border-white rounded-none h-16 text-white focus-visible:ring-0 focus-visible:border-white transition-colors placeholder:text-white/20 font-bold" {...field} />
                  </FormControl>
                  <FormMessage className="text-[10px] text-red-500 uppercase font-bold" />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem className="space-y-4">
                  <FormLabel className="text-[var(--fs-xs)] uppercase tracking-[0.4em] text-white font-heading font-bold">The Vision</FormLabel>
                  <FormControl>
                    <Textarea placeholder="DESCRIBE YOUR ARCHITECTURAL REQUIREMENT..." className="bg-black border-0 border-b-2 border-white rounded-none min-h-[150px] text-white focus-visible:ring-0 focus-visible:border-white transition-colors resize-none placeholder:text-white/20 font-bold" {...field} />
                  </FormControl>
                  <FormMessage className="text-[10px] text-red-500 uppercase font-bold" />
                </FormItem>
              )}
            />

            <Button type="submit" className="w-full h-24 bg-white text-black hover:bg-black hover:text-white border-2 border-white text-[10px] tracking-[1em] font-heading uppercase rounded-none transition-all duration-700 shadow-2xl font-bold">
              Submit Briefing
            </Button>
          </form>
        </Form>
      </div>
    </section>
  );
};

export default ContactForm;
