import hero from "../../../assets/trucking.jpg";

export default function Home() {
    return (
        <main id="hero" className="flex flex-col bg-green-950">
            <div className="gap-4 grid grid-cols-2 mt-6">
                <div className="flex flex-col gap-18 px-24 py-12">
                    <div id="top" className="flex flex-col gap-4">
                        <h3>
                            <span className="font-light text-white text-lg"> Your Trusted Partner in Logistics Services </span>
                        </h3>

                    </div>
                    <div id="mid" className="flex flex-col gap-4">
                        <h1 className="font-bold text-white text-6xl">
                            Connecting Suppliers, Storage and Retail
                        </h1>
                    </div>
                    <div id="bottom" className="flex flex-col gap-10">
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
                <div className="flex justify-center bg-amber-500 h-full">
                    <img src={hero} alt="Trucking services" />
                </div>
            </div>
            <div className="grid grid-cols-3 bg-amber-500 w-full h-auto">
                <div className="flex justify-start px-24 py-8 font-bold">
                    Built for your chain
                </div>
                <div className="flex justify-middle px-24 py-8">
                    Your Partner in the Long Haul
                </div>
                <div className="flex justify-end px-24 py-8">
                    Quality Service, No Compromises
                </div>
            </div>

        </main>
    );
}
