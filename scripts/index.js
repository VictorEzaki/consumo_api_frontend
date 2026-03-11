async function getAllProducts() {
    try {
        const response = await fetch('https://fakestoreapi.com/products');
        if (!response.ok) {               
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const dados = await response.json();
        return dados;                     
    } catch (erro) {
        console.error('Erro ao buscar produtos:', erro);
        return [];                        
    }
}

async function cardProduct() {

    const result = getAllProducts();

    result.then((data) => {
        data.forEach(product => {

            const divCard = document.createElement('div');
            const title = document.createElement('h2');
            const description = document.createElement('span');
            const category = document.createElement('span');
            const price = document.createElement('span');
            const img = document.createElement('img');

            title.textContent = product.title;
            description.textContent = product.description;
            category.textContent = product.category;
            price.textContent = product.price;
            img.src = product.image;

            divCard.appendChild(img);
            divCard.appendChild(title);
            divCard.appendChild(description);
            divCard.appendChild(category);
            divCard.appendChild(price);

            document.getElementById('container-card-produtos').appendChild(divCard);
        });
    });
}

cardProduct();