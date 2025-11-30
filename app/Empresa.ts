import { Endereco } from "./Endereco";
import { Funcionario } from "./Funcionario";
import { Telefone } from "./Telefone";

export class Empresa {
    public funcionarios: Funcionario[];
    public endereco: Endereco;
    public razaoSocial: string;
    public nomeFantasia: string;
    public cnpj: string;
    public telefones: Telefone[];

    constructor(funcionarios: Funcionario[], endereco: Endereco, razaoSocial: string, nomeFantasia: string, cnpj: string, telefones: Telefone[]) {
        this.funcionarios = funcionarios;
        this.endereco = endereco;
        this.razaoSocial = razaoSocial;
        this.nomeFantasia = nomeFantasia;
        this.cnpj = cnpj;
        this.telefones = telefones;
    }
}