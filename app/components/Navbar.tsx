
export default function NavbarPage() {
    return (
        <nav className="fixed mt-2 top-0 left-0 z-50 border-none w-full border-b border-gray-700 bg-gray-950 backdrop-blur-lg">
            <div className="mx-auto flex max-w-7xl items-center justify-between p-3 sm:p-4 ">

                <div>
                    <span className="text-xl sm:text-2xl font-bold text-purple-500">
                    {"</>"}
                </span>
                <span className="font-bold text-white text-lg sm:text-xl md:text-2xl whitespace-nowrap">Abdelrahman <span className="text-purple-600">Alshafie</span>
                </span>
                </div>
                
                
                <a 
                href="\Abdelrahman_Alshafie_CV.pdf"
                download
                className="rounded-full border-2 border-purple-800 text-white font-semibold px-3 sm:px-4 md:px-5 py-2 text-xs sm:text-sm hover:bg-purple-600 transition-all duration-300"
                >
                    Download CV 
                </a>
            </div>
            
        </nav>
    )
}