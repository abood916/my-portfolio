import { FaLinkedin , FaGithub , FaEnvelope  } from "react-icons/fa6"

export default function ContactPage () {

    // const linkedin = {name: "Linkedin", icon: <FaLinkedin size={26} />};
    // const github = {name: "Github", icon: <FaGithub size={26} />};
    // const FaEnvelope = {name: "Me"}
    return (
        <section className="relative text-purple-200 bg-gray-950 px-4 sm:px-6 lg-px-12 xl:px-20 py-6 sm:py-8">
            <div className="max-w-7xl mx-auto">

                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 lg:gap-12">
                    <div>
                        <h2 className="text-2xl sm:text-3xl font-bold mb-2">
                            Get In <span className="text-purple-600">Touch</span> 
                        </h2>

                        <p className="text-sm sm:text-base text-purple-400 leading-relaxed font-sans">Have a project in mind or just want to say hi?<br /> Feel free to reach out.</p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-6 sm:gap-10">
                        <a
                        href="mailto:aboodalshafie38@gmail.com"
                        className="group flex flex-col gap-2 items-center text-center hover:-translate-y-1 transition duration-300"
                        >
                            <FaEnvelope size={24} 
                                className="text-purple-600 group-hover:text-purple-300 transition"
                            />

                            <span className="text-sm text-purple-300 font-sans">aboodalshafie@gmail.com</span>
                        </a>

                        <a 
                        href="mailto:https://www.linkedin.com/in/abdelrahman-alshafie-237735352/"
                        className="group flex flex-col items-center text-center gap-2 hover:-translate-y-1 transition duration-300"
                        >
                            <FaLinkedin
                               size={24}
                               className="text-purple-600 group-hover:text-purple-300 transition" 
                            />
                            <span className="text-sm text-purple-300 font-sans">
                                linkedin.com/abdelrahman-alshafie
                            </span>
                        </a>

                        <a 
                        href="mailto:https://github.com/abood916"
                        className="group flex flex-col items-center text-center gap-2 hover:-translate-y-1 transition duration-300"
                        >
                            <FaGithub 
                                size={24}
                                className="text-purple-600 group-hover:text-purple-300 transition"
                            />
                            <span className="text-purple-300 font-sans">github.com/abood916</span>
                                 

                        </a>
                    </div>
                </div>

            </div>
        </section>
    )
}