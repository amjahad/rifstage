import { Mail, Phone, Instagram, Facebook, MessageSquare, Twitter, Youtube, Smartphone, Globe } from "lucide-react";

export default function ContactPage() {
    return (
        <div className="pt-24 min-h-screen">
            <div className="max-w-4xl mx-auto px-4 py-12 space-y-12">

                {/* Header */}
                <div className="text-center space-y-3">
                    <h1 className="text-4xl font-bold text-gray-200">Contact Us</h1>
                    <p className="text-gray-400 text-lg">
                        Choose any method below to reach us instantly.
                    </p>
                </div>

                {/* Main Contact Card */}
                <div className="bg-black/40 backdrop-blur-sm border border-gray-800 rounded-2xl p-8 shadow-xl space-y-8">

                    {/* Email */}
                    <a
                        href="mailto:alboustati@gmail.com"
                        className="flex items-center gap-4 p-5 rounded-xl bg-gray-900 border border-gray-800 hover:border-yellow-500 transition group"
                    >
                        <Mail className="text-yellow-500 group-hover:scale-110 transition" size={32} />
                        <div>
                            <h2 className="text-xl font-semibold text-gray-200">Email</h2>
                            <p className="text-gray-400">alboustati@gmail.com</p>
                        </div>
                    </a>

                    {/* Phone / WhatsApp */}
                    <a
                        href="https://wa.me/212708372995"
                        target="_blank"
                        className="flex items-center gap-4 p-5 rounded-xl bg-gray-900 border border-gray-800 hover:border-green-500 transition group"
                    >
                        <Phone className="text-green-500 group-hover:scale-110 transition" size={32} />
                        <div>
                            <h2 className="text-xl font-semibold text-gray-200">Phone / WhatsApp</h2>
                            <p className="text-gray-400">+212 708 372 995</p>
                        </div>
                    </a>

                    {/* Social Media Section */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">

                        {/* YouTube */}
                        <a
                            href="https://www.youtube.com/@Rifstage"
                            target="_blank"
                            className="flex flex-col items-center justify-center bg-gray-900 border border-gray-800 p-6 rounded-xl hover:border-red-500 transition group"
                        >
                            <Youtube className="text-red-500 group-hover:scale-110 transition" size={30} />
                            <span className="mt-2 text-gray-300">YouTube</span>
                        </a>

                        {/* TikTok */}
                        <a
                            href="https://www.tiktok.com/@Rifstage"
                            target="_blank"
                            className="flex flex-col items-center justify-center bg-gray-900 border border-gray-800 p-6 rounded-xl hover:border-pink-500 transition group"
                        >
                            <Globe className="text-pink-500 group-hover:scale-110 transition" size={30} />
                            <span className="mt-2 text-gray-300">TikTok</span>
                        </a>

                        {/* Instagram */}
                        <a
                            href="https://instagram.com/yourpage"
                            target="_blank"
                            className="flex flex-col items-center justify-center bg-gray-900 border border-gray-800 p-6 rounded-xl hover:border-pink-400 transition group"
                        >
                            <Instagram className="text-pink-400 group-hover:scale-110 transition" size={30} />
                            <span className="mt-2 text-gray-300">Instagram</span>
                        </a>

                        {/* Facebook */}
                        <a
                            href="https://facebook.com/yourpage"
                            target="_blank"
                            className="flex flex-col items-center justify-center bg-gray-900 border border-gray-800 p-6 rounded-xl hover:border-blue-500 transition group"
                        >
                            <Facebook className="text-blue-500 group-hover:scale-110 transition" size={30} />
                            <span className="mt-2 text-gray-300">Facebook</span>
                        </a>

                        {/* Twitter / X */}
                        <a
                            href="https://x.com/yourpage"
                            target="_blank"
                            className="flex flex-col items-center justify-center bg-gray-900 border border-gray-800 p-6 rounded-xl hover:border-gray-500 transition group"
                        >
                            <Twitter className="text-gray-300 group-hover:scale-110 transition" size={30} />
                            <span className="mt-2 text-gray-300">X (Twitter)</span>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
