import About from "./sections/About";
import Hero from "./sections/Hero";
import Services from "./sections/Services";

export default function Home() {
    return (
        <main className="flex flex-col bg-gray-100 min-h-screen text-gray-900">
            <Hero />
            <Services />
            <About />

        </main>
    );
}