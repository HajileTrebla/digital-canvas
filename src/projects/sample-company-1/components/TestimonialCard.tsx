export default function TestimonialCard({ quote, author, position }: { quote: string; author: string; position: string }) {
    return (
        <div className="justify-center bg-white shadow-lg p-6 rounded-lg">
            <p className="text-gray-700 text-sm lg:text-lg italic">{quote}</p>
            <p className="mt-4 text-gray-500 text-sm lg:text-lg text-right">— {author}, {position}</p>
        </div>
    );
}