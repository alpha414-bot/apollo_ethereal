"use client"
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Nav() {
    const pathname = usePathname()
    const links = [
        {
            href: "/",
            name: "home",
        },
        {
            href: "/about",
            name: "About",
        },
        {
            href: "/blog",
            name: "Blog",
        },
        {
            href: "/downloads",
            name: "Download",
        },
    ];
    return (
        !pathname.startsWith("/agent") && (
            <nav className="absolute top-0 right-0 left-0 z-40 flex items-center justify-between bg-transparent px-4 py-4 md:px-12 md:py-5">
                <div className="flex items-center gap-12">
                    <Link href="/">
                        <Image
                            src={"/img/logo/logo_t.png"}
                            alt="ethereal logo image"
                            width={422}
                            height={139}
                            className="block w-24 md:w-32"
                        />
                    </Link>
                    <ul className="hidden gap-x-4 md:flex">
                        {links.map((item, i) => (
                            <li key={i}>
                                <Link href={item?.href} rel="follow" className="nav-link">
                                    {item?.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
                <Link href={"/signup"} className="btn">
                    Signup
                </Link>
            </nav>
        )
    )
}
