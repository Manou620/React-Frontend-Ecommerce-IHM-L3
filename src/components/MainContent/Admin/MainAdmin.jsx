import { Outlet } from 'react-router-dom'
import { useRef } from 'react';
import StyledMainAdmin from './StyledMainAdmin.styled'
import TopBar from './Common/TopBar/TopBar'
import SideBar from './Common/SideBar/SideBar'

function MainAdmin() {

const sidebarRef = useRef(null);

  //function pour toggle le sideBar (cette fonction est passe en props au composant TopBar)
  const toggleSideBar = () => {
    sidebarRef.current.classList.toggle('sidebar-responsive');
    //console.log(sidebarRef.current);
  }

  return (
    <StyledMainAdmin>
        <div className="grid-container">
            {/* HEADER */}
            <header className="header">
            <TopBar toggleSideBar={toggleSideBar}></TopBar>
            </header>
            {/* END-HEADER */}

            {/* SIDEBAR */}
            <aside id="sidebar" ref={sidebarRef}>
            <SideBar toggleSideBar={toggleSideBar}></SideBar>
            </aside>
            {/* END-SIDEBAR */}

            {/* MAIN */}
            <main className="main-container">
            <Outlet></Outlet>
            </main>
            {/* END-MAIN */}

        </div>
    </StyledMainAdmin>
    )
}

export default MainAdmin;
