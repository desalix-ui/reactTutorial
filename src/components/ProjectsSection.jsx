import { ExternalLink, Github } from "lucide-react";

const projects = [
    {
        id: 1,
        title: "KrogerVision AR",
        description: "Retailers have been struggling to find a truly useful way to incorporate AR into their shopping experiences for years. We decided to keep it simple and provide value to our customers with supplemental info and bright, bold call-outs of important and helpful information - like allergens, calorie counts, or recommended pairings.",
        image: "/projects/krogervision-ar.jpg",
        tags: ["Mobile apps", "AR", "Hackathons", "UX", "UI", "Patents"],
        githubURL: "#",
        demoURL: "#",
    },
    {
        id: 2,
        title: "EDGE website",
        description: "After NRF, the marketing and sales team took EDGE global with appearances at conferences around Europe and Asia. To support this push into international markets, we needed multilingual support and a place for our video content and testimonials. I designed and developed these new features in a quick 2 week sprint.",
        image: "/projects/edgeshelf.png",
        tags: ["Javascript", "CSS", "HTML", "UX", "Front-end development", "Git"],
        githubURL: "#",
        demoURL: "#",
    },
    {
        id: 3,
        title: "Starseeker",
        description: "Taking and giving tours around campus is tricky - statues move around periodically, and remembering where everything is and what's available for friends & family to see during their visits is very difficult. To solve this, my hackathon team created a prototype of our app called Starseeker. Named after a cartographer from Hearthstone, this app would help visitors and tour guides to navigate and collect points of interest around campus.",
        image: "/projects/starseeker.png",
        tags: ["UX", "UI", "Mobile apps", "Figma", "Strategy", "AR", "Hackathons"],
        githubURL: "#",
        demoURL: "#",
    },
    {
        id: 4,
        title: "Cubimals",
        description: "Fast paced bullet hell featuring cute cube animals and a cranky dungeon master.  Your goal is to beat the DM's one shot campaign, consisting of 3 maps.  The DM will spawn enemies for you to fight.  You will also collect dice during and after completing a map.  You can roll your dice anytime to give your player powerups.  WATCH OUT!  If you roll too many power up dice you will anger the DM making the enemies much more powerful.  Good luck and enjoy CUBIMALS.",
        image: "/projects/cubimals.png",
        tags: ["Game Jam", "Character design", "3d modeling"],
        githubURL: "#",
        demoURL: "#",
    },
    {
        id: 5,
        title: "Gameplay First Game Jams",
        description: "In 2022, I joined the Game Jam planning committee. The committee decided to rebrand the annual unofficial Blizzard Game Jam, so I took the lead on this part of the planning.",
        image: "/projects/severe-snowstorm.png",
        tags: ["Game Jam", "UX", "Branding", "Workshops", "Strategy"],
        githubURL: "#",
        demoURL: "#",
    },
    {
        id: 6,
        title: "Breaktime",
        description: "After watching a talk on bringing delight to users during Figma's conFig 2023, I started wondering how we could bring delight to Activision, Blizzard, and King employees. I made a special goal for the year to design and ship, with the help of the SupportDesk dev team, at least 1 game that would be hidden somewhere on the site.",
        image: "/projects/breaktime.png",
        tags: ["Hackathons", "UX", "Strategy", "Game design"],
        githubURL: "#",
        demoURL: "#",
    },
]

export const ProjectsSection = () => {
    return (
        <section id="projects" className="py-24 px-4 relative">
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
                    {" "}
                    Featured <span className="text-primary">Projects</span>
                </h2>

                <p className="text-center text-muted mb-12 max-w-2xl mx-auto">
                    Peruse a selection of my best work to date.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, key) => (
                        <div key={key} className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover">
                            <div className="h-48 overflow-hidden">
                                <img
                                src={project.image}
                                alt={project.title}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                            </div>
                            
                            <div className="p-6">
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {project.tags.map((tag) => (
                                        <span className="px-2 py-1 text-xs font-medium rounded-full bg-secondary text-secondary-foreground">
                                            {tag}
                                        </span>
                                    ))}
                                </div>


                                <h3 className="text-xl font-semibold margin-bottom-1">{project.title}</h3>
                                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{project.description}</p>
                                <div className="flex justify-between items-center">
                                    <div className="flex space-x-3">
                                        <a
                                        href={project.demoURL}
                                        target="_blank"
                                        className="text-foreground/80 hover:text-primary transition-colors duration-300">
                                            <ExternalLink size={20} />
                                        </a>
                                        <a href={project.githubURL}
                                        target="_blank"
                                        className="text-foreground/80 hover:text-primary transition-colors duration-300">
                                            <Github size={20} />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <a className="cosmic-button w-fit flex items-center mx-auto gap-2 motion-safe:animate-bounce duration-500" href="https://github.com/banbanbana" target="_blank">
                        <Github /> Check out my Github <ExternalLink size={16} />
                    </a>
                </div>
            </div>
        </section>
    )
}