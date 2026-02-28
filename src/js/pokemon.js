// clase que representa a un Pokémon
export class Pokemon {
    constructor(data) {
        this.id = data.id;
        this.name = data.name;
        this.height = data.height;
        this.weight = data.weight;
        this.types = data.types.map(t => t.type.name);
        this.sprite = data.sprites.front_default;
    }

    // método para generar HTML de la información básica
    toCard() {
        return `
            <img src="${this.sprite}" alt="${this.name}" />
            <h2>${this.name} (#${this.id})</h2>
            <ul>
                <li><strong>Tipo:</strong> ${this.types.join(', ')}</li>
                <li><strong>Altura:</strong> ${this.height}</li>
                <li><strong>Peso:</strong> ${this.weight}</li>
            </ul>
        `;
    }
}
//prueba para subir a github