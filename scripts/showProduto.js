

async function showProduct() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');

    const response = await fetch(`https://fakestoreapi.com/products/${id}`);
    const product = await response.json();

    const info = document.createElement("div");
    const divCard = document.createElement('div');
    const img = document.createElement('img');
    const title = document.createElement('h2');
    const description = document.createElement('p');
    const category = document.createElement('span');
    const price = document.createElement('span');
    const button = document.createElement('a');

    divCard.classList.add("product-card");
    img.classList.add("product-image");
    info.classList.add("product-info");
    title.classList.add("product-title");
    description.classList.add("product-description");
    category.classList.add("product-category");
    price.classList.add("product-price");
    button.classList.add("btn-voltar");
    button.href = 'index.html';
    button.textContent = 'Voltar'

    info.appendChild(title);
    info.appendChild(description);
    info.appendChild(category);
    info.appendChild(price);
    info.appendChild(button);

    
    title.textContent = product.title;
    description.textContent = product.description;
    category.textContent = product.category;
    price.textContent = `R$ ${product.price}`;
    img.src = product.image;
    button.dataset.id = product.id;
    
    divCard.appendChild(img);
    divCard.appendChild(info);
    divCard.appendChild(img);
    divCard.appendChild(title);
    divCard.appendChild(description);
    divCard.appendChild(category);
    divCard.appendChild(price);
    divCard.appendChild(button);

    document.getElementById('card-show-product').appendChild(divCard);
}

showProduct();