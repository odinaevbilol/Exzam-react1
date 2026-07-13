import { Container } from 'lucide-react'
import Button from '../ComPonenmin/button'
import image from '../assets/Logo (4).png'

function Container1() {
  return (
    <nav className="flex items-center justify-between
      bg-[#161616] px-10 py-4">
      <div className="flex items-center gap-2">
        <img src={image} className="w-8" />
        <span className="text-white text-[20px] font-bold">
          MyBank
        </span>
      </div>
      <ul className="flex gap-8 text-gray-400 text-[16px]">
        <li className="bg-[#CAFF33] text-black px-4 py-1
          rounded-full">Home</li>
        <li>Careers</li>
        <li>About</li>
        <li>Security</li>
      </ul>
      <Button text="Login" />
    </nav>
  )
}

export default Container1
