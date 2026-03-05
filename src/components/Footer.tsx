import Link from "next/link";
import Image from "next/image";

export const Footer = () => {
    return (
        <div className='mt-16 flex flex-col items-center gap-8 md:gap-0 md:flex-row md:justify-between md:items-start text-white bg-gray-800 p-8 rounded-lg'>
            <div className="flex flex-col gap-4 items-center md:items-start">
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
                <p className="text-gray-400 text-sm mt-4 md:mt-0 md:ml-8">© 2024 TrendLine.</p>
                <p className="text-gray-400 text-sm mt-2 md:mt-0 md:ml-8"> All rights reserved.</p>
            </div>
            <div className="flex flex-col gap-4 text-sm text-gray-400 items-center md:items-start">
                <p className="text-sm text-amber-50">Links</p>
                <Link href="/">Homepage</Link>
                <Link href="/">Contact</Link>
                <Link href="/">Terms Of Service</Link>
                <Link href="/">Privacy Policy</Link>
            </div>
             <div className="flex flex-col gap-4 text-sm text-gray-400 items-center md:items-start">
                <p className="text-sm text-amber-50">Products</p>
                <Link href="/">All Products</Link>
                <Link href="/">New Arrivals</Link>
                <Link href="/">Best Sellers</Link>
                <Link href="/">Sale</Link>
            </div>
             <div className="flex flex-col gap-4 text-sm text-gray-400 items-center md:items-start">
                <p className="text-sm text-amber-50">Company</p>
                <Link href="/">About Us</Link>
                <Link href="/">Contact</Link>
                <Link href="/">Blogs</Link>
                <Link href="/">Affiliate Programs</Link>
            </div>

        </div>
    )
}