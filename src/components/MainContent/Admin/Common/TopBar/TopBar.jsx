import StyledAdminTopBar from "./StyledTopBarAdmin.styled"
import EventBus from '../../../../../../util/EventBus'



function TopBar({toggleSideBar}) {

    const handleSearch = (e) => {
        // setSearchAttribute(prevState => ({...prevState, nom_client : e.target.value}))
        // setSearchAttribute(prevState => ({...prevState, numero_compte : e.target.value}))
        EventBus.emit('performingSearch', {
            nom_client : e.target.value,
            numero_compte : e.target.value,
            limit : 15,
            orderBy : 'numero_compte',
            offset : 0
        });
    }

    const togglingSideBar = () => {
        toggleSideBar();
    }

  return (
    <StyledAdminTopBar>
        <div className={"menu_icon"} onClick={togglingSideBar} >
            <img src="" alt="menu" />
        </div>
        <div className={"search_container"}>
            <img src="" alt="Q" className={"search_icon"}/>
            <input className={"search_input"} type="text" onChange={(e) => handleSearch (e)} placeholder='rechercher nom, numero'/>
        </div>
        <div className="rigth-header">
            <h4>Gestion de pret bancaire</h4>
        </div>
    </StyledAdminTopBar>
  )
}

export default TopBar