const extractVariationName = (variations) => {
    let variationNames = [];
    if(variations){
        variations.forEach(variation => {
            variationNames.push(variation.nom_variation);
        });
    }
    return variationNames;
}

export default extractVariationName