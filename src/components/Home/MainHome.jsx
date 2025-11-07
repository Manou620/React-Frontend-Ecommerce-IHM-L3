import React from 'react'
import { NavLink } from 'react-router-dom'
import livraisonIllustration from '../../assets/images/delivering_illustration.jpg'

//styledComponent
import StyledPathShower from '../MainContent/Common/PathShower.styled'
import StyledMainHome from './StyledMainhome.styled';
import Footer from '../MainContent/Common/Footer/Footer';

import imgProduct from '../../assets/images/FB_IMG_16279703334376494.jpg'
import moreImg from '../../assets/icons/menu/more_60px.png'
import securityImg from '../../assets/images/img/5e79fdf8-f5cb-492a-be01-31d0748479b6.jpeg'
import garatieImg from '../../assets/images/img/jm-app-illustration-1_4x.png'
import SAVImg from '../../assets/images/img/organic-flat-customer-support-illustration_23-2148899174.jpg'

function MainHome() {

  console.log(JSON.parse(localStorage.getItem('userInfo')));
  return (
    <StyledMainHome>
        <StyledPathShower>
            <NavLink to={"/"} className="links">Acceuil</NavLink>
        </StyledPathShower>

        <div id="hero">
          <h1>E-Wear</h1>
          <h2>Trouvez votre Style ,</h2>
          <h2>Lancez votre produit</h2>
          <p>Un site web dynamique de vente concurrentielle</p>
          <button>Voir les Produits</button>
          <img src="" alt="" />
        </div>

        <section id='feature' className='section-p1'>
          <div className="fe-box">
            <img src={livraisonIllustration} alt="img" />
            <h6>Livraison gratuite</h6>
          </div>
          <div className="fe-box">
            <img src={securityImg} alt="img" />
            <h6>Sécurisé</h6>
          </div>
          <div className="fe-box">
            <img src={garatieImg} alt="img" />
            <h6>Garantie</h6>
          </div>
          <div className="fe-box">
            <img src={SAVImg} alt="img" />
            <h6>Service après vente</h6>
          </div>
        </section>

        <section id='product1' className='section-p1'>
          <h2>Produits récents</h2>
          <div className="pro-container">
            <div className="pro">
              <img className='pro-image' src={imgProduct} alt="image" />
              <div className="description">
                <span>Nike</span>
                <h4>Jordan 3</h4>
                <p>Le tout nouveau Jordan 3</p>
              </div>
              <NavLink to={"#"} className="details-link"> 
                <img className='details-image' src={moreImg} alt="more" /> 
              </NavLink>
            </div> 
            <div className="pro">
              <img className='pro-image' src={imgProduct} alt="image" />
              <div className="description">
                <span>Nike</span>
                <h4>Jordan 3</h4>
                <p>Le tout nouveau Jordan 3</p>
              </div>
              <NavLink to={"#"} className="details-link"> <img className='details-image' src={moreImg} alt="more" /> </NavLink>
            </div> 
            <div className="pro">
              <img className='pro-image' src={imgProduct} alt="image" />
              <div className="description">
                <span>Nike</span>
                <h4>Jordan 3</h4>
                <p>Le tout nouveau Jordan 3</p>
              </div>
              <NavLink to={"#"} className="details-link"> <img className='details-image' src={moreImg} alt="more" /> </NavLink>
            </div> 
            <div className="pro">
              <img className='pro-image' src={imgProduct} alt="image" />
              <div className="description">
                <span>Nike</span>
                <h4>Jordan 3</h4>
                <p>Le tout nouveau Jordan 3</p>
              </div>
              <NavLink to={"#"} className="details-link"> <img className='details-image' src={moreImg} alt="more" /> </NavLink>
            </div> 
            <div className="pro">
              <img className='pro-image' src={imgProduct} alt="image" />
              <div className="description">
                <span>Nike</span>
                <h4>Jordan 3</h4>
                <p>Le tout nouveau Jordan 3</p>
              </div>
              <NavLink to={"#"} className="details-link"> <img className='details-image' src={moreImg} alt="more" /> </NavLink>
            </div> 
            <div className="pro">
              <img className='pro-image' src={imgProduct} alt="image" />
              <div className="description">
                <span>Nike</span>
                <h4>Jordan 3</h4>
                <p>Le tout nouveau Jordan 3</p>
              </div>
              <NavLink to={"#"} className="details-link"> <img className='details-image' src={moreImg} alt="more" /> </NavLink>
            </div> 
            <div className="pro">
              <img className='pro-image' src={imgProduct} alt="image" />
              <div className="description">
                <span>Nike</span>
                <h4>Jordan 3</h4>
                <p>Le tout nouveau Jordan 3</p>
              </div>
              <NavLink to={"#"} className="details-link"> <img className='details-image' src={moreImg} alt="more" /> </NavLink>
            </div> 
            <div className="pro">
              <img className='pro-image' src={imgProduct} alt="image" />
              <div className="description">
                <span>Nike</span>
                <h4>Jordan 3</h4>
                <p>Le tout nouveau Jordan 3</p>
              </div>
              <NavLink to={"#"} className="details-link"> <img className='details-image' src={moreImg} alt="more" /> </NavLink>
            </div> 
          </div>
        </section>

        {/* <Footer>

        </Footer> */}

    </StyledMainHome>
  )
}

export default MainHome