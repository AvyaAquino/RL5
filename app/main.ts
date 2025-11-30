import { Telefone } from "./Telefone";
import { Endereco } from "./Endereco";
import { Funcionario } from "./Funcionario";
import { Empresa } from "./Empresa";
import { Descritor } from "./Descritor";


const endSede = new Endereco(100, "Av. das Nações", "Centro", "São Paulo");
const endFunc1 = new Endereco(45, "Rua A", "Vila Mariana", "São Paulo");
const endFunc2 = new Endereco(102, "Rua B", "Pinheiros", "São Paulo");

const telSede1 = new Telefone("11", "3000-1000");
const telSede2 = new Telefone("11", "3000-2000");
const telFunc1 = new Telefone("11", "99999-1111");
const telFunc2 = new Telefone("11", "98888-2222");

const func1 = new Funcionario("Ana Silva", "M001", "123.456.789-00", endFunc1, telFunc1);
const func2 = new Funcionario("Carlos Souza", "M002", "987.654.321-11", endFunc2, telFunc2);

const listaFuncionarios = [func1, func2];
const listaTelefonesEmpresa = [telSede1, telSede2];

const minhaEmpresa = new Empresa(
    listaFuncionarios,
    endSede,
    "Tecnologia Global Ltda.",
    "TechGlobal",
    "00.111.222/0001-99",
    listaTelefonesEmpresa
);

const descritor = new Descritor();
descritor.descrever(minhaEmpresa);