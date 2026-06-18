import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { Code2, Award, GraduationCap, ArrowUpRight } from "lucide-react";

// Stat Badge Component
const StatBadge = ({ icon, label, value, desc, delay }: { icon: ReactNode, label: string, value: string, desc: string, delay: number }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay }}
            viewport={{ once: true }}
            className="relative p-5 rounded-2xl bg-gray-900/40 backdrop-blur-md border border-white/5 hover:border-white/10 transition-all group overflow-hidden"
        >
            <div className="flex items-center justify-between gap-4 relative z-10">
                <div className="flex items-center gap-4">
                    <div className="p-3 rounded-full bg-blue-500/10 text-blue-400 group-hover:bg-blue-500/20 transition-colors shrink-0">
                        {icon}
                    </div>
                    <div>
                        <h4 className="text-xl font-bold text-white group-hover:text-blue-200 transition-colors mb-1">{label}</h4>
                        <p className="text-xs text-gray-500 line-clamp-1">{desc}</p>
                    </div>
                </div>

                <div className="text-right shrink-0">
                    <span className="block text-3xl font-bold text-white leading-tight">{value}</span>
                    <div className="flex items-center gap-1 justify-end mt-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                        <span className="text-[10px] text-gray-400 uppercase tracking-wider">Live</span>
                    </div>
                </div>
            </div>

            {/* Bottom Animated Line */}
            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-transparent overflow-hidden">
                <motion.div
                    className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
                    initial={{ width: "0%" }}
                    whileInView={{ width: "100%" }}
                    transition={{ duration: 1.5, delay: delay + 0.2, ease: "circOut" }}
                />
            </div>

            <ArrowUpRight className="absolute top-3 right-3 text-gray-700/50 group-hover:text-white/20 transition-colors" size={14} />
        </motion.div>
    );
};

// Timeline Item Component
const TimelineItem = ({ year, title, place, desc, delay }: { year: string, title: string, place: string, desc: string, delay: number }) => (
    <motion.div
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay }}
        viewport={{ once: true }}
        className="relative pl-8 border-l-2 border-gray-800 hover:border-blue-500/50 transition-colors py-2 group"
    >
        <div className="absolute -left-[9px] top-6 w-4 h-4 rounded-full bg-gray-900 border-2 border-blue-500 group-hover:bg-blue-500 transition-colors" />
        <span className="text-sm text-blue-400 font-mono mb-1 block">{year}</span>
        <h4 className="text-lg font-bold text-white group-hover:text-blue-200 transition-colors">{title}</h4>
        <p className="text-sm text-gray-400 font-medium mb-2">{place}</p>
        <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
    </motion.div>
);

const About = () => {
    return (
        <section id="about" className="py-20 relative">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                >
                    <div className="flex items-center gap-2 mb-8">
                        <span className="w-12 h-1 bg-blue-600 rounded-full"></span>
                        <span className="text-blue-600 font-medium tracking-wider uppercase">
                            About Me
                        </span>
                    </div>

                    <div className="grid md:grid-cols-2 gap-16 items-start">
                        {/* Left Column: Intro */}
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">Who Am I?</h2>
                            <h3 className="text-xl md:text-2xl font-bold text-blue-400 mb-6">
                                I'm Alexander Erick, an Information Systems Student & Full-Stack Developer
                            </h3>
                            <div className="space-y-6 text-gray-300 leading-relaxed text-lg">
                                <p>
                                    With a background in Information Systems, I have hands-on experience in full-stack software development, database management, and enterprise application design. I am skilled in implementing AI-driven data pipelines and document processing solutions using Large Language Models (LLMs).
                                </p>
                                <p>
                                    Through academic coursework, my internship as Data Analyst at PT Radio Fiskaria Jaya (Suara Surabaya), and my role as Administrative Assistant at the Rector's Secretariat, I have built practical expertise in system development, database architecture, and digital workflow automation.
                                </p>
                                <p>
                                    I am eager to contribute to digital transformation initiatives, particularly in enterprise software development and IT governance, leveraging my cross-platform development skills across web, mobile, and desktop platforms.
                                </p>
                            </div>
                        </div>

                        {/* Right Column: Stat Badges (Vertical Stack) */}
                        <div className="grid grid-cols-1 gap-6">
                            <StatBadge
                                icon={<Code2 size={24} />}
                                label="Total Projects"
                                value="7"
                                desc="Web, mobile, desktop & AI applications"
                                delay={0.2}
                            />
                            <StatBadge
                                icon={<Award size={24} />}
                                label="Certificates"
                                value="6"
                                desc="Google, NVIDIA, AWS credentials"
                                delay={0.4}
                            />
                            <StatBadge
                                icon={<GraduationCap size={24} />}
                                label="GPA"
                                value="3.85"
                                desc="Information Systems - ISTTS"
                                delay={0.6}
                            />
                        </div>
                    </div>

                    {/* Timeline - Full Width Bottom (Horizontal) */}
                    <div className="mt-16 bg-gray-900/30 p-8 rounded-2xl border border-white/5 backdrop-blur-sm">
                        <h3 className="text-xl font-bold text-white mb-8 flex items-center gap-2">
                            <span className="text-blue-500">#</span> My Journey
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <TimelineItem
                                year="Feb 2026 - Jun 2026"
                                title="Data Analyst Intern"
                                place="PT Radio Fiskaria Jaya (Suara Surabaya)"
                                desc="Developed an automated report classification system using LLMs to categorize raw listener documents into structured spreadsheets. Implemented robust data extraction and deduplication logic, and spearheaded system digitization initiatives."
                                delay={0.2}
                            />
                            <TimelineItem
                                year="Aug 2023 - Present"
                                title="Administrative Assistant - Rector's Secretariat"
                                place="ISTTS (Surabaya)"
                                desc="Managed official institutional documents and records, including partnership agreements and scholarship data through the university's web-based information systems. Contributed to structuring datasets for the ISTTS informational chatbot."
                                delay={0.4}
                            />
                            <TimelineItem
                                year="2025-2026"
                                title="Coordinator of Internal Development & Events"
                                place="HIMA SIB ISTTS"
                                desc="Oversaw internal development programs, tracked participation metrics, and evaluated event outcomes using structured documentation and reporting methods."
                                delay={0.6}
                            />
                            <TimelineItem
                                year="2024 - 2025"
                                title="Head of Public Relations"
                                place="IEEE Student Branch ISTTS"
                                desc="Coordinated event documentation, managed participant databases, and supported communication for outreach programs and workshops."
                                delay={0.8}
                            />
                            <TimelineItem
                                year="2023 - 2025"
                                title="Chairperson Catholic Student Association (KMK) – ISTTS"
                                place="Campus Activity Unit"
                                desc="Led cross-functional teams and coordinated multiple programs with strict timelines. Oversaw internal systems, documentation, and digital communication processes."
                                delay={1.0}
                            />
                            <TimelineItem
                                year="2025"
                                title="Secretary & Treasurer Google IOX Surabaya"
                                place="Community"
                                desc="Managed financial records, budget tracking, and structured documentation for event operations, ensuring accuracy and transparency in reporting."
                                delay={1.2}
                            />
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
