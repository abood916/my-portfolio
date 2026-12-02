import Image from "next/image";
import { FaLinkedin , FaGithub, FaGraduationCap, FaEnvelope } from "react-icons/fa6";
export default function HeroPage () {
    return (
        <section className="relative h-auto overflow-hidden bg-gray-950 px-4 sm:px-6 lg:px-12 xl:px-20 pt-24 sm:pt-28 lg:pt-32 pb-4 sm:pb-6">
            <div className="max-w-7xl mx-auto flex flex-col-reverse lg:flex-row items-center sm:items-start gap-10 lg:gap-16">
                
                <span className="text-purple-300 text-2xl font-medium leading-relaxed">
                    Hi, I am <br/> 
                    <span className="font-extrabold text-2xl sm:text-3xl lg:text-4xl text-purple-200">
                        Abdelrahman <span className="text-purple-600">
                            Al-Shafie</span>
                            <br />
                            <h2 className="text-2xl sm:text-3xl lg:text-4xl text-purple-600 font-semibold">
                                Junior Full Stack Developer
                            </h2>
                    </span>

                    <p className="text-xs sm:text-lg mt-3">
                        I build modern, scalable and user-friendly web <br /> application using the latest technologies.
                    </p>

                    <div className="flex items-center lg:text-left gap-4">
                    <a 
                        href="/Projects"
                        className="inline-flex items-center text-purple-300 font-semibold gap-2 py-3 px-3 sm:px-5 lg:px-6 bg-purple-600 rounded-full mt-3 shadow-lg hover:shadow-purple-900"
                        >
                        View my projects
                    </a>
                
                    <a 
                        href="https://www.linkedin.com/in/abdelrahman-alshafie-237735352/"
                        target="_blank"
                        className="rounded-full border border-none bg-purple-950 px-2 py-2 text-purple-300"
                        >
                        <FaLinkedin size={30} />
                    </a>

                    <a 
                    href="https://github.com/abood916"
                    target="_blank"
                    className="rounded-full border border-purple-300 bg-purple-950 px-2 py-2 text-purple-300"
                    >
                        <FaGithub size={30} />
                    </a>
                </div>
                </span>

                

                     <div className="flex-1 flex justify-center lg:justify-end">
                            <Image
                                src="/images/portfolio_profile.png"
                                alt="Abdelrahman Alshafie"
                                width={600}
                                height={600}
                                className="w-full max-w-xs sm:max-w-sm lg:max-w-md h-auto rounded-3xl"
                            />
                    </div>
            </div>

            <div className="relative border-none bg-gray-950 border px-4 sm:px-6 lg:px-12 py-2 sm:py-4 leading-relaxed">
                <div className="rounded-3xl border border-purple-700 bg-purple-950/10 backdrop-blur-sm p-6 sm:p-8 lg:p-10 shadow-lg shadow-purple-900/20">
                
                    <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 items-center justify-between">
                        <div className="flex-1">
                            <h1 className="font-extrabold text-3xl text-purple-300 mb-2">
                                About <span className="text-purple-600">Me</span> 
                            </h1>
                            <p className="font-semibold text-purple-300 leading-relaxed">I am a passionate full stack developer, currently learning <br /> and building with Next.js, Node.js, Express.js and mongoDB. <br />I love turning ideas into real world web application and <br /> continuously improving my skills in modern web development.</p>
                        </div>

                    <div className="flex-1 leading-relaxed space-y-4 sm:space-y-6 lg:space-y-8">

                        <div className="flex items-center gap-2">
                            <div className="flex justify-center w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 text-purple-300 shrink-0">
                                <FaGraduationCap size={35} />
                            </div>
                        <div>
                            <h2 className="font-bold text-purple-400 text-xl">
                                Education
                            </h2>
                            <p className="font-semibold text-l text-purple-300 mb-3">
                                .B.A English & Russian Languages. {" Self-taught Web Developer"}
                            </p>
                        </div>
                    </div>    
                        
                        <div className="flex items-center gap-2">
                            <div className="flex justify-center w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 text-purple-300 shrink-0">
                                <FaEnvelope size={30} />
                            </div>

                            <div>
                                <h2 className="font-bold text-purple-400 text-xl">
                                    Email
                                </h2>
                                <p className="font-semibold text-l text-purple-300">
                                    aboodalshafie38@gmail.com 
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        </section>
        
    )
}