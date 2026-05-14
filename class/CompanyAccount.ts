class DioAccount {
    private name: string
    private accountNumber: number
    private balance: number = 0

    constructor(name: string, accountNumber: number) {
        this.name = name
        this.accountNumber = accountNumber
    }

    protected setBalance(balance: number) {
        this.balance = balance
    }

    protected getBalance(): number {
        return this.balance
    }

    protected validadeStatus(): boolean {
        return true
    }
}

export default class CompanyAccount extends DioAccount {
    constructor(name: string, accountNumber: number, balance: number) {
        super(name, accountNumber)
        this.setBalance(balance)
    }

    getLoan = (amount: number): number | void => {
            if (this.validadeStatus()){
                this.setBalance(amount + this.getBalance())    
                return this.getBalance()
            }
            else{
                console.log('Conta inválida')
            }       
        console.log("Voce pegou um empréstimo de ' + amount + ' reais")
    }

    deposit=(amount: number): number => {
        return this.getBalance() + amount+10
        console.log("Você depositou ' + amount + ' reais ")     
    }
}