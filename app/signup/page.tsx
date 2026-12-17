import { FiArrowRight, FiCalendar, FiHardDrive, FiLock, FiUser } from "react-icons/fi";
import { FaGoogle } from "react-icons/fa";
import Link from "next/link";

export default function Signup() {
	return (
		<main className="flex min-h-screen items-center justify-center bg-white px-5 py-12 text-black sm:px-8">
			<div className="w-full max-w-md">
				<header className="mb-8 text-center">
					<div className="mx-auto mb-6 flex size-12 items-center justify-center rounded-xl bg-black text-white">
						<FiHardDrive aria-hidden="true" size={23} />
					</div>
					<p className="mb-3 text-sm font-semibold tracking-wide">MicroDrive</p>
					<h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
						Create your account
					</h1>
					<p className="mt-3 text-sm leading-6 text-neutral-500">
						Set up your account to get started with MicroDrive.
					</p>
				</header>

				<form className="space-y-5">
					<div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
						<div>
							<label className="mb-2 block text-sm font-medium" htmlFor="firstName">
								First Name
							</label>
							<div className="relative">
								<FiUser
									aria-hidden="true"
									className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400"
									size={18}
								/>
								<input
									autoComplete="given-name"
									className="h-12 w-full rounded-lg border border-neutral-300 bg-white pl-11 pr-4 text-sm outline-none transition placeholder:text-neutral-400 focus:border-black focus:ring-2 focus:ring-black/10"
									id="firstName"
									name="firstName"
									placeholder="First name"
									required
								/>
							</div>
						</div>

						<div>
							<label className="mb-2 block text-sm font-medium" htmlFor="lastName">
								Last Name
							</label>
							<div className="relative">
								<FiUser
									aria-hidden="true"
									className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400"
									size={18}
								/>
								<input
									autoComplete="family-name"
									className="h-12 w-full rounded-lg border border-neutral-300 bg-white pl-11 pr-4 text-sm outline-none transition placeholder:text-neutral-400 focus:border-black focus:ring-2 focus:ring-black/10"
									id="lastName"
									name="lastName"
									placeholder="Last name"
									required
								/>
							</div>
						</div>
					</div>

					<div>
						<label className="mb-2 block text-sm font-medium" htmlFor="dateOfBirth">
							Email
						</label>
						<div className="relative">
							<FiCalendar
								aria-hidden="true"
								className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400"
								size={18}
							/>
							<input
								autoComplete="bday"
								className="h-12 w-full rounded-lg border border-neutral-300 bg-white pl-11 pr-4 text-sm outline-none transition focus:border-black focus:ring-2 focus:ring-black/10"
								id="email"
								name="email"
								required
								type="email"
							/>
						</div>
					</div>

					<div>
						<label className="mb-2 block text-sm font-medium" htmlFor="password">
							Password
						</label>
						<div className="relative">
							<FiLock
								aria-hidden="true"
								className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400"
								size={18}
							/>
							<input
								autoComplete="new-password"
								className="h-12 w-full rounded-lg border border-neutral-300 bg-white pl-11 pr-4 text-sm outline-none transition placeholder:text-neutral-400 focus:border-black focus:ring-2 focus:ring-black/10"
								id="password"
								name="password"
								placeholder="Create a password"
								required
								type="password"
							/>
						</div>
					</div>

					<button
						className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-black px-4 text-sm font-medium text-white transition hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
						type="submit"
					>
						Create account
						<FiArrowRight aria-hidden="true" size={17} />
					</button>
				</form>

				<div className="my-6 flex items-center gap-4">
					<div className="h-px flex-1 bg-neutral-200" />
					<span className="text-xs font-medium uppercase tracking-wide text-neutral-400">
						or
					</span>
					<div className="h-px flex-1 bg-neutral-200" />
				</div>

				<p className="mt-8 text-center text-sm text-neutral-500">
					Already have an account?{" "}
					<Link
						className="font-medium text-black underline-offset-4 hover:underline"
						href="/"
					>
						Sign in
					</Link>
				</p>
			</div>
		</main>
	);
}