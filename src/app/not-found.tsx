
import Link from "next/link";
import "./globals.css";

export default function NotFound() {
    return (
        <div className="h-[100vh-160px] flex items-center justify-center">
            <div className="container mx-auto px-4 py-16 text-center">
                {/* Animated 404 Text */}
                <div className="relative inline-block">
                    <h1 className="text-7xl md:text-[12rem] font-bold bg-clip-text text-transparent bg-linear-to-r from-primary to-secondary">
                        404
                    </h1>
                </div>
                {/* Message */}
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                    Page Lost in the Digital Void
                </h2>
                <p className="text-xl  max-w-2xl mx-auto mb-8">
                    The content you&apos;re seeking has either vanished or never existed in this dimension.
                </p>
                <Link
                    href="/"
                    className="inline-block px-8 py-4 text-lg font-medium rounded-full bg-primary! text-white!"
                >
                    Beam Me Home
                </Link>
            </div>
        </div>
    )
}