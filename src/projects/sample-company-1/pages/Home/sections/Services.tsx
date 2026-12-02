import ServiceCard from "../../../components/ServiceCard";
import freightIcon from "../../../assets/freight_transportation.jpg";
import warehouseIcon from "../../../assets/warehouses.jpg";
import supplyChainIcon from "../../../assets/supply_chain.jpg";

export default function Services() {
    return (
        <main id="services" className="flex flex-col bg-gray-100">
            <div className="flex flex-col gap-4 px-12 lg:px-24 py-6 lg:py-12">
                <h2 className="font-bold text-gray-900 text-4xl">
                    Our Services
                </h2>
                <p className="text-gray-700">
                    We offer a wide range of logistics services to meet your needs.
                </p>
            </div>
            <div className="gap-8 grid grid-cols-1 lg:grid-cols-3 px-12 lg:px-24 py-6 lg:py-12">
                <ServiceCard
                    title="Freight Transportation"
                    description="Reliable and efficient freight transportation solutions for your business."
                    image={freightIcon}
                />
                <ServiceCard
                    title="Warehousing"
                    description="Secure and well-managed warehousing solutions to store your goods."
                    image={warehouseIcon}
                />
                <ServiceCard
                    title="Supply Chain Management"
                    description="Comprehensive supply chain management to optimize your operations."
                    image={supplyChainIcon}
                />
            </div>
        </main>
    )
};