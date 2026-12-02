import { FaReact , FaNodeJs , FaHtml5 , FaCircleCheck , FaGithub, FaRegCircleCheck } from "react-icons/fa6"
import { SiNextdotjs , SiJavascript , SiExpress , SiMongodb , SiTypescript , SiTailwindcss , SiCplusplus } from "react-icons/si"

const skills = [
    {name: "Next.js", icon: <SiNextdotjs size={40} className="text-blue-700" />},
    {name: "React", icon: <FaReact size={28} className="text-cyan-400" />},
    {name: "TypeScript", icon: <SiTypescript size={28} className="text-blue-400" />},
    {name: "Tailwind CSS", icon: <SiTailwindcss size={28} className="text-sky-400" />},
    {name: "HTML", icon: <FaHtml5 size={28} className="text-orange-500" />},
    {name: "Java Script", icon: <SiJavascript size={28} className="text-yellow-500" />},
    {name: "Node.js", icon: <FaNodeJs size={28} className="text-green-400" />},
    {name: "Express.js", icon: <SiExpress size={28} />},
    {name: "MongoDB", icon: <SiMongodb size={28} className="text-emerald-400"/>},
    {name: "Git & Github", icon: <FaGithub size={28} />},
    
]

const highlights = [
    "Frontend Development",
    "Backend Development",
    "Database Management",
    "Version Control",
    "Problem Solving",
]
export default function SkillsPage () {
    return (
        <section className="bg-gray-950 text-purple-200 py-4 sm:py-6 px-4 sm:px-6 lg:px-12 xl:px-20 leading-relaxed">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-2xl sm:text-3xl font-bold mb-6">
                    My <span className="text-purple-700">Skills</span>
                </h1>

                <div className="flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-10">
                    
                        <div className="w-full lg:w-2/3 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                            {skills.map((skill) => (    
                                <div key={skill.name}
                                className="flex flex-col items-center justify-center gap-2 p-4 rounded-3xl bg-[#181622]/70 backdrop-blur-sm border border-x-2 border-t-2 border-purple-500/15 hover:-translate-y-2 hover:scale-105 hover:shadow-lg hover:shadow-purple-600/30 transition-transform duration-300"
                                >
                                    {skill.icon}
                                    <span className="text-sm font-medium text-purple-100">{skill.name}</span>
                                </div>
                            ))}
                        </div>

                        <div className="w-full lg:w-1/3 lg:border-l lg:border-purple-900/50 lg:pl-8 space-y-4">
                            {highlights.map((item) => (
                                <div key={item} className="flex items-center gap-3 text-purple-200">
                                    <FaCircleCheck className="text-purple-500 shrink-0" size={18} />
                                    <span className="text-sm sm:text-base font-medium">{item}</span>
                                </div>
                                    ))}
                                </div>
                </div>
            </div>

        </section>
    )
}