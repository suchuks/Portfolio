'use client';
import Loader from "@/app/loader/loader";
import { LayoutProps } from "@/hooks/type";
import { useEffect, useState } from "react";

const LoaderClient = ({children}:LayoutProps) =>{
    const [loading, setLoading] = useState(true);

    useEffect(() => {
      const handleLoad = () => {
        setLoading(false);
      };
  
      if (typeof window !== 'undefined') {
        if (document.readyState === 'complete') {
          setLoading(false);
        } else {
          window.addEventListener('load', handleLoad);
          return () => window.removeEventListener('load', handleLoad);
        }
      }
    }, []);
    return(
        <>{loading?
            (
                <Loader />
            ):(
                <div>{children}</div>
            )}
        </>
    );
    
}

export default LoaderClient;