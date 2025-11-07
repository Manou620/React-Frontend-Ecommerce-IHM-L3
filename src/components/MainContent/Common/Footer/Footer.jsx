import StyledFooter from "./StyledFooter.styled"

import Logo from '../../../../assets/icons/menu/scarf_52px.png'
import Facebook from '../../../../assets/icons/Social_media/facebook_64px.png'
import Instagram from '../../../../assets/icons/Social_media/instagram_64px.png'
import WhatsApp from '../../../../assets/icons/Social_media/whatsapp_64px.png'
import { NavLink } from "react-router-dom"



function Footer() {
  return (
    <StyledFooter>
        <div className="col-container">
            <div className="col">
                <img className="logo" src={Logo} alt="Logo" />
                <h3>Contact</h3>
                <p> <strong>Siège :</strong>  Tanambao Fierenana, Fianarantsoa</p>
                <p> <strong>Téléphone :</strong>  +261 38 30 987 99, +261 34 80 280 31</p>
                <div className="follow">
                    <h4>Suivez-nous</h4>
                    <div className="icon">
                        <img src={Facebook} alt="Facebook" />
                        <img src={Instagram} alt="Instagram" />
                        <img src={WhatsApp} alt="WhatsApp" />
                    </div>
                </div>
            </div>
            <div className="col">
                <h3>A propos</h3>
                <NavLink className="link" to={"#"}>Qui nous sommes ?</NavLink>
                <NavLink className="link" to={"/vendre"}>Vendre</NavLink>
                <NavLink className="link" to={"#"}>Politique de confidentialité</NavLink>
                <NavLink className="link" to={"#"}>Information de livraison</NavLink>
            </div>
            <div className="col">
                <h3>Mon Compte</h3>
                <NavLink className="link" to={"user_account"}>Info</NavLink>
                <NavLink className="link" to={"#"}>Connexion</NavLink>
                <NavLink className="link" to={"#"}>Voir panier</NavLink>
                <NavLink className="link" to={"#"}>Aide</NavLink>
            </div>
        </div>
    
        <div className="copyrigth">
            <p> 2024, E-Wear - Site Web Dynamique de vente concurrentielle</p>
        </div>
    </StyledFooter>
  )
}

export default Footer