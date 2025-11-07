import { useEffect, useState } from 'react';
import CreateUpdateProductForm from '../../CRUD/Produit/CreateUpdateProductForm';
import axios from "axios";
import { NavLink } from 'react-router-dom';
//import { param } from '../../../../../../../Express/api/produits/produit.router';
import disable from '../../../../../assets/icons/menu/unavailable_48px.png'
import BasicNotification from '../../../Common/Notifications/BasicNotification/BasicNotification';

function TousLesProduits({className}) {

  const userInfo = JSON.parse(localStorage.getItem('userInfo'));  

  const [isOpenCUForm, setIsOpenCUForm] = useState(false);
  const [getProductParams, setGetProductParams] = useState({
    order_by : 'ID_PRODUIT',
    limit : 15,
    offset : 0,
    id_utilisateur : userInfo.user.ID_UTILISATEUR,
    additional_parameter : 1
  });

  const [products, setProducts] = useState(null);
  const [diplayResult, setDiplayResult] = useState(null);
  

  const handleCloseModal = () => {
    setIsOpenCUForm(false);
  }

  const handleOpenModal = () => {
    setIsOpenCUForm(true);
  }

  const handleCloseNotifModal = () => {
    setDiplayResult(false);
  }

  const getProductList = async () =>{
    try {
      const result = await axios.get("http://localhost:5000/api/produits", {
        params : getProductParams
      });
      console.log(result.data.data);
      setProducts(result.data.data);
    } catch (error) {
        console.log(error)
    }
  }

  const handleAddProduct = (code, message) => {
        setIsOpenCUForm(false);
        setDiplayResult({
            code : code,
            message : message,
            display : true
        });
        if(code === "Info"){
            getProductList();
        }
  }

  useEffect(()=>{
    getProductList();
  }, [])

  return (
    <div className={className}>
      <div className="header">
        <span className='title'>Tous les produits : {products && ((products.produitList.length))} </span>
        <button className='nouveau-btn' onClick={handleOpenModal}>Nouveau Produit</button>
      </div>
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <td></td>
              <td>NOM</td>
              <td>CATEGORIE</td>
              <td>MARQUE</td>
              <td>DESCRIPTION</td>
              <td>MATERIEL</td>
              <td>A Propos</td>
              <td>Desactiver</td>
              <td></td>
              <td></td>
            </tr>
          </thead>
          <tbody>
            {
              products && (
                products.produitList.map((product, index) => {
                  return(
                    <tr key={index}>
                      <td><img className='article-img' src={`http://localhost:5000/images/product_image/` + product.IMAGE} alt="" /></td>
                      <td>{product.NOM_PRODUIT}</td>
                      <td>{product.NOM_CATEGORIE}</td>
                      <td>{product.MARQUE}</td>
                      <td>{product.DESCRIPTION_PRODUIT}</td>
                      <td>{product.MATERIEL}</td>
                      <td>{product.A_PROPOS}</td>
                      <td><img className='disable' src={disable} alt="" /></td>
                      <td><NavLink className="article-link" to={`/vendre/article/${product.ID_PRODUIT}`}>Voir articles</NavLink></td>
                    </tr>
                  )
                })
              )
            }
          </tbody>
        </table>
      </div>

      {
        isOpenCUForm &&(
          <CreateUpdateProductForm isOpen={isOpenCUForm} onClose={handleCloseModal} displayResult={handleAddProduct}/>
        )
      }

      {
        diplayResult && (
          <BasicNotification
            message={diplayResult.message}
            code={diplayResult.code}
            closeNotif={handleCloseNotifModal}
          >

          </BasicNotification>
        )
      }
      
      
    </div>
  )
}

export default TousLesProduits