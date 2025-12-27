import { Gamepad, PersonStanding, Settings, Trophy } from "lucide-react"
import Link from "next/link"

const Sidebar = () => {
    return (
        <div>
            <h1 className="font-bold text-[1.6rem] mb-[30px]">Gaming Dashboard</h1>

            <ul className="mb-[560px]">
                <li className="flex items-center mb-[15px] text-[1.3rem] cursor-pointer"><Gamepad className="mr-[10px]"/> Games</li>
                <li className="flex items-center mb-[15px] text-[1.3rem] cursor-pointer"><PersonStanding className="mr-[10px]"/> Profile</li>
                <li className="flex items-center mb-[15px] text-[1.3rem] cursor-pointer"><Trophy className="mr-[10px]"/> Achievements</li>
                <li className="flex items-center mb-[15px] text-[1.3rem] cursor-pointer"><Settings className="mr-[10px]"/> Settings</li>
            </ul>

        </div>
    )
}

export default Sidebar