import { Dribbble, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { butterfly } from "@lucide/lab";
import { Icon } from 'lucide-react';
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";


export const ContactSection = () => {
    const {toast} = useToast();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault()

        setIsSubmitting(true);

        setTimeout(() => {
            toast({
                title: "Message sent!",
                description: "Thank you for your message. I'll get back to you soon."
            })
            setIsSubmitting(false);
        }, 1500);

    };
    return (
        <section
        id="contact"
        className="py-24 px-4 relative bg-secondary/3-">
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
                Get in <span className="text-primary">touch</span>
                </h2>
                <p className="text-center text-muted-foreground mb-12 mw-2xl mx-auto">
                    Let's make something awesome together.
                </p>
                <div className="grid grid-cols1 md:grid-cols-2 gap-12">
                    <div className="space-y-8">
                        <h3 className="text-2xl font-semibold mb-6">Contact info</h3>

                        <div className="space-y-6 justify-center">
                            <div className="flex items-start space-x-4">
                                <div className="p-3 rounded-full bg-primary/10">
                                    <Mail className="h-6 w-6 text-primary" />
                                </div>
                                <div>
                                    <h4 className="font-medium"> Email</h4>
                                    <a
                                    href="mailto:contact@desalixui.com"
                                    className="text-muted-foreground hover:text-primary transition-colors">
                                        contact@desalixui.com
                                    </a>
                                </div>
                            </div>
                            <div className="flex items-start space-x-4">
                                <div className="p-3 rounded-full bg-primary/10">
                                    <Phone className="h-6 w-6 text-primary" />
                                </div>
                                <div>
                                    <h4 className="font-medium"> Phone</h4>
                                    <a
                                    href="tel:+8201051509667"
                                    className="text-muted-foreground hover:text-primary transition-colors">
                                        +82 010 5150 9667
                                    </a>
                                </div>
                            </div>
                            <div className="flex items-start space-x-4">
                                <div className="p-3 rounded-full bg-primary/10">
                                    <MapPin className="h-6 w-6 text-primary" />
                                </div>
                                <div>
                                    <h4 className="font-medium"> Location</h4>
                                        Pyeongtaek, Gyeonggi, South Korea
                                </div>
                            </div>
                        </div>

                        <div className="pt-8">
                            <h4 className="font-medium mb-4">
                                Connect with me
                            </h4>
                            <div className="flex space-x-4 justify-center">
                                <a href="https://www.linkedin.com/in/akw-ui" target="_blank" aria-label="LinkedIn">
                                    <Linkedin />
                                </a>
                                <a href="https://bsky.app/profile/akw.bsky.social" target="_blank" aria-label="Bluesky">
                                    <Icon iconNode={butterfly} />
                                </a>
                                <a href="https://dribbble.com/akw-ui" target="_blank" aria-label="Dribbble">
                                    <Dribbble />
                                </a>
                            </div>
                        </div>
                    </div>

                    <div
                        className="bg-card p-8 rounded-lg shadow-xs"
                        onSubmit={handleSubmit}
                    >
                        <h3 className="text-2xl font-semibold mb-6">Send a message</h3>
                        <form className="space-y-6">
                            <div>
                                <label
                                htmlFor="name" className="block text-sm font-medium mb-2">
                                    Your name
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    required
                                    className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary"
                                    placeholder="Ashley Gavin..."
                                />

                                <label
                                htmlFor="email" className="block text-sm font-medium mb-2">
                                    Your email
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    required
                                    className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary"
                                    placeholder="ashley@whgs.com"
                                />

                                <label
                                htmlFor="message" className="block text-sm font-medium mb-2">
                                    What do you want to say?
                                </label>

                                <textarea
                                    id="message"
                                    name="message"
                                    required
                                    className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary resize-none"
                                    placeholder="I have some thoughts..."
                                />

                            </div>
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className={cn(
                                        "cosmic-button w-full flex items-center justify-center gap-2"
                                    )}>
                                    {isSubmitting ? "Sending..." : "Send Message"}
                                    <Send size="16" />
                                </button>                            
                        </form>
                    </div>
                </div>
            </div>
        </section>        
    );
};