import axios from "axios";

class CardItemClass {
    constructor(article, id_utilisateur, product_image = null, cardItem = null ) {
        if(!cardItem){
            this.id_adresse = null;
            this.id_article = article.ID_ARTICLE;
            this.id_utilisateur = id_utilisateur;
            this.id_methode_payment = null;
            this.date_de_livraison = null;
            this.quantite_commande = 1;
            this.dateCommande = null;
            this.qte_importe = article.QUANTITE_IMPORTE
            this.prix_unitaire = article.PRIX_DE_VENTE
            this.prix_original = article.PRIX_ORIGINAL
            this.article_image = article.ARTICLE_IMAGE
            this.variations = article.variations
            this.product_image = product_image
            this.nom_produit = article.nom_produit
            this.marque = article.marque
            article.variations.forEach(variation => {
                this[variation] = article[variation];
            });
        }else{
            this.id_adresse = cardItem.id_adresse;
            this.id_article = cardItem.id_article;
            this.id_utilisateur = cardItem.id_utilisateur;
            this.id_methode_payment = cardItem.id_methode_payment;
            this.date_de_livraison = cardItem.date_de_livraison;
            this.quantite_commande = cardItem.quantite_commande;
            this.dateCommande = cardItem.dateCommande;
            this.qte_importe = cardItem.qte_importe
            this.prix_unitaire = cardItem.prix_unitaire
            this.prix_original = cardItem.prix_original
            this.article_image = cardItem.article_image
            this.variations = cardItem.variations
            this.product_image = cardItem.product_image
            this.nom_produit = cardItem.nom_produit
            this.marque = cardItem.marque
            cardItem.variations.forEach(variation => {
                this[variation] = cardItem[variation];
            });
        }
        
    }

    createNewDate(){
        const currentDate = new Date();
        return currentDate.toISOString().split('T')[0];
    }

    setDateCommande(){
        this.dateCommande = this.createNewDate();
    }
    
    setIdAdresse(is_adresse){
        this.id_adresse = is_adresse;
    }

    setIdMethodePayment(id_methode_payment){
        this.id_methode_payment = id_methode_payment;
    }

    setDateLivraison(date){
        this.date_de_livraison = date;
    }

    async addQteCommande(qte_to_add){
        await axios.get(`http://localhost:5000/api/articles/totalQteCommanded` , 
        {
          query : {id_article : this.id_article}
        }).then((res)=>{
        console.log(res.data.data[0].total_Commande)
        if(res.data.data[0].total_Commande == null || res.data.data[0].total_Commande + (this.quantite_commande + qte_to_add) <= this.qte_importe ){
          this.quantite_commande += qte_to_add;
          return {
            code : "success",
            message : "Carte mis a jour"
          }
        }else{
            return {
                code : "error",
                message : "Stock Insufissant"
            }
        }
      }).catch(err => {
        console.log(err);
      })
    }

    reduceQteCommande(qte_to_reduce){
        if(this.quantite_commande - qte_to_reduce < 0){
            return {
                code: "error",
                message : "Quantité invalide"
            }
        }else{
            this.quantite_commande -= qte_to_reduce;
            return {
                code : "success",
                message : "Carte mis a jour"
            }
        }
    }

    async setQteCmd(qte){
        let returnedResult = {
            code : "success",
            message : "Carte mis a jour"
        }

        await axios.get(`http://localhost:5000/api/articles/totalQteCommanded` , 
        {
          params:{
            id_article : this.id_article
          }
        }).then((res)=>{
            const result = parseInt(res.data.data[0].total_Commande )+ qte;
            console.log(res.data.data[0].total_Commande)
            console.log(result);
            if(res.data.data[0].total_Commande == null || parseInt(res.data.data[0].total_Commande) + qte <= this.qte_importe ){
            this.quantite_commande = qte;
            console.log("ato am succes")
            }else{
                console.log("ato echec");
                returnedResult = {
                    code : "echec",
                    message : "Quantite insuffisant"
                }
            }
      }).catch(err => {
        console.log(err);
      })

      return returnedResult;
    }

    getNumberOfCommand(){
        console.log(this.quantite_commande);
        return this.quantite_commande;
    }
}

export default CardItemClass;