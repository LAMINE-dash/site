const catalogueProduits=[
    [
        'name'='Ordinateur',
        'prix'= 50,
        'stock'=10,
    ],
      [
        'name'='Ordinateur',
        'prix'= 50,
        'stock'=10,
    ],
      [
        'name'='Ordinateur',
        'prix'= 50,
        'stock'=10
    ]

];



forEach(catalogueProduits ){
     if(catalogueProduits['stock'] > 0){
        console.log('disponible');
    }
}
   
