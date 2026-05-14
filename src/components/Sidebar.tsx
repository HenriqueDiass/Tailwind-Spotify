import { FaHome, FaSearch } from "react-icons/fa";
import { IoMdAdd } from "react-icons/io";
import { MdFavorite } from "react-icons/md";
import { VscLibrary } from "react-icons/vsc";

export function Sidebar(){
    return(
        <aside className="w-72 bg-zinc-950 p-6">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-red-600 rounded-full"></div>
                        <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
        
                      </div>
        
                      <nav className="space-y-4 mt-7 ">
                        <a href="" className="flex items-center gap-2 text-sm font-semibold text-zinc-100">
                          <FaHome />
                          Home
                        </a>
                        <a href="" className="flex items-center gap-2 text-sm font-semibold text-zinc-100">
                          <FaSearch />
                          Search
                        </a>
                        <a href="" className="flex items-center gap-2 text-sm font-semibold text-zinc-100">
                          <VscLibrary />
                          You Library
                        </a>
                      </nav>
        
                      <nav className="space-y-4 mt-10 ">
                        <a href="" className="flex items-center gap-2 text-sm text-zinc-100">
                          <IoMdAdd className="w-5 h-5 text-black bg-zinc-300" />
                          Crete Playlist
                        </a>
                        <a href="" className="flex items-center gap-2 text-sm text-zinc-100">
                          <MdFavorite className="w-5 h-5 bg-indigo-600  " />
                          Liked song</a>
                      </nav>
        
                      <nav className="mt-6 pt-6 border-t border-zinc-700 flex flex-col gap-3">
                        <a href="" className="text-sm text-zinc-300 hover:text-zinc-100">Playlis 1</a>
                        <a href="" className="text-sm text-zinc-300 hover:text-zinc-100">Playlis 1</a>
                        <a href="" className="text-sm text-zinc-300 hover:text-zinc-100">Playlis 1</a>
                        <a href="" className="text-sm text-zinc-300 hover:text-zinc-100">Playlis 1</a>
                        <a href="" className="text-sm text-zinc-300 hover:text-zinc-100">Playlis 1</a>
                        <a href="" className="text-sm text-zinc-300 hover:text-zinc-100">Playlis 1</a>
                        <a href="" className="text-sm text-zinc-300 hover:text-zinc-100">Playlis 1</a>
                        <a href="" className="text-sm text-zinc-300 hover:text-zinc-100">Playlis 1</a>
                        <a href="" className="text-sm text-zinc-300 hover:text-zinc-100">Playlis 1</a>
                        <a href="" className="text-sm text-zinc-300 hover:text-zinc-100">Playlis 1</a>
                        <a href="" className="text-sm text-zinc-300 hover:text-zinc-100">Playlis 1</a>
                      </nav>
        
                    </aside>

    )
}