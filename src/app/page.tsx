import React from 'react';
import HomeData from './home/home-data';
import GuestLayout from '@/components/Layouts/GuestLayout';

const Page = () => {
  return (
    <div className="h-full w-full md:w-full lg:w-full xl:w-full">
      <GuestLayout>
        <HomeData />
      </GuestLayout>
    </div>
  );
}

export default Page;
