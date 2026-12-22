
/* =================================
   NOIR - SISTEMA DO CARDÁPIO
================================= */

// PRODUTOS DO RESTAURANTE

const noirProducts = [
    {
        id: 1,
        name: "Bruschetta Italiana",
        category: "entradas",
        description: "Pão artesanal, tomate fresco, manjericão e azeite.",
        price: 28.90,
        image: "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=800"
    },
    {
        id: 2,
        name: "Carpaccio Especial",
        category: "entradas",
        description: "Lâminas finas de carne, parmesão e molho especial.",
        price: 39.90,
        image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=800"
    },
    {
        id: 3,
        name: "Filé ao Molho Madeira",
        category: "principais",
        description: "Filé grelhado com molho madeira e acompanhamentos.",
        price: 69.90,
        image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800"
    },
    {
        id: 4,
        name: "Risoto de Cogumelos",
        category: "principais",
        description: "Arroz arbóreo, cogumelos frescos e parmesão.",
        price: 59.90,
        image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=800"
    },
    {
        id: 5,
        name: "Penne ao Molho Cremoso",
        category: "massas",
        description: "Massa italiana com molho cremoso e parmesão.",
        price: 48.90,
        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=800"
    },
    {
        id: 6,
        name: "Lasanha Especial",
        category: "massas",
        description: "Camadas de massa, molho artesanal e queijo.",
        price: 54.90,
        image: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=800"
    },
    {
        id: 7,
        name: "Cheesecake",
        category: "sobremesas",
        description: "Cheesecake artesanal com calda de frutas vermelhas.",
        price: 24.90,
        image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=800"
    },
    {
        id: 8,
        name: "Petit Gâteau",
        category: "sobremesas",
        description: "Bolo de chocolate com interior cremoso.",
        price: 29.90,
        image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=800"
    },
    {
        id: 9,
        name: "Suco Natural",
        category: "bebidas",
        description: "Suco natural preparado na hora.",
        price: 12.90,
        image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=800"
    },
];

// ESTADO DO SISTEMA

let noirCart = [];
let noirActiveCategory = "todos";
let noirSearchTerm = "";

// ELEMENTOS

const noirProductsContainer =
    document.getElementById("noirProducts");

const noirCartPanel =
    document.getElementById("noirCartPanel");

const noirCartOverlay =
    document.getElementById("noirCartOverlay");

const noirCartItems =
    document.getElementById("noirCartItems");

const noirCartCount =
    document.getElementById("noirCartCount");

const noirCartTotal =
    document.getElementById("noirCartTotal");

// FORMATAÇÃO DE PREÇO

function noirFormatPrice(value) {
    return value.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// EXIBIR PRODUTOS

function noirRenderProducts() {

    const filteredProducts = noirProducts.filter(product => {

        const matchesCategory =
            noirActiveCategory === "todos" ||
            product.category === noirActiveCategory;

        const matchesSearch =
            product.name.toLowerCase().includes(noirSearchTerm) ||
            product.description.toLowerCase().includes(noirSearchTerm);

        return matchesCategory && matchesSearch;
    });

    noirProductsContainer.innerHTML = "";

    if (filteredProducts.length === 0) {
        noirProductsContainer.innerHTML =
            '<p class="noir-no-results">Nenhum produto encontrado.</p>';
        return;
    }

    filteredProducts.forEach(product => {

        const card = document.createElement("article");
        card.className = "noir-product";

        const image = document.createElement("img");
        image.src = product.image;
        image.alt = product.name;
        image.loading = "lazy";

        const info = document.createElement("div");
        info.className = "noir-product-info";

        const name = document.createElement("h3");
        name.textContent = product.name;

        const description = document.createElement("p");
        description.textContent = product.description;

        const bottom = document.createElement("div");
        bottom.className = "noir-product-bottom";

        const price = document.createElement("span");
        price.className = "noir-product-price";
        price.textContent = noirFormatPrice(product.price);

        const button = document.createElement("button");
        button.className = "noir-add-button";
        button.textContent = "Adicionar +";
        button.addEventListener("click", () => {
            noirAddToCart(product.id);
        });

        bottom.append(price, button);
        info.append(name, description, bottom);
        card.append(image, info);

        noirProductsContainer.appendChild(card);
    });
}

// FILTRAR CATEGORIAS

document.querySelectorAll(".noir-category").forEach(button => {

    button.addEventListener("click", () => {

        document.querySelectorAll(".noir-category")
            .forEach(item => item.classList.remove("active"));

        button.classList.add("active");

        noirActiveCategory = button.dataset.category;

        noirRenderProducts();
    });
});

// PESQUISA

document.getElementById("noirSearch")
    .addEventListener("input", event => {

        noirSearchTerm = event.target.value
            .toLowerCase()
            .trim();

        noirRenderProducts();
    });

// ADICIONAR AO CARRINHO

function noirAddToCart(productId) {

    const product = noirProducts.find(item => item.id === productId);

    if (!product) return;

    const existingItem = noirCart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        noirCart.push({
            ...product,
            quantity: 1
        });
    }

    noirRenderCart();
}

