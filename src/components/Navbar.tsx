import Link from "next/link";
import Image from "next/image";
import SearchBar from "./SearchBar";
import { Bell, Home, ShoppingCart } from "lucide-react";

export const Navbar = ()=>{
    return (
        <nav className="flex items-center justify-between border-b border-gray-200 pb-4">
            {/*Left*/}
            <Link href="/" className="flex items-center">
                <Image
                    src="/logo.png"
                    alt="TreandLine"
                    width={36}
                    height={36}
                    className="w-6 h-6 md:w-9 md:h-9"
                />
                <p className="hidden md:block text-md font-medium tracking-wider">TrendLine</p>
            </Link>
            {/*Right*/}
            <div className="flex items-center gap-6">
                <SearchBar />
                <Home className="w-4 h-4 text-gray-600" />
                <Bell className="w-4 h-4 text-gray-600" />
                <ShoppingCart className="w-4 h-4 text-gray-600" />
                <Link href="/signin" className="text-sm font-medium text-gray-600 hover:text-gray-800">
                    Sign In
                </Link>
            </div>
        </nav>
    )
}