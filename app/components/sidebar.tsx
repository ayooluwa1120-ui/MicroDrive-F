"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
	FiCode,
	FiFile,
	FiGrid,
	FiHardDrive,
	FiImage,
	FiMonitor,
	FiPlus,
	FiStar,
	FiTable,
	FiTrash2,
} from "react-icons/fi";

const navigationItems = [
	{ label: "All files", href: "/dashboard/allFiles", icon: FiGrid },
	{ label: "Favorites", href: "/dashboard/favorites", icon: FiStar },
	{ label: "Images", href: "/dashboard/images", icon: FiImage },
	{ label: "Documents", href: "/dashboard/documents", icon: FiFile },
	{ label: "Sheets", href: "/dashboard/sheets", icon: FiTable },
	{ label: "Presentations", href: "/dashboard/presentations", icon: FiMonitor },
	{ label: "Svgs", href: "/dashboard/svgs", icon: FiCode },
	{ label: "Bin", href: "/dashboard/bin", icon: FiTrash2 },
];

export default function Sidebar() {
	const pathname = usePathname();

	return (
		<aside
			aria-label="MicroDrive navigation"
			className="flex min-h-screen w-16 shrink-0 flex-col border-r border-neutral-200 bg-white px-2 py-4 text-neutral-950 md:w-64 md:px-4 md:py-6"
		>
			<div className="mb-7 flex items-center justify-center gap-0 px-0 md:justify-start md:gap-3 md:px-2">
				<FiHardDrive aria-hidden="true" className="h-5 w-5" />
				<span className="sr-only text-base font-semibold md:not-sr-only">
					MicroDrive
				</span>
			</div>

			<label
				htmlFor="sidebar-file-upload"
				className="mb-7 flex h-11 items-center justify-center gap-0 rounded-md bg-black px-0 text-sm font-medium text-white transition-colors hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black md:gap-2 md:px-4"
			>
				<FiPlus aria-hidden="true" className="h-4 w-4" />
				<span className="sr-only md:not-sr-only">Add file</span>
				<input id="sidebar-file-upload" type="file" className="sr-only" />
			</label>

			<nav aria-label="File categories" className="flex flex-col gap-1">
				{navigationItems.map(({ label, href, icon: Icon }) => {
					const active = pathname === href;

					return (
						<Link
							key={label}
							href={href}
							aria-current={active ? "page" : undefined}
							aria-label={label}
							className={`flex h-10 items-center justify-center gap-0 rounded-md px-0 text-sm font-medium transition-colors md:justify-start md:gap-3 md:px-3 ${
								active
									? "bg-black text-white"
									: "text-neutral-600 hover:bg-neutral-100 hover:text-black"
							}`}
						>
							<Icon aria-hidden="true" className="h-4 w-4 shrink-0" />
							<span className="sr-only md:not-sr-only">{label}</span>
						</Link>
					);
				})}
			</nav>
		</aside>
	);
}
