import React, { useState } from "react";
import reactLogo from "../assets/react.svg";

const navLinks = [
	{ name: "Home", href: "/" },
	{ name: "Categories", href: "#categories" },
	{ name: "About", href: "#about" },
	{ name: "Contact", href: "#contact" },
	{ name: "Booking", href: "#booking" },
];

export default function Header() {
	const [sidebarOpen, setSidebarOpen] = useState(false);
	return (
		<header className="bg-white shadow-md py-2 px-4 flex items-center justify-between relative">
			{/* Hamburger Sidebar */}
			<div className="flex items-center">
				<button
					className="btn btn-ghost lg:hidden"
					onClick={() => setSidebarOpen(!sidebarOpen)}
					aria-label="Open navigation"
				>
					<svg width="32" height="32" fill="none" viewBox="0 0 24 24"><path stroke="#333" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16"/></svg>
				</button>
				{/* Sidebar */}
				<nav
					className={`fixed top-0 left-0 h-full w-64 bg-white shadow-lg z-50 transform ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} transition-transform duration-300 lg:hidden`}
				>
					<div className="flex justify-between items-center p-4 border-b">
						<span className="font-bold text-lg">Menu</span>
						<button className="btn btn-ghost" onClick={() => setSidebarOpen(false)} aria-label="Close navigation">
							✕
						</button>
					</div>
					<ul className="flex flex-col gap-4 p-4">
						{navLinks.map((link) => (
							<li key={link.name}>
								<a href={link.href} className="text-gray-700 hover:text-warmGray-600 text-lg font-medium" onClick={() => setSidebarOpen(false)}>
									{link.name}
								</a>
							</li>
						))}
					</ul>
				</nav>
			</div>
			{/* Centered Logo */}
			<div className="flex-1 flex justify-center items-center">
				<img src={reactLogo} alt="Studio Logo" className="h-12 w-12 mx-auto" />
			</div>
			{/* Desktop Nav */}
			<nav className="hidden lg:flex gap-8 items-center absolute left-0 right-0 mx-auto w-fit">
				{navLinks.map((link) => (
					<a key={link.name} href={link.href} className="text-gray-700 hover:text-warmGray-600 text-lg font-medium">
						{link.name}
					</a>
				))}
			</nav>
		</header>
	);
}
