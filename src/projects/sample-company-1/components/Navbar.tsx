export default function Navbar() {
    return (
        <header className="bg-green-950 shadow-md py-2 text-gray-100">
            <div className="grid grid-cols-5 mx-auto px-6 container">
                <a className="items-center col-span-1 font-bold text-m hover:text-gray-300 transition" href="/">
                    <span>RIVERSIDE LOGISTICS</span>
                </a>
                <nav className="flex justify-center items-center gap-6 col-span-3">
                    <a className="hover:text-gray-300 transition" href="#services">Services</a>
                    <a className="hover:text-gray-300 transition" href="#about">About</a>
                    <a className="hover:text-gray-300 transition" href="#contact">Contact</a>
                </nav>
                <a className="col-span-1 hover:text-gray-300 transition" href="/login">
                    Login
                </a>
            </div>
        </header>
    );
}