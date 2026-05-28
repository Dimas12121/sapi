import ApplicationLogo from '@/Components/ApplicationLogo';
import { Link } from '@inertiajs/react';

export default function GuestLayout({ children }) {
    return (
        <div className="flex min-h-screen bg-gray-50">
            {/* Left side - Branding / Aesthetic */}
            <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-green-900 via-green-800 to-green-700 flex-col justify-center items-center relative overflow-hidden">
                {/* Decorative circles */}
                <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-green-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
                <div className="absolute top-[20%] right-[-10%] w-72 h-72 bg-green-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
                <div className="absolute bottom-[-10%] left-[20%] w-80 h-80 bg-green-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
                
                <div className="relative z-10 text-center px-12">
                    <div className="flex justify-center mb-6">
                        <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-lg border border-white/20 shadow-2xl">
                            <ApplicationLogo className="h-24 w-24 fill-current text-white" />
                        </div>
                    </div>
                    <h1 className="text-5xl font-extrabold text-white mb-4 tracking-tight">Qurban App</h1>
                    <p className="text-white text-lg max-w-md mx-auto leading-relaxed">
                        Manajemen pelaksanaan ibadah Qurban yang modern, transparan, dan mudah digunakan untuk panitia masjid.
                    </p>
                </div>
            </div>

            {/* Right side - Auth Form */}
            <div className="flex w-full lg:w-1/2 flex-col justify-center px-8 py-12 sm:px-12 lg:px-24 xl:px-32 relative">
                <div className="lg:hidden flex justify-center mb-8">
                    <Link href="/">
                        <ApplicationLogo className="h-16 w-16 fill-current text-indigo-600" />
                    </Link>
                </div>
                
                <div className="w-full max-w-md mx-auto relative z-10 bg-white/80 backdrop-blur-sm lg:bg-transparent lg:backdrop-blur-none p-8 lg:p-0 rounded-3xl lg:rounded-none shadow-xl lg:shadow-none border border-gray-100 lg:border-none">
                    {children}
                </div>
            </div>
        </div>
    );
}
