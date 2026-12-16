class items{
    constructor(name,rare,price,amount,image,incart){
        this.name = name;
        this.rare = rare;
        this.price = price;
        this.amount = amount;
        this.image = image;
        this.incart = 0;
    }
}

class paks{
    constructor(name_paks,price_paks,amount_paks,image_paks){
        this.name_paks = name_paks;
        this.price_paks = price_paks;
        this.amount_paks = amount_paks;
        this.image_paks = image_paks;
    }
}

// const Chirisard = new items('Chirisard','Rare',2300,3,"https://images.pokemontcg.io/swsh3/20_hires.png");
// const Mewtwo = new items('Pikachu','incamon',150,2,"https://images.pokemontcg.io/swsh4/44_hires.png");
// const Pikachu = new items('Pikachu','super rare',4000,1,"https://images.pokemontcg.io/xy12/35_hires.png");



const cataloge = [
    new items('Chirisard','Rare',2300,3,"https://images.pokemontcg.io/swsh3/20_hires.png"),
    new items('Pikachu','incamon',150,2,"https://images.pokemontcg.io/swsh4/44_hires.png"),
    new items('Pikachu','super rare',4000,1,"https://images.pokemontcg.io/xy12/35_hires.png"),
    new items('Chirisard','Rare',2300,3,"https://images.pokemontcg.io/swsh3/20_hires.png"),
    new items('Pikachu','incamon',150,2,"https://images.pokemontcg.io/swsh4/44_hires.png"),
    new items('Pikachu','super rare',4000,1,"https://images.pokemontcg.io/xy12/35_hires.png"),
    new items('Chirisard','Rare',2300,3,"https://images.pokemontcg.io/swsh3/20_hires.png"),
    new items('Pikachu','incamon',150,2,"https://images.pokemontcg.io/swsh4/44_hires.png"),
    new items('Pikachu','super rare',4000,1,"https://images.pokemontcg.io/xy12/35_hires.png"),
    new items('Chirisard','Rare',2300,3,"https://images.pokemontcg.io/swsh3/20_hires.png"),
    new items('Pikachu','incamon',150,2,"https://images.pokemontcg.io/swsh4/44_hires.png"),
    new items('Pikachu','super rare',4000,1,"https://images.pokemontcg.io/xy12/35_hires.png"),
];




const itemList = document.getElementById(`item-list`);
cataloge.forEach(item=>{
const Item =`
<div class="item-card">
            <img src=${item.image} alt="...">
            <h3>${item.name}</h3>
            <p><strong>rarity:</strong> ${item.rare}</p>
            <p><strong>price:</strong> ${item.price} $</p>
            <p><strong>available:</strong> <span id="amount-${item.name}">${item.amount}</span> шт.</p>
            <button class="buy-btn" data-rare="${item.rare}" data-name="${item.name}">Додати в кошик</button>
    </div>
    `;
    itemList.innerHTML += Item;

});

