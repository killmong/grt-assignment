// app/components/Navbar.tsx
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full flex justify-between items-center py-8 px-6 md:px-12 bg-lilac-bg text-lilac-text  ">
      
      <div className="text-2xl md:text-3xl font-bold tracking-tight">
        Lilac Template
      </div>

   
      <div className="flex gap-8 text-base md:text-lg font-medium">
        <Link href="#" className="hover:opacity-70 transition-opacity">
          Blog
        </Link>
        <Link href="#" className="hover:opacity-70 transition-opacity">
          Contact
        </Link>
      </div>
    </nav>
  );
}
