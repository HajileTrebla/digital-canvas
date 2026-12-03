import port from "../../../assets/port.jpg";

export default function About() {
    return (
        <main id="about" className="grid grid-cols-1 lg:grid-cols-2 bg-emerald-950 mt-9 border-amber-500 border-y-4">
            <div className="hidden lg:flex justify-center bg-amber-500 h-full">
                <img src={port} alt="Trucking services" />
            </div>
            <div className="flex flex-col justify-center mx-auto px-6 py-8 lg:py-0 text-white container">
                <h2 className="mb-6 font-bold text-3xl">Stability is Survival</h2>
                <p className="text-lg">
                    Born from the heart of Tondo, Manila. Riverside Logistics aims for stability and continuity in the logistics industry. We are committed to providing reliable and efficient services to our clients, ensuring that their goods are transported safely and on time.
                </p>
                <a href="" className="mt-4 text-amber-500 hover:text-amber-300 transition">
                    {">> read more"}
                </a>
            </div>
        </main>
    );
}