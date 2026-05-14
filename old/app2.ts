interface Pessoa {
    nome: string,
    idade: number,
    profissao?: string
}

const pessoa: Pessoa = {
    nome: 'Claressa',
    idade: 42
}

const outraPessoa : Pessoa = {
    nome: 'Paulo',
    idade: 25,
    profissao: 'Engenheiro'

}

const arrayPessoa: Pessoa[] = [ 
    {
        nome: 'Claressa',
        idade: 42
    },
    {
        nome: 'Paulo',
        idade: 25,
        profissao: 'Engenheiro'
    }
]

const arrayPessoa2: Pessoa[] =[
    pessoa,
    outraPessoa 
]
   
const arrayPessoa3: Array<Pessoa> = [
    pessoa,
    outraPessoa 
]

const arrayNum: number[] = [1,2,3,4,5 ]

const arrayNum2: Array<number | string |boolean > = [1,2,3,4,5, 'a', false]

const arrayString: (string | number | boolean | Pessoa )[] = ['a','b','c', 2, true, pessoa ] 

const arrayString2: Array<string> = ['a','b','c']