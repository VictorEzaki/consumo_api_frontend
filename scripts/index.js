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

            const divCard = document.createElement('a');
            const title = document.createElement('h2');
            const category = document.createElement('span');
            const price = document.createElement('span');
            const img = document.createElement('img');
            const button = document.createElement('button');

            title.textContent = product.title;
            category.textContent = product.category;
            price.textContent = `R$ ${product.price}`;
            img.src = product.image;
            button.textContent = "Ver com detalhes";
            button.dataset.id = product.id;

            divCard.appendChild(img);
            divCard.appendChild(title);
            divCard.appendChild(category);
            divCard.appendChild(price);
            divCard.appendChild(button);

            document.getElementById('container-card-produtos').appendChild(divCard);
        });
    });
}

async function adicionarProduto(productId) {
    const response = await fetch('https://fakestoreapi.com/carts', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            userId: 1,
            date: new Date(),
            products: [
                {
                    productId: productId,
                    quantity: 1
                }
            ]
        })
    });

    const data = await response.json();
    console.log(data);
}

document.addEventListener('click', (e) => {
    const id = e.target.dataset.id;
    window.location.href = `show-product.html?id=${id}`
})

cardProduct();