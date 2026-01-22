import { LayoutProps } from "@/hooks/type";
import Header from "./Header";
import Footer from "./Footer";
import LoaderClient from "./LoaderClient";

const GuestLayout = ({children}:LayoutProps) => {
    return(
        <div className="md:w-full md:h-full">
            <LoaderClient>
                <Header/>
                {children}                
                <Footer/>                               
            </LoaderClient>

        </div>
    )
}

export default GuestLayout;