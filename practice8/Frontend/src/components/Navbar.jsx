import headerLogo from '../assets/headerLogo.png'
import { AiOutlineMenu } from "react-icons/ai";

const Navbar = () => {
  return (
    <nav className='fixed top-0 left-0 w-full z-50 bg-transparent  px-4 sm:px-6 lg:px-8'>
    <section className="flex items-center justify-between">
      
      {/* LEFT */}
      <div className="n flex items-center gap-3 p-2 rounded-br-xl">
        <img
          src={headerLogo}
          alt="Daily College Indore logo"
          className="w-8 h-8 md:w-10 md:h-10 object-contain"
        />

        <span className="w-[1.5px] h-8 md:h-10 bg-red-600"></span>

        <div className="h-8 md:h-10 flex flex-col justify-center leading-tight">
          <div className="text-red-700 font-semibold text-base md:text-lg -mb-1">
            DC
          </div>
          <div className="text-red-400 text-[9px] md:text-xs">
            Education since 1820
          </div>
        </div>

        <span className="text-sm md:text-base font-semibold text-gray-900 whitespace-nowrap">
          Daily, College Indore
        </span>
      </div>

      {/* RIGHT */}
      <div className="m hidden md:flex items-center gap-6 text-white text-sm">
        <div className="flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M4 4l8 8 8-8" />
            <rect x="4" y="4" width="16" height="16" />
          </svg>
          <span>contact@dailycollege.org</span>
        </div>

        <div className="flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M22 16.92V20a2 2 0 0 1-2.18 2A19.8 19.8 0 0 1 3 5.18 2 2 0 0 1 5 3h3.09a2 2 0 0 1 2 1.72l.57 4.57a2 2 0 0 1-.55 1.73l-1.27 1.27a16 16 0 0 0 6.59 6.59l1.27-1.27a2 2 0 0 1 1.73-.55l4.57.57A2 2 0 0 1 22 16.92z" />
          </svg>
          <span>91 (0731) 2719000</span>
        </div>

        <button className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-md font-semibold">
          ERP Login
        </button>
        <div className=" cursor-pointer text-2xl mr-4">
      <AiOutlineMenu />
    </div>
      </div>

    </section>
    </nav>
  )
}

export default Navbar
