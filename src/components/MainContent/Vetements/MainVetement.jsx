import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import axios from 'axios'
//import Img from '../../../assets/images/FB_IMG_16279288723267300.jpg'
import headerBckgImg from '../../../assets/images/Background/2637593Neo.jpg'
import searchIcon from '../../../assets/icons/menu/search_48px.png'
import leftArrow from '../../../assets/icons/menu/left_60px.png'
import rigthArrow from '../../../assets/icons/menu/arrow_60px.png'

//Styled Components
import MainProductDisplayer from '../Common/MainProductDisplayer.styled'
import StyledPathShower from '../Common/PathShower.styled'
import StyledTitle from '../Common/CategoryTitle.styled'
import StyledSubCategories from '../Common/SubCategories.styled'
import StyledFilterBar from '../Common/FilterBar.styled'
import ProductCard from '../Common/Products/ProductCard.styled'
import StyledProductLayout from '../Common/Products/ProductsLayout.styled'
import StyledPagination from '../Common/Pagination/StyledPagination.styled'

function MainVetement() {

  const [products, setProducts] = useState(null);
  const [categoriesList, setCategoriesList] = useState(null);
  //const [TotalPageNumber, setTotalPageNumber] = useState(0);
  const [currentOffset, setCurrentOffset] = useState(0);
  const [getProductParams, setGetProductParams] = useState({
    order_by : 'ID_PRODUIT',
    limit : 15,
    offset : 0,
    additional_parameter : 0,
    id_categorie : "",
    debut_date_vente : "",
    fin_date_vente : "",
    description_apropos_nom_marque : ""
  });

  const getProducts = async (offset = 0, desc = getProductParams.description_apropos_nom_marque, debut = getProductParams.debut_date_vente, fin = getProductParams.fin_date_vente, id_cat = getProductParams.id_categorie) => {
    console.log(getProductParams);
    try {
      const result = await axios.get("http://localhost:5000/api/produits", {
        params : {
          order_by : 'ID_PRODUIT',
          limit : 15,
          offset : offset,
          additional_parameter : 0,
          id_categorie : id_cat,
          debut_date_vente : debut,
          fin_date_vente : fin,
          description_apropos_nom_marque : desc
        }
      });
      console.log(result.data.data);
      //setTotalPageNumber(result.data.data)
      setProducts(result.data.data);
      setCurrentOffset(offset);
    } catch (error) {
        console.log(error)
    }
  }

  const setDateDebut = (e) => {
    console.log(e.target.value);
    if(getProductParams.fin_date_vente === "" || getProductParams.fin_date_vente >  e.target.value){
        setGetProductParams(prevState => ({ ...prevState, debut_date_vente: e.target.value }))
        getProducts(0, getProductParams.description_apropos_nom_marque, e.target.value, getProductParams.fin_date_vente);
    }
    console.log(getProductParams.debut_date_vente);
  }
  
  const setDateFin = (e) => {
    console.log(e.target.value);
    if(getProductParams.debut_date_vente === "" || getProductParams.debut_date_vente <  e.target.value){
        setGetProductParams(prevState => ({ ...prevState, fin_date_vente: e.target.value }));
        getProducts(0, getProductParams.description_apropos_nom_marque, getProductParams.debut_date_vente, e.target.value);
    }
    console.log(getProductParams.fin_date_vente);
  }

  const setDescription = (e) => {
    setGetProductParams(prevState => ({ ...prevState, description_apropos_nom_marque: e.target.value }));
    console.log(e.target.value);
    getProducts(0, e.target.value );
  }

  const setCategory = (e) => {
    console.log(e.target.value);
    setGetProductParams(prevState => ({ ...prevState, id_categorie: e.target.value }));
    getProducts(0, getProductParams.description_apropos_nom_marque, getProductParams.debut_date_vente, getProductParams.fin_date_vente, e.target.value);
  }

  const getCategories = async () => {
    try {
      const result = await axios.get('http://localhost:5000/api/categories');
      console.log(result.data.data);
      setCategoriesList(result.data.data);
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(()=>{
    console.log("zdxgfhcgjvk")
    getProducts();
    getCategories();
  }, []);

  return (
    <>
        <MainProductDisplayer>

            <StyledPathShower>
                <NavLink to={"/"} className="links">Acceuil</NavLink> &gt;
                <NavLink to={"/produits"} className="links">Vetements</NavLink> 
            </StyledPathShower>

            <StyledTitle>
              <div className="centered-text">
                <h2>#restez branché</h2>
                <p>Choisissez parmis une large gamme de produit venant de différents fournisseurs</p>
              </div>
              <div className="dark-ovarlay"></div>
              <img src={headerBckgImg} alt="" />
            </StyledTitle>

            {/* <StyledSubCategories>
              <button>tous categorie</button>
              <button>Su-categories 1</button>
              <button>Su-categories 1</button>
              <button>Su-categories 1</button>
              {/* <button>{datatest}</button> 
            </StyledSubCategories> */}

            <StyledFilterBar>
              <div className="text-input">
                <input type="text" placeholder='Decrivez un produit' value={getProductParams.description_apropos_nom_marque} onChange={(e) => setDescription(e)} />
                <img className='search-icon' src={searchIcon} alt="" />
              </div>
              <div className="filter-container">
                <div className='filter-group'>
                  <label htmlFor="id_categorie">Categorie</label>
                  <select name="id_categorie" id="id_categorie" value={getProductParams.id_categorie} onChange={(e) => setCategory(e)} >
                    <option value="">tous</option>
                    {
                      categoriesList && (
                        categoriesList.map((category, index) => {
                          return(
                            <option value={category.ID_CATEGORIE} key={index}>{category.NOM_CATEGORIE}</option>
                          )
                        })
                      )
                    }
                  </select>
                </div>
                <div className='filter-group'>
                  <label htmlFor="debut_date_vente">Debut de lancement</label>
                  <input type="date" name="debut_date_vente" id="debut_date_vente" value={getProductParams.debut_date_vente} onChange={(e) => setDateDebut(e)} />
                </div>
                <div className='filter-group'>
                  <label htmlFor="fin_date_vente">Fin de lancement</label>
                  <input type="date" name="fin_date_vente" id="fin_date_vente"  value={getProductParams.fin_date_vente} onChange={(e) => setDateFin(e)} />
                </div>
              </div>
              

            </StyledFilterBar>

            <StyledProductLayout>
            <div className="result">
                {/* {
                  currentOffset > 0 && (
                    <button onClick={()=>getProducts(currentOffset - 15)}>precedent</button>
                  )
                } */}
                <span>
                  {
                    products && products.pageNumber[0].total_page > 1 &&  (
                      <>Environ</>
                    )
                  }
                  {
                    products && (` ${products.pageNumber[0].total_page * 15} `)
                  } resultats trouves
                </span>
                {/* {
                  products && (currentOffset + 15) < (products.pageNumber[0].total_page * 15) && (
                    <button onClick={()=>getProducts(currentOffset + 15)} >suivant</button>
                  )
                } */}
              </div>
              <div className="result-container">
                {
                  products && (
                    products.produitList.map((product, index) => {
                      return(
                        <ProductCard data={product} key={index}/>
                      )
                    })
                  )
                }
                {/* //<ProductCard data={datatest}/> */}
                
              </div>
              <StyledPagination>
                {
                  currentOffset > 0 && (
                    <button onClick={()=>getProducts(currentOffset - 15)}>
                      <img src={leftArrow} alt="précedent" />
                    </button>
                  )
                }
                {
                  products && (currentOffset + 15) < (products.pageNumber[0].total_page * 15) && (
                    <button className='' onClick={()=>getProducts(currentOffset + 15)} >
                      <img src={rigthArrow} alt="suivant" />
                    </button>
                  )
                }
              </StyledPagination>
              {/* <div className="paginator">
                {
                  currentOffset > 0 && (
                    <button onClick={()=>getProducts(currentOffset - 15)}>precedent</button>
                  )
                }
                <span>
                  {
                    products && products.pageNumber[0].total_page > 1 && (
                      <>Environ</>
                    )
                  }
                  {
                    products && ` ${products.pageNumber[0].total_page * 15} `
                  } resultats trouves
                </span>
                {
                  products && (currentOffset + 15) < (products.pageNumber[0].total_page * 15) && (
                    <button onClick={()=>getProducts(currentOffset + 15)} >suivant</button>
                  )
                }
                
              </div> */}
            </StyledProductLayout>

        </MainProductDisplayer>

    </>
  )
}

export default MainVetement