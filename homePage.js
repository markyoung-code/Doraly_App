
function homePageCSS(){
 return `
  <style>
 .home_container{
  width: 100%; 
  height: 100%; 
  display: flex; 
  flex-direction: column; 
  align-items: center;
  background-color: ${Theme.background}; 
 gap: 16px;
  

 }
 
</style>
 `


}


function homepage(){
  let html = `
    ${homePageCSS()}
    <div class="home_container">
      ${productCard("$15.99", "Tumbler", "https://example.com/tumbler.jpg")}
      ${productCard("$12.49", "Mug", "https://example.com/mug.jpg")}
      ${productCard("$9.99", "Notebook", "https://example.com/notebook.jpg")}
    </div>
  `
  navigate(html);
}



function productCardCSS(){
 return `
  <style>
    .product_card{
      width: 60%;
      background-color: ${Theme.card};
      border-radius: 15px;
      padding: 16px;
      box-sizing: border-box;
      box-shadow: 0 4px 10px rgba(0,0,0,0.1);

      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .product_image{
      width: 100%;
      height: 120px;
      object-fit: cover;
      border-radius: 12px;
    }

    .product_info{
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 25px;
    }

    .product_name{
      font-weight: 600;
    }

    .product_price{
      font-weight: 700;
      color: #333;
    }
  </style>
 `
}

function productCard(price, name, imgUrl){
 let html = `
  ${productCardCSS()}
  <div class="product_card">
    <img class="product_image" src="${imgUrl}" alt="${name}" />
    <div class="product_info">
      <span class="product_name">${name}</span>
      <span class="product_price">${price}</span>
    </div>
  </div>
 `
 return html;
}