// ALTERAR QUANTIDADE

function noirChangeQuantity(productId, change) {

    const item = noirCart.find(product => product.id === productId);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        noirCart = noirCart.filter(product => product.id !== productId);
    }

    noirRenderCart();
}

// CALCULAR TOTAL

function noirGetTotal() {

    return noirCart.reduce((total, item) => {
        return total + item.price * item.quantity;
    }, 0);
}

// ATUALIZAR CARRINHO

function noirRenderCart() {

    noirCartItems.innerHTML = "";

    if (noirCart.length === 0) {

        noirCartItems.innerHTML =
            '<p class="noir-empty-cart">Seu carrinho está vazio.</p>';

    } else {

        noirCart.forEach(item => {

            const cartItem = document.createElement("div");
            cartItem.className = "noir-cart-item";

            const details = document.createElement("div");

            const name = document.createElement("h4");
            name.textContent = item.name;

            const unitPrice = document.createElement("small");
            unitPrice.textContent = noirFormatPrice(item.price) + " cada";

            const subtotal = document.createElement("div");
            subtotal.className = "noir-cart-item-price";
            subtotal.textContent =
                noirFormatPrice(item.price * item.quantity);

            details.append(name, unitPrice, subtotal);

            const quantity = document.createElement("div");
            quantity.className = "noir-quantity";

            const decrease = document.createElement("button");
            decrease.textContent = "−";
            decrease.setAttribute("aria-label", "Diminuir quantidade");
            decrease.addEventListener("click", () => {
                noirChangeQuantity(item.id, -1);
            });

            const number = document.createElement("span");
            number.textContent = item.quantity;

            const increase = document.createElement("button");
            increase.textContent = "+";
            increase.setAttribute("aria-label", "Aumentar quantidade");
            increase.addEventListener("click", () => {
                noirChangeQuantity(item.id, 1);
            });

            quantity.append(decrease, number, increase);
            cartItem.append(details, quantity);

            noirCartItems.appendChild(cartItem);
        });
    }

    const totalQuantity = noirCart.reduce(
        (total, item) => total + item.quantity, 0
    );

    noirCartCount.textContent = totalQuantity;

    noirCartTotal.textContent = noirFormatPrice(noirGetTotal());

    noirUpdateOrderSummary();
}

// ABRIR E FECHAR PAINEL

function noirOpenCart() {

    noirCartPanel.classList.add("active");
    noirCartOverlay.classList.add("active");

    noirCartPanel.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
}

function noirCloseCart() {

    noirCartPanel.classList.remove("active");
    noirCartOverlay.classList.remove("active");

    noirCartPanel.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
}

document.getElementById("noirOpenCart")
    .addEventListener("click", noirOpenCart);

document.getElementById("noirCloseCart")
    .addEventListener("click", noirCloseCart);

