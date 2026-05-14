import { FaPlay } from "react-icons/fa";
import { IoIosArrowBack, IoIosArrowForward} from "react-icons/io";
import Image from "next/image";
import { Sidebar } from "@/components/Sidebar";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div>
      <main>
        <div className="h-screen flex flex-col">
          <div className="flex flex-1">
            <Sidebar/>

            <main className="flex-1 p-6 ">

              <div className="flex items-center gap-4">
                <button className="rounded-full bg-black/40 hover:bg-black p-2 ">
                  <IoIosArrowBack className="text-2xl" />
                </button>
                <button className="rounded-full bg-black/40 hover:bg-black p-2">
                  <IoIosArrowForward className="text-2xl" />
                </button>
              </div>

              <h1 className="font-semibold text-3xl mt-10"> Good Afternoon</h1>

              <div className="grid grid-cols-3 gap-4 mt-4">

                <a href="" className="bg-white/5 group rounded flex items-center gap-4 overflow-hidden hover:bg-white/10 transition-color">
                  <Image
                    src="/333_tue.jpg"
                    width={104}
                    height={104}
                    alt="Playlist"
                  />
                  <strong> 333 </strong>
                  <button className="p-2 rounded-full bg-green-400 text-black ml-auto mr-8 invisible group-hover:visible">
                    <FaPlay />
                  </button>
                </a>

                <a href="" className="bg-white/5 group rounded flex items-center gap-4 overflow-hidden hover:bg-white/10 transition-color">
                  <Image
                    src="/333_tue.jpg"
                    width={104}
                    height={104}
                    alt="Playlist"
                  />
                  <strong> 333 </strong>
                  <button className="p-2 rounded-full bg-green-400 text-black ml-auto mr-8 invisible group-hover:visible">
                    <FaPlay />
                  </button>
                </a>

                <a href="" className="bg-white/5 group rounded flex items-center gap-4 overflow-hidden hover:bg-white/10 transition-color">
                  <Image
                    src="/333_tue.jpg"
                    width={104}
                    height={104}
                    alt="Playlist"
                  />
                  <strong> 333 </strong>
                  <button className="p-2 rounded-full bg-green-400 text-black ml-auto mr-8 invisible group-hover:visible">
                    <FaPlay />
                  </button>
                </a>

                <a href="" className="bg-white/5 group rounded flex items-center gap-4 overflow-hidden hover:bg-white/10 transition-color">
                  <Image
                    src="/333_tue.jpg"
                    width={104}
                    height={104}
                    alt="Playlist"
                  />
                  <strong> 333 </strong>
                  <button className="p-2 rounded-full bg-green-400 text-black ml-auto mr-8 invisible group-hover:visible">
                    <FaPlay />
                  </button>
                </a>

                <a href="" className="bg-white/5 group rounded flex items-center gap-4 overflow-hidden hover:bg-white/10 transition-color">
                  <Image
                    src="/333_tue.jpg"
                    width={104}
                    height={104}
                    alt="Playlist"
                  />
                  <strong> 333 </strong>
                  <button className="p-2 rounded-full bg-green-400 text-black ml-auto mr-8 invisible group-hover:visible">
                    <FaPlay />
                  </button>
                </a>

                <a href="" className="bg-white/5 group rounded flex items-center gap-4 overflow-hidden hover:bg-white/10 transition-color">
                  <Image
                    src="/333_tue.jpg"
                    width={104}
                    height={104}
                    alt="Playlist"
                  />
                  <strong> 333 </strong>
                  <button className="p-2 rounded-full bg-green-400 text-black ml-auto mr-8 invisible group-hover:visible">
                    <FaPlay />
                  </button>
                </a>



              </div>

              <h2 className="font-semibold text-2xl mt-10"> Made for Carlos Henrique Jeronimo Dias</h2>
              <div className="grid grid-cols-8 gap-4 mt-4 ">

                <a href="" className="bg-white/5 p-3 rounded-md group hover:bg-white/10 flex flex-col gap-2">
                  <div className="relative w-full">
                    <Image
                      src="/333_tue.jpg"
                      width={104}
                      height={104}
                      alt="Playlist"
                      className="w-full rounded"
                    />
                    <button className="p-3 bottom-1 right-1 absolute rounded-full bg-green-400 text-black ml-auto invisible group-hover:visible">
                      <FaPlay />
                    </button>
                  </div>
                  <strong className="font-semibold">
                    Album 333
                  </strong>
                  <span className="text-sm text-zinc-500">
                    Matue
                  </span>

                </a>
                <a href="" className="bg-white/5 p-3 rounded-md group hover:bg-white/10 flex flex-col gap-2">
                  <div className="relative w-full">
                    <Image
                      src="/333_tue.jpg"
                      width={104}
                      height={104}
                      alt="Playlist"
                      className="w-full rounded"
                    />
                    <button className="p-3 bottom-1 right-1 absolute rounded-full bg-green-400 text-black ml-auto invisible group-hover:visible">
                      <FaPlay />
                    </button>
                  </div>
                  <strong className="font-semibold">
                    Album 333
                  </strong>
                  <span className="text-sm text-zinc-500">
                    Matue
                  </span>

                </a>
                <a href="" className="bg-white/5 p-3 rounded-md group hover:bg-white/10 flex flex-col gap-2">
                  <div className="relative w-full">
                    <Image
                      src="/333_tue.jpg"
                      width={104}
                      height={104}
                      alt="Playlist"
                      className="w-full rounded"
                    />
                    <button className="p-3 bottom-1 right-1 absolute rounded-full bg-green-400 text-black ml-auto invisible group-hover:visible">
                      <FaPlay />
                    </button>
                  </div>
                  <strong className="font-semibold">
                    Album 333
                  </strong>
                  <span className="text-sm text-zinc-500">
                    Matue
                  </span>

                </a>
                <a href="" className="bg-white/5 p-3 rounded-md group hover:bg-white/10 flex flex-col gap-2">
                  <div className="relative w-full">
                    <Image
                      src="/333_tue.jpg"
                      width={104}
                      height={104}
                      alt="Playlist"
                      className="w-full rounded"
                    />
                    <button className="p-3 bottom-1 right-1 absolute rounded-full bg-green-400 text-black ml-auto invisible group-hover:visible">
                      <FaPlay />
                    </button>
                  </div>
                  <strong className="font-semibold">
                    Album 333
                  </strong>
                  <span className="text-sm text-zinc-500">
                    Matue
                  </span>

                </a>
                <a href="" className="bg-white/5 p-3 rounded-md group hover:bg-white/10 flex flex-col gap-2">
                  <div className="relative w-full">
                    <Image
                      src="/333_tue.jpg"
                      width={104}
                      height={104}
                      alt="Playlist"
                      className="w-full rounded"
                    />
                    <button className="p-3 bottom-1 right-1 absolute rounded-full bg-green-400 text-black ml-auto invisible group-hover:visible">
                      <FaPlay />
                    </button>
                  </div>
                  <strong className="font-semibold">
                    Album 333
                  </strong>
                  <span className="text-sm text-zinc-500">
                    Matue
                  </span>

                </a>
              </div>
              
            </main>
              
          </div>
          <Footer/>
        </div>
      </main>
    </div>
  );
}
