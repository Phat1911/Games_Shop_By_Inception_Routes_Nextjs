import Sidebar from '@/components/sidebar'
import { games } from '@/db/data'
import Link from 'next/link'

const Games = () => {
    return (
        <div className='flex'>
            <div className='bg-[#111111] min-h-screen p-10 text-white'>
                <Sidebar />
                <Link href='/login' className="font-bold text-[1.6rem] mb-[30px] cursor-pointer text-white">Login</Link>
            </div>

            <div className='flex-1 p-10'>
                <h1 className='font-bold text-[2rem] text-black mb-[20px]'>Featured Games</h1>
                <div className="flex">
                    {games.map(g => (
                        <div key={g.id} className='bg-black font-bold text-white p-5 inline-block mr-[10px] rounded-lg cursor-pointer'>
                            <img src={g.img} alt="" width={200} className='mb-[8px]'/>
                            <p>{g.name}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Games