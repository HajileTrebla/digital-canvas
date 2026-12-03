import hero from "../../../assets/trucking.jpg";

export default function Home() {
    return (
        <main id="hero" className="flex flex-col bg-emerald-950">
            <div className="gap-4 grid grid-cols-1 lg:grid-cols-2 mt-6">
                <div className="relative flex flex-col gap-9 lg:gap-18 px-6 lg:px-24 py-12 overflow-hidden">
                    <div
                        style={{ backgroundImage: `url(${hero})` }}
                        className="lg:hidden absolute inset-0 bg-cover bg-center opacity-40 pointer-events-none"
                    />
                    <div
                        className="absolute inset-0 bg-gradient-to-br from-transparent via-emerald-950/40 to-emerald-950/80 pointer-events-none"
                    />
                    <div id="top" className="z-10 flex flex-col gap-4">
                        <h3>
                            <span className="font-light text-md text-white lg:text-lg"> Your Trusted Partner in Logistics Services </span>
                        </h3>
                    </div>
                    <div id="mid" className="z-10 flex flex-col gap-4">
                        <h1 className="font-bold text-white text-4xl lg:text-6xl">
                            Connecting Suppliers, Storage and Retail
                        </h1>
                    </div>
                    <div id="bottom" className="z-10 flex flex-col gap-10">
                        <p className="mt-4 text-gray-200">
                            We are a leading provider of innovative solutions.
                        </p>
                        <div className="flex gap-8">
                            <button id="cta" className="bg-amber-500 hover:bg-amber-600 px-6 py-3 text-black text-lg transition duration-300">
                                Contact Us &#8599;
                            </button>
                            <span className="flex justify-center items-center px-6 py-3 text-gray-200">
                                This is Riverside
                            </span>
                        </div>
                    </div>
                </div>
                <div className="hidden lg:flex justify-center bg-amber-500 h-full">
                    <img src={hero} alt="Trucking services" />
                </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 bg-amber-500 w-full h-auto">
                <div className="hidden lg:flex justify-start px-24 py-8">
                    Built for your chain
                </div>
                <div className="flex justify-middle px-20 lg:px-24 py-8 font-bold">
                    Your Partner in the Long Haul
                </div>
                <div className="hidden lg:flex justify-end px-24 py-8">
                    Quality Service, No Compromises
                </div>
            </div>

        </main>
    );
}
