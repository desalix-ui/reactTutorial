import { Code } from "lucide-react";
import { User } from "lucide-react";
import { HeartHandshake } from "lucide-react";

export const AboutSection = () => {
    return (
        <section id="about" className="py-24 px-4 relatve">
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                    About <span className="text-primary">Me</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    {/* Col1 */}
                    <div className="space-y-5">
                        <h3 className="text-2xl font-semibold">Passionate web developer & tech creator</h3>
                        <p className="text-muted-foreground">
                            I'm a front-end developer and multidisciplinary designer with more than 15 years of experience making the world more usable and accessible one interaction at a time.
                        </p>
                        <p className="text-muted-foreground">
                            In my career, I've worked closely with stakeholders to shape requirements, always balancing user needs with business goals and technical realities. From brainstorming new features to delight users, to streamlining processes and pushing for innovative products, I focus on creating lasting value. By staying on top of user behavior, market trends, and continuously improving my methods, I help drive cross-functional collaboration and cultural change.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
                            <a href="#contact" className="cosmic-button">
                                {" "}
                                Get in touch
                            </a>
                            <a href="#contact" className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/15 transition-colors duration-300">
                                {" "}
                                Download CV
                            </a>
                        </div>
                    </div>

                    {/* Col2 */}
                    <div className="grid grid-cols-1 gap-6">
                        <div className="gradient-border p-6 card-hover">
                            <div className="flex items-start gap-4">
                                <div classname="p-4 rounded-full bg-primary/10">
                                    <Code className="h-6 w-6 text-primary" />
                                </div>
                                <div className="text-left">
                                    <h4 className="font-semibold text-lg">Web Development</h4>
                                    <p className="text-muted-foreground">Creating responsive and accessible websites and applications with React and Vue.</p>
                                </div>
                            </div>
                        </div>
                        <div className="gradient-border p-6 card-hover">
                            <div className="flex items-start gap-4">
                                <div classname="p-4 rounded-full bg-primary/10">
                                    <User className="h-6 w-6 text-primary" />
                                </div>
                                    <div className="text-left">
                                        <h4 className="font-semibold text-lg">UI/UX Design</h4>
                                        <p className="text-muted-foreground">Designing intuitive and accessible user interfaces and seamless user experiences</p>
                                    </div>
                            </div>
                        </div>
                        <div className="gradient-border p-6 card-hover">
                            <div className="flex items-start gap-4">
                                <div classname="p-4 rounded-full bg-primary/10">
                                    <HeartHandshake className="h-6 w-6 text-primary" />
                                </div>
                                <div className="text-left">
                                        <h4 className="font-semibold text-lg">UX Management</h4>
                                        <p className="text-muted-foreground">Fostering a high performance, collaborative environment through radical honesty and a worker-centered approach.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};