import TestimonialCard from "../../../components/TestimonialCard";

export default function Testimonials() {
    return (
        <section id="testimonials" className="bg-amber-500 py-12">
            <div className="mx-auto px-6 container">
                <h2 className="mb-8 font-bold text-white text-3xl text-center">What Our Clients Say</h2>
                <div className="rounded-box lg:w-full h-36 lg:carousel-horizontal carousel carousel-vertical">
                    <div id="testimonial1" className="relative lg:flex lg:justify-center w-full carousel-item">
                        <TestimonialCard
                            quote="Riverside Logistics has been our trusted partner for over five years. Their reliability and efficiency are unmatched."
                            author="John Doe"
                            position="CEO"
                        />
                    </div>
                    <div id="testimonial2" className="relative lg:flex lg:justify-center w-full carousel-item">
                        <TestimonialCard
                            quote="The team at Riverside Logistics goes above and beyond to ensure our shipments are delivered on time and in perfect condition."
                            author="Jane Smith"
                            position="Operations Manager"
                        />
                    </div>
                    <div id="testimonial3" className="relative lg:flex lg:justify-center w-full carousel-item">
                        <TestimonialCard
                            quote="I've worked with many logistics companies, but Riverside Logistics stands out for their professionalism and dedication to customer satisfaction."
                            author="Robert Johnson"
                            position="Sales Director"
                        />
                    </div>
                </div>
                <div className="z-10 flex justify-center space-x-2 mt-4 w-full">
                    <a href="#testimonial1" className="btn-outline btn btn-sm btn-circle [[id='testimonial1']:target~&]:btn-active">1</a>
                    <a href="#testimonial2" className="btn-outline btn btn-sm btn-circle [[id='testimonial2']:target~&]:btn-active">2</a>
                    <a href="#testimonial3" className="btn-outline btn btn-sm btn-circle [[id='testimonial3']:target~&]:btn-active">3</a>
                </div>
            </div>
        </section>
    );
}