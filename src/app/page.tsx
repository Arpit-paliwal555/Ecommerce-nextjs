import ProductList from "@/components/ProductList";
import Image from "next/image";
const HomePage = async ({searchParams}:{
    searchParams: Promise<{category: string}>
}) => {
    const  category  = (await searchParams).category;
    return (
        <div className="">
            <div className="relative aspect-3/1 mb-12">
                <Image src="/featured.png" alt="Homepage" layout="fill" objectFit="cover" />
            </div>
            <ProductList category={category}/>
        </div>
    );
}

export default HomePage;