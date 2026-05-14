import { BiRepeat, BiVolumeLow } from "react-icons/bi";
import { BsPcDisplay } from "react-icons/bs";
import { FaBackwardStep, FaShuffle } from "react-icons/fa6";
import { FiMaximize2 } from "react-icons/fi";
import { IoIosPlayCircle, IoMdSkipForward } from "react-icons/io";
import { MdFavoriteBorder } from "react-icons/md";
import { RiOrderPlayLine } from "react-icons/ri";
import { TbMicrophone2 } from "react-icons/tb";
import Image from "next/image";

export function Footer(){
    return(
        <footer className="bg-zinc-800 border-t border-zinc-700 px-5 py-3 flex items-center justify-between">
        
                    <div className="flex items-center gap-6 ">
                      <Image
                        src="/333_tue.jpg"
                        width={50}
                        height={50}
                        alt="Playlist"
                        className="w-full rounded"
                      />
                      <div className="flex flex-col">
                        <strong className="font-normal whitespace-nowrap ">
                          Isso é Sério
                        </strong>
                        <span className="text-sm text-zinc-400 whitespace-nowrap">
                          Matue, Brandao
                        </span>
                      </div>
        
                      <MdFavoriteBorder className="w-15 h-15  ml-auto hover:text-green-400" />
        
                    </div>
        
                    <div className=" flex flex-col items-center gap-2">
        
                      <div className="flex items-center gap-5">
                        <FaShuffle size={25} className="text-zinc-300  hover:text-green-500" />
                        <FaBackwardStep size={25} className="text-zinc-300  hover:text-green-500" />
                        <button >
                          <IoIosPlayCircle className="w-14 h-15  hover:text-green-500" />
                        </button>
                        <IoMdSkipForward size={25} className="text-zinc-300  hover:text-green-500" />
                        <BiRepeat size={25} className="text-zinc-300 hover:text-green-500" />
                      </div>
        
                      <div className="flex items-center gap-2 ">
                        <span className=" text-xs text-zinc-400 "> 0:31</span>
                        <div className="w-96 h-1 bg-zinc-600 rounded-full">
                          <div className="w-40 h-1 bg-zinc-200 rounded-full"></div>
                        </div>
                        <span className=" text-xs text-zinc-400"> 4:43</span>
        
                      </div>
        
        
                    </div>
        
                    <div className="flex items-center gap-2">
                      <TbMicrophone2 size={15}  />
                      <RiOrderPlayLine size={15}  />
                      <BsPcDisplay size={15}  />
                      <BiVolumeLow size={15}  />
                      <div className="w-20 h-1 bg-zinc-600 rounded-full">
                          <div className="w-5 h-1 bg-zinc-200 rounded-full"></div>
                        </div>
                      <FiMaximize2 size={15}/>
        
                    </div>
        
                  </footer>
    )
}