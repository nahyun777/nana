'use client';

import Image from 'next/image';
import Link from 'next/link';

// --- Icon Components ---
const ChevronRightIcon = () => <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>;
const UserCircleIcon = () => <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>;
const BellIcon = () => <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg>;
const LockClosedIcon = () => <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>;
const LogoutIcon = () => <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>;


const user = {
    name: 'Jessica',
    email: 'jessica_ux@example.com',
    profileImage: 'https://picsum.photos/200/200?random=1',
};

const menuItems = [
    { label: 'Edit Profile', icon: <UserCircleIcon />, href: '#' },
    { label: 'Notifications', icon: <BellIcon />, href: '#' },
    { label: 'Privacy & Security', icon: <LockClosedIcon />, href: '#' },
    { label: 'Logout', icon: <LogoutIcon />, href: '/logout' },
];

export default function MyPage() {
    return (
        <div className="relative min-h-screen text-white flex items-center justify-center p-4">
            {/* Background */}
            <Image
                src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2070&auto=format&fit=crop"
                alt="Background"
                fill
                className="object-cover z-0"
            />
            <div className="absolute inset-0 bg-black/70 z-10" />

            {/* Content Card */}
            <div className="relative z-20 w-full max-w-lg p-4">
                {/* Profile Header */}
                <div className="p-8 text-center">
                    <div className="relative w-24 h-24 mx-auto">
                        <Image src={user.profileImage} alt="Profile" layout="fill" className="rounded-full object-cover" />
                    </div>
                    <h1 className="mt-4 text-2xl font-bold">{user.name}</h1>
                    <p className="text-sm text-gray-400">{user.email}</p>
                </div>

                {/* Menu List */}
                <div className="py-4">
                    {menuItems.map((item) => (
                        <Link
                            key={item.label}
                            href={item.href}
                            className="flex items-center justify-between px-6 py-4 text-left transition-colors hover:bg-white/5 rounded-lg border-b border-gray-700"
                        >
                            <div className="flex items-center gap-4">
                                {item.icon}
                                <span className="text-gray-200">{item.label}</span>
                            </div>
                            <ChevronRightIcon />
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
