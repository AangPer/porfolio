import Link from 'next/link'

export default function Home() {
  return (
    <div
      className={`flex h-screen w-full flex-col items-center justify-center p-24`}
    >
      <div className="relative h-[456px] w-[456px]">
        <Link
          className="group absolute left-[90%] flex max-w-max rounded-xl bg-white px-6 py-3 text-black transition-all animate-fade-left animate-delay-[500ms] animate-once"
          href="/about"
        >
          <span className="font-titillium z-10 text-nowrap text-2xl font-bold group-hover:text-white">
            About me
          </span>
          <div className="group-hover:bg-green-ap absolute bottom-0 left-0 right-0 top-0 rounded-xl blur-md transition-all"></div>
          <div className="group-hover:bg-green-ap absolute bottom-0 left-0 right-0 top-0 rounded-xl blur-xl transition-all"></div>
          <div className="absolute bottom-0 left-0 right-0 top-0 rounded-xl transition-all group-hover:bg-black"></div>
          <div className="group-hover:bg-green-ap absolute bottom-0 left-0 right-0 top-0 rounded-xl blur-xl transition-all"></div>
        </Link>
        <Link
          className="group absolute left-[104%] top-[20%] flex max-w-max rounded-xl bg-white px-6 py-3 text-black transition-all animate-fade-left animate-delay-[550ms] animate-once"
          href="/about"
        >
          <span className="font-titillium z-10 text-nowrap text-2xl font-bold group-hover:text-white">
            Work XP
          </span>
          <div className="group-hover:bg-green-ap absolute bottom-0 left-0 right-0 top-0 rounded-xl blur-md transition-all"></div>
          <div className="group-hover:bg-green-ap absolute bottom-0 left-0 right-0 top-0 rounded-xl blur-xl transition-all"></div>
          <div className="absolute bottom-0 left-0 right-0 top-0 rounded-xl transition-all group-hover:bg-black"></div>
          <div className="group-hover:bg-green-ap absolute bottom-0 left-0 right-0 top-0 rounded-xl blur-xl transition-all"></div>
        </Link>
        <Link
          className="group absolute right-[110%] bottom-[25%] flex max-w-max rounded-xl bg-white px-6 py-3 text-black transition-all animate-fade-right animate-delay-[600ms] animate-once"
          href="/about"
        >
          <span className="font-titillium z-10 text-nowrap text-2xl font-bold group-hover:text-white">
            Social media
          </span>
          <div className="group-hover:bg-green-ap absolute bottom-0 left-0 right-0 top-0 rounded-xl blur-md transition-all"></div>
          <div className="group-hover:bg-green-ap absolute bottom-0 left-0 right-0 top-0 rounded-xl blur-xl transition-all"></div>
          <div className="absolute bottom-0 left-0 right-0 top-0 rounded-xl transition-all group-hover:bg-black"></div>
          <div className="group-hover:bg-green-ap absolute bottom-0 left-0 right-0 top-0 rounded-xl blur-xl transition-all"></div>
        </Link>
        <Link
          className="group absolute right-[95%] bottom-[5%] flex max-w-max rounded-xl bg-white px-6 py-3 text-black transition-all animate-fade-right animate-delay-[650ms] animate-once"
          href="/about"
        >
          <span className="font-titillium z-10 text-nowrap text-2xl font-bold group-hover:text-white">
            Portfolio
          </span>
          <div className="group-hover:bg-green-ap absolute bottom-0 left-0 right-0 top-0 rounded-xl blur-md transition-all"></div>
          <div className="group-hover:bg-green-ap absolute bottom-0 left-0 right-0 top-0 rounded-xl blur-xl transition-all"></div>
          <div className="absolute bottom-0 left-0 right-0 top-0 rounded-xl transition-all group-hover:bg-black"></div>
          <div className="group-hover:bg-green-ap absolute bottom-0 left-0 right-0 top-0 rounded-xl blur-xl transition-all"></div>
        </Link>
      </div>
    </div>
  )
}
