const recipes = [
    { title: "Pasta", time: 20, difficulty: "easy", description: "Tasty pasta" },
    { title: "Pizza", time: 40, difficulty: "medium", description: "Cheesy pizza" }
];

const container = document.querySelector("#recipe-container");

container.innerHTML = recipes.map(r => `
    <div class="recipe-card">
        <h3>${r.title}</h3>
        <p>${r.time} min</p>
        <p>${r.description}</p>
    </div>
`).join("");
