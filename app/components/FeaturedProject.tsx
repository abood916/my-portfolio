import Image from "next/image"
import { FaReact , FaNodeJs , FaGithub } from "react-icons/fa6"
import { SiNextdotjs , SiMongodb } from "react-icons/si"




export default function FeaturedProjectPage () {
    const nextDotJs = {name: "Next.js", icon: <SiNextdotjs />};
    const nodeDotJs = {name: "Node.js", icon: <FaNodeJs className="text-green-500" />, style: "bg-green-900/30 border-green-600/40"};
    const mongoDB = {name: "MongoDB", icon: <SiMongodb className="text-green-400" />, style: "bg-emerald-900/30 border-emerald-600/40"};
    const github = {name: "Github", icon: <FaGithub size={26} />};
        
    return (
        <section className="relative bg-gray-950 text-purple-200 px-4 sm:px-6 lg:px-16 xl:px-20 py-6 sm:py-8">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-2xl sm:text-3xl font-bold mb-3">
                    Featured <span className="text-purple-700">Projects</span>
                </h2>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                    <div className="group flex flex-col sm:flex-row gap-4 p-4 rounded-2xl border border-purple-500/15 bg-[#181622]/70 hover:translate-y-1 hover:shadow-lg hover:shadow-purple-700 transition duration-300">
                        <div className="relative w-full sm:w-48 h-40 sm:h-auto sm:min-h-[200px] shrink-0 overflow-hidden rounded-xl bg-gray-900">
                            <Image
                                src="/images/expense-tracker.png" 
                                alt="Expense Tracker Project"
                                fill // fill = Width , Height
                                className="object-fill transition-transform duration-300 group-hover:scale-105 rounded-2xl">
                            </Image> 
                        </div>

                        <div className="flex flex-col justify-between gap-3 flex-1">
                            <div>
                                <h2 className="text-purple-300 text-xl font-bold mb-1">
                                    Expense Tracker
                                </h2>
                                <p className="text-purple-400 font-sans">
                                    A modern app to track your expenses and manange your budget easily.
                                </p>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                <span className="inline-flex items-center gap-1.5 text-s text-purple-200 px-3 py-1 border-t-2 border-purple-300 rounded-full bg-[#181632]/70">
                                    {nextDotJs.icon}
                                    {nextDotJs.name} 
                                </span>

                                <span className={`inline-flex items-center gap-1.5 text-s text-purple-200 px-3 py-1 border-t-2 rounded-full ${nodeDotJs.style}`}>
                                    {nodeDotJs.icon}
                                    {nodeDotJs.name}
                                </span>

                                <span className={`inline-flex leading-relaxed items-center gap-1.5 text-s text-white px-3 py-1 border-t-2  rounded-full ${mongoDB.style}`}>
                                    {mongoDB.icon}
                                    {mongoDB.name}
                                </span>
                            </div>

                            <div className="flex flex-wrap gap-3 sm:gap-6">
                                <a 
                                href="https://my-second-next-app-41ff.vercel.app/"
                                className="leading-relaxed border-0.5 border-x-2 border-purple-400 hover:shadow-lg hover:scale-105 hover:translate-y-2 transition-transform duration-300 hover:shadow-purple-950 text-xl px-4 py-2 text-purple-200 rounded-full bg-purple-600"
                                >
                                    View Project
                                </a>

                                <a 
                                href="https://github.com/abood916/expense-tracker"
                                className="inline-flex items-center gap-1.5 bg-[#181632]/70 border-2 border-purple-200 p-2 hover:shadow-lg hover:scale-105 hover:translate-y-2 hover:shadow-purple-200 transition-transform duration-300 rounded-full"
                                >
                                    {github.icon}
                                    {github.name}
                                </a>
                            </div>

                        </div>
                    </div>



                    <div className="group flex flex-col sm:flex-row gap-4 p-4 rounded-2xl border border-purple-500/15 bg-[#181622]/70 hover:translate-y-1 hover:shadow-lg hover:shadow-purple-700 transition duration-300">
                        <div className="relative w-full sm:w-48 h-40 sm:h-auto sm:min-h-[200px] shrink-0 overflow-hidden rounded-xl bg-gray-900">
                            <Image
                                src="/images/dental-clinic.png" 
                                alt="Dental Clinic Management Project"
                                fill // fill = Width , Height
                                className="object-fill transition-transform duration-300 group-hover:scale-105 rounded-2xl">
                            </Image> 
                        </div>

                        <div className="flex flex-col justify-between gap-3 flex-1">
                            <div>
                                <h2 className="text-purple-300 text-xl font-bold mb-1">
                                    Dental Clinic Management System
                                </h2>
                                <p className="text-purple-400 font-sans">
                                    A complete system to manage patients, appointment and clinic operations.
                                </p>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                <span className="inline-flex items-center gap-1.5 text-s text-purple-200 px-3 py-1 border-t-2 border-purple-300 rounded-full bg-[#181632]/70">
                                    {nextDotJs.icon}
                                    {nextDotJs.name} 
                                </span>

                                <span className={`inline-flex items-center gap-1.5 text-s text-purple-200 px-3 py-1 border-t-2 rounded-full ${nodeDotJs.style}`}>
                                    {nodeDotJs.icon}
                                    {nodeDotJs.name}
                                </span>

                                <span className={`inline-flex leading-relaxed items-center gap-1.5 text-s text-white px-3 py-1 border-t-2  rounded-full ${mongoDB.style}`}>
                                    {mongoDB.icon}
                                    {mongoDB.name}
                                </span>
                            </div>

                            <div className="flex flex-wrap gap-3 sm:gap-6">
                                <a 
                                href="https://dental-clinic-system-q765.vercel.app/"
                                className="leading-relaxed border-0.5 border-x-2 border-purple-400 hover:shadow-lg hover:scale-105 hover:translate-y-2 transition-transform duration-300 hover:shadow-purple-950 text-xl px-4 py-2 text-purple-200 rounded-full bg-purple-600"
                                >
                                    View Project
                                </a>

                                <a 
                                href="https://github.com/abood916/dental-clinic-system"
                                className="inline-flex items-center gap-1.5 bg-[#181632]/70 border-2 border-purple-200 p-2 hover:shadow-lg hover:scale-105 hover:translate-y-2 hover:shadow-purple-200 transition-transform duration-300 rounded-full"
                                >
                                    {github.icon}
                                    {github.name}
                                </a>
                            </div>

                        </div>
                    </div>


                </div>
            </div>
        </section>
    )
}