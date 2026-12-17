import Sidebar from "../../components/sidebar";

export default function Bin() {
    return (
        <div className="flex min-h-screen">
            <Sidebar />
            <main className="flex-1 bg-neutral-50 p-6">
                <h1 className="mb-4 text-2xl font-semibold">Bin</h1>
                <p className="text-neutral-600">This is the Bin page.</p>
            </main>
        </div>
    );
}