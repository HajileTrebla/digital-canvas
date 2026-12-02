export default function ServiceCard({ title, description, image }: { title: string; description: string; image: string }) {
    return (
        <div className="flex flex-col gap-2 md:gap-4 bg-white shadow-md p-4 md:p-6 rounded-lg">
            <div className="flex justify-center items-center h-48 lg:h-64">
                <img src={image} alt={`${title}`} className="w-full h-full object-bottom object-cover" />
            </div>
            <h3 className="font-bold text-lg">{title}</h3>
            <p className="text-gray-700">{description}</p>
        </div>
    );
}