noirCartOverlay.addEventListener("click", noirCloseCart);

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        noirCloseCart();
    }
});

// CONTINUAR PARA FINALIZAÇÃO

document.getElementById("noirCheckout")
    .addEventListener("click", () => {

        if (noirCart.length === 0) {
            alert("Adicione produtos ao seu carrinho primeiro.");
            return;
        }

        noirCloseCart();

        document.getElementById("noirCheckoutSection")
            .classList.add("active");

        document.getElementById("noirCheckoutSection")
            .scrollIntoView({ behavior: "smooth" });
    });

// VOLTAR AO CARDÁPIO

document.getElementById("noirBackToMenu")
    .addEventListener("click", () => {

        document.getElementById("noirCheckoutSection")
            .classList.remove("active");

        document.getElementById("cardapio")
            .scrollIntoView({ behavior: "smooth" });
    });

// MODALIDADE DO PEDIDO

const noirOrderType = document.getElementById("noirOrderType");
const noirAddressGroup = document.getElementById("noirAddressGroup");
const noirAddress = document.getElementById("noirAddress");

noirOrderType.addEventListener("change", () => {

    const isDelivery = noirOrderType.value === "delivery";

    noirAddressGroup.style.display = isDelivery ? "flex" : "none";
    noirAddress.required = isDelivery;

    if (!isDelivery) {
        noirAddress.value = "";
    }
});

noirOrderType.dispatchEvent(new Event("change"));

// RESUMO DO PEDIDO

function noirUpdateOrderSummary() {

    const summary = document.getElementById("noirOrderSummary");
    const reviewTotal = document.getElementById("noirReviewTotal");

    if (!summary || !reviewTotal) return;

    summary.innerHTML = "";

    noirCart.forEach(item => {

        const line = document.createElement("div");
        line.className = "noir-review-line";

        const name = document.createElement("span");
        name.textContent = `${item.quantity}x ${item.name}`;

        const price = document.createElement("strong");
        price.textContent =
            noirFormatPrice(item.price * item.quantity);

        line.append(name, price);
        summary.appendChild(line);
    });

    reviewTotal.textContent = noirFormatPrice(noirGetTotal());
}

// CONFIRMAR PEDIDO - DEMONSTRAÇÃO

document.getElementById("noirOrderForm")
    .addEventListener("submit", event => {

        event.preventDefault();

        if (noirCart.length === 0) {
            alert("Seu carrinho está vazio.");
            return;
        }

        const customerName =
            document.getElementById("noirCustomerName").value.trim();

        const customerPhone =
            document.getElementById("noirCustomerPhone").value.trim();

        const orderType = noirOrderType.value;

        const address = noirAddress.value.trim();

        if (!customerName || !customerPhone) {
            alert("Preencha seus dados.");
            return;
        }

        if (orderType === "delivery" && !address) {
            alert("Informe o endereço de entrega.");
            return;
        }

        const order = {
            customer: customerName,
            phone: customerPhone,
            type: orderType,
            address: orderType === "delivery" ? address : null,
            items: noirCart.map(item => ({
                id: item.id,
                name: item.name,
                quantity: item.quantity,
                price: item.price
            })),
            total: noirGetTotal(),
            createdAt: new Date().toISOString()
        };

        console.log("Pedido demonstrativo NOIR:", order);

        alert(
            "Pedido demonstrativo confirmado!\n\n" +
            "Cliente: " + customerName + "\n" +
            "Total: " + noirFormatPrice(order.total) +
            "\n\nA integração com o sistema de pedidos será feita na próxima etapa."
        );

        noirCart = [];
        noirRenderCart();

        event.target.reset();
        noirOrderType.dispatchEvent(new Event("change"));

        document.getElementById("noirCheckoutSection")
            .classList.remove("active");

        document.getElementById("cardapio")
            .scrollIntoView({ behavior: "smooth" });
    });

// INICIALIZAR SISTEMA

noirRenderProducts();
noirRenderCart();
