import { Empresa } from "./Empresa";

export class Descritor {
    public descrever(empresa: Empresa): void {
        console.log("=== RELATÓRIO DA EMPRESA ===");
        console.log(`Razão Social: ${empresa.razaoSocial}`);
        console.log(`Nome Fantasia: ${empresa.nomeFantasia}`);
        console.log(`CNPJ: ${empresa.cnpj}`);
        console.log(`Endereço: ${empresa.endereco.descricao}`);
        
        console.log(`\n--- Contatos da Empresa ---`);
        empresa.telefones.forEach(tel => {
            console.log(`Telefone: ${tel.descricao}`);
        });

        console.log(`\n--- Lista de Funcionários ---`);
        empresa.funcionarios.forEach(func => {
            console.log(`Nome: ${func.nome}`);
            console.log(`Matrícula: ${func.matricula}`);
            console.log(`CPF: ${func.cpf}`);
            console.log(`Endereço: ${func.endereco.descricao}`);
            console.log(`Telefone: ${func.telefone.descricao}`);
            console.log("-------------------------------");
        });
    }
}