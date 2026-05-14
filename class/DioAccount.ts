export default abstract class DioAccount {
    //Cria os atributos da Classe mãe DioAccount Todos privados
    private readonly name: string
    private readonly accountNumber: number
    private balance: number
    private status: boolean = true


    // Construtor
    constructor(name: string, accountNumber: number, balance: number){
        this.name = name
        this.accountNumber = accountNumber
        this.balance=0
        
    }
    //Métodos set
    setBalance = (balance: number): number => {
        this.balance = balance
        return this.balance
    }
    // get
   getAccountNumber = (): number => {
        return this.accountNumber
    }

    getName = (): string => {
        return this.name
    }
    //deposita dinheiro
    deposit=(amount: number): number | void =>{ 
        if (this.validadeStatus()){
            this.balance += amount
            return this.balance
            console.log("Voce depositou+' + amount + ' reais")
        }
        else{
            console.log('Conta inválida')
                }
                      
    }
    //sacar se for >=0
    withdraw=(amount: number):number | void =>{
        if (this.validadeStatus()){
            if (this.balance >= amount){
                this.balance -= amount
                return this.balance
            }
            else{
                console.log('Saldo insuficiente')
            }
        }
        else{
            console.log('Conta inválida')
        }            
        console.log('Voce sacou')
    }
    //pega o saldo
     getBalance =(balance: number): number | void=> {
            if (this.validadeStatus()){
                return this.balance
                console.log(`o seu saldo é de ${this.balance} reais`)
            }
            else{
                console.log('Conta inválida')
            }                                                   
        console.log(this.balance)
    } 
    //valida o status da conta
    validadeStatus = (): boolean => {
        if(this.status){
           return this.status
        }
        throw new Error('Method not implemented.')
    }
    
}



