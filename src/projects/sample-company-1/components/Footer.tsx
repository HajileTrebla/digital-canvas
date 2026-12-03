export default function Footer() {
    return (
        <footer className="bg-emerald-950 py-4 text-white">
            <div className="gap-4 grid grid-cols-3 mx-auto px-6 container">
                <div className="flex flex-col gap-2">
                    <p className="text-gray-200 text-sm">&copy; {new Date().getFullYear()} Riverside Logistics PH. All rights reserved.</p>
                    <p className="text-gray-200 text-sm">A sample React website for demonstration purposes.</p>
                    <p className="text-gray-200 text-sm">Website by <a href="https://www.digican.vercel.app" className="hover:text-gray-300 transition">Eli Quinio</a></p>
                </div>
                <div className="flex justify-end gap-8">
                    <div className="flex flex-col gap-2">
                        <h3 className="font-bold">Services</h3>
                        <a href="/services" className="hover:text-gray-300 text-sm transition">Logistics</a>
                        <a href="/services" className="hover:text-gray-300 text-sm transition">Warehousing</a>
                        <a href="/services" className="hover:text-gray-300 text-sm transition">Distribution</a>
                    </div>
                    <div className="flex flex-col gap-2">
                        <h3 className="font-bold">Legal</h3>
                        <a href="/privacy-policy" className="hover:text-gray-300 text-sm transition">Privacy Policy</a>
                        <a href="/terms-of-service" className="hover:text-gray-300 text-sm transition">Terms of Service</a>
                        <a href="/sitemap" className="hover:text-gray-300 text-sm transition">Sitemap</a>
                    </div>
                </div>
                <div className="flex justify-end">
                    <div className="flex flex-col gap-2">
                        <h3 className="font-bold">Follow Us</h3>
                        <div className="flex space-x-4">
                            <button className="bg-emerald-950 hover:bg-emerald-800 border-emerald-500 text-white btn">
                                <svg aria-label="Facebook logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path fill="white" d="M8 12h5V8c0-6 4-7 11-6v5c-4 0-5 0-5 3v2h5l-1 6h-4v12h-6V18H8z"></path></svg>
                            </button>
                            <button className="bg-emerald-950 hover:bg-emerald-800 border-emerald-500 text-white btn">
                                <svg aria-label="X logo" width="16" height="12" viewBox="0 0 300 271" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="m236 0h46l-101 115 118 156h-92.6l-72.5-94.8-83 94.8h-46l107-123-113-148h94.9l65.5 86.6zm-16.1 244h25.5l-165-218h-27.4z"/></svg>
                            </button>
                            <button className="bg-emerald-950 hover:bg-emerald-800 border-emerald-500 text-white btn">
                                <svg aria-label="LinkedIn logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path fill="white" d="M26.111,3H5.889c-1.595,0-2.889,1.293-2.889,2.889V26.111c0,1.595,1.293,2.889,2.889,2.889H26.111c1.595,0,2.889-1.293,2.889-2.889V5.889c0-1.595-1.293-2.889-2.889-2.889ZM10.861,25.389h-3.877V12.87h3.877v12.519Zm-1.957-14.158c-1.267,0-2.293-1.034-2.293-2.31s1.026-2.31,2.293-2.31,2.292,1.034,2.292,2.31-1.026,2.31-2.292,2.31Zm16.485,14.158h-3.858v-6.571c0-1.802-.685-2.809-2.111-2.809-1.551,0-2.362,1.048-2.362,2.809v6.571h-3.718V12.87h3.718v1.686s1.118-2.069,3.775-2.069,4.556,1.621,4.556,4.975v7.926Z" fill-rule="evenodd"></path></svg>
                            </button>
                        </div>
                        <div className="flex">
                            <a href="mailto:info@riversidelogistics.com" className="bg-emerald-950 hover:bg-emerald-800 border-emerald-500 btn-outline hover:text-gray-300 transition btn btn-sm">
                                info@riversidelogistics.com
                            </a>
                        </div>
                        <div>
                            <p className="text-gray-200 text-sm">123 Earnshaw St. Tondo, Manila, Philippines</p>
                        </div>

                    </div>
                </div>

            </div>
        </footer>
    );
}
