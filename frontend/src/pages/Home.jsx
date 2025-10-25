
import React from 'react';
import Header from '../context/components/Header';
import SpecialityMenue from '../context/components/SpecialityMenue';
import TopDoctors from '../context/components/TopDoctors';
import Banner from '../context/components/Banner';
import Chatboat from '../context/components/Chatboat';
export const Home = () => {
  return (
    <div>
      <Chatboat/>
    <Header/>
    <SpecialityMenue/>
    
    <TopDoctors/> 
    <Banner/>
    <></>
    </div>
  )
}
export default Home