export default function Contact() {
    return (
        <section id="contact" className="bg-emerald-950 py-12">
            <div className="mx-auto px-6 container">
                <h2 className="mb-8 font-bold text-gray-100 text-3xl text-center">Get in Touch</h2>
                <p className="mb-8 text-gray-200 text-center">Have questions or need assistance? Reach out to us and we'll be happy to help.</p>
                <div className="flex justify-center">
                    <a href="mailto:info@riversidelogistics.com" className="hover:bg-emerald-800 border-emerald-500 btn-outline hover:text-gray-300 transition btn btn-lg">
                        Contact Us
                    </a>
                </div>
            </div>
        </section>
    );
}