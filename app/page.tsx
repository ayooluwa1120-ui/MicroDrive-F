import { FiArrowRight, FiHardDrive, FiLock, FiMail } from "react-icons/fi";
import { FaGoogle } from "react-icons/fa";
import Link from "next/link";

export default function Login() {
	return (
		<main className="flex min-h-screen items-center justify-center bg-white px-5 py-12 text-black sm:px-8">
			<div className="w-full max-w-md">
				<header className="mb-10 text-center">
					<div className="mx-auto mb-6 flex size-12 items-center justify-center rounded-xl bg-black text-white">
						<FiHardDrive aria-hidden="true" size={23} />
					</div>
					<p className="mb-3 text-sm font-semibold tracking-wide">MicroDrive</p>
					<h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
						Welcome back
					</h1>
					<p className="mt-3 text-sm leading-6 text-neutral-500">
						Sign in to access your files, anywhere.
					</p>
				</header>

				<form className="space-y-5">
					<div>
						<label className="mb-2 block text-sm font-medium" htmlFor="email">
							Email
						</label>
						<div className="relative">
							<FiMail
								aria-hidden="true"
								className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400"
								size={18}
							/>
							<input
								autoComplete="email"
								className="h-12 w-full rounded-lg border border-neutral-300 bg-white pl-11 pr-4 text-sm outline-none transition placeholder:text-neutral-400 focus:border-black focus:ring-2 focus:ring-black/10"
								id="email"
								name="email"
								placeholder="you@example.com"
								required
								type="email"
							/>
						</div>
					</div>

					<div>
						<label
							className="mb-2 block text-sm font-medium"
							htmlFor="password"
						>
							Password
						</label>
						<div className="relative">
							<FiLock
								aria-hidden="true"
								className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400"
								size={18}
							/>
							<input
								autoComplete="current-password"
								className="h-12 w-full rounded-lg border border-neutral-300 bg-white pl-11 pr-4 text-sm outline-none transition placeholder:text-neutral-400 focus:border-black focus:ring-2 focus:ring-black/10"
								id="password"
								name="password"
								placeholder="Enter your password"
								required
								type="password"
							/>
						</div>
					</div>

					<div className="flex items-center justify-between gap-4 text-sm">
						<label className="flex items-center gap-2 text-neutral-600">
							<input
								className="size-4 rounded border-neutral-300 accent-black"
								name="remember"
								type="checkbox"
							/>
							Remember me
						</label>
						<Link
							className="font-medium text-black underline-offset-4 hover:underline"
							href="#"
						>
							Forgot password?
						</Link>
					</div>

					<button
						className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-black px-4 text-sm font-medium text-white transition hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
						type="submit"
					>
						Sign in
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
					New to MicroDrive?{" "}
					<Link
						className="font-medium text-black underline-offset-4 hover:underline"
						href="/signup"
					>
						Create an account
					</Link>
				</p>
			</div>
		</main>
	);
}
