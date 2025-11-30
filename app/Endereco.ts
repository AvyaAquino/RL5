export class Endereco {
    public numero: number;
    public rua: string;
    public bairro: string;
    public cidade: string;

    constructor(numero: number, rua: string, bairro: string, cidade: string) {
        this.numero = numero;
        this.rua = rua;
        this.bairro = bairro;
        this.cidade = cidade;
    }

    public get descricao(): string {
        return `Rua: ${this.rua}, Nº ${this.numero} - Bairro: ${this.bairro} - Cidade: ${this.cidade}`;
    }
}