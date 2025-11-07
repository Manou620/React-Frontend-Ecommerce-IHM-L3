import React, { useState } from 'react'
import { Outlet } from 'react-router-dom'

// components
import MainTopBar from '../TopBar/MainTopBar';

//style
import style from '../../Styles/MainContent/MainConent.module.css'
import Footer from './Common/Footer/Footer';

function MainContent() {
    //Scroll 
    const [lastScrollTop, setLastSrollTop] = useState(0);
    const [showStickyHeader, setShowStickyHeader] = useState(true);

    //Scroll Top-Bar Animation
    const handleScroll = () => {
        const currentSrcoll = window.pageYOffset || document.documentElement.scrollTop;
        if(currentSrcoll > lastScrollTop) {
            setShowStickyHeader(false);
        }else{
            setShowStickyHeader(true);
        }
        setLastSrollTop(currentSrcoll);
    };

    window.addEventListener("scroll", handleScroll);


  return (
    <div className={style.app_container}>
        {/* <div className={`${style.sticky_header} ${showStickyHeader ? `${style.visible}` : ''}` }> */}
        <div className= {style.header}>
            <MainTopBar/>
        </div>  
        <>
            <Outlet/>
        </>
        <Footer></Footer>
    </div>
  )
}

export default MainContent