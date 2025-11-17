"use client";
import styles from './Hero.module.css';

export default function Hero() {
    return (
        <section
            className="relative w-full h-screen flex justify-center items-center 
      bg-gradient-to-b from-[#0a0a0a] to-[#0a0a0a]/0"
        >
            <div
                className={`absolute hidden md:block top-[50px] left-[50px] w-72 h-72 bg-yellow-700 rounded-full blur-3xl opacity-40 ${styles['animate-pulse-slow']}`}
            ></div>
            <div
                className={`absolute hidden md:block bottom-0 right-[50px] w-72 h-72 bg-yellow-700 rounded-full blur-3xl opacity-40 ${styles['animate-pulse-slow']}`}
            ></div>

            <div className={`relative z-10 text-center text-white max-w-2xl px-4 `}>
                <h1 className={`text-5xl md:text-6xl font-bold mb-4 mt-10 `}>
                    ⴰⵣⵓⵍ Discover the World of Arif Culture in{" "}
                    <img
                        src="/rifstage-logo.png"
                        alt="Rifstage Logo"
                        className="inline h-20 w-50 ml-2"
                    />
                </h1>

                <p className="text-lg md:text-xl text-gray-200 mb-6">
                    Discover the latest music, news, and videos all in one place.
                </p>

                <a 
                    href="/download" 
                    className={`relative bg-yellow-500 text-black px-6 py-3 m-3 rounded-full font-semibold 
  shadow-md transition-all duration-300 hover:shadow-[0_0_10px_3px_rgba(234,179,8,0.5)]
  hover:scale-105 ${styles['animate-glow']} inline-block no-underline`}
                >
                    Start Listening Now
                </a>

                {/* Download App Section */}
                <div className="mt-8">
                    <p className="text-gray-300 mb-4">Download Our App</p>
                    <div className="flex justify-center gap-4">
                        {/* Android Download */}
                        <a 
                            href="https://drive.google.com/file/d/11CdKzWENctu5aPpDZnuoCMGyAuG5L787/view?usp=drive_link"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center bg-black border border-gray-700 hover:border-yellow-500 px-6 py-3 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg"
                        >
                            <div className="flex items-center space-x-3">
                                <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L12.001 12l5.697-5.697zM5.863 2.658l10.937 6.333-2.301 2.301-8.636-8.634z"/>
                                </svg>
                                <div className="text-left">
                                    <div className="text-xs text-gray-400">GET IT ON</div>
                                    <div className="text-white font-bold">Google Play</div>
                                </div>
                            </div>
                        </a>

                        {/* iOS Download */}
                        <a 
                            href="https://apps.apple.com/app/rifstage"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center bg-black border border-gray-700 hover:border-yellow-500 px-6 py-3 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg"
                        >
                            <div className="flex items-center space-x-3">
                                <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                                </svg>
                                <div className="text-left">
                                    <div className="text-xs text-gray-400">Download on the</div>
                                    <div className="text-white font-bold">App Store</div>
                                </div>
                            </div>
                        </a>
                    </div>
                </div>

            </div>
        </section>
    );
}
