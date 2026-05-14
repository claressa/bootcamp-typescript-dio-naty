import CompanyAccount from './class/CompanyAccount'
import PeopleAccount from './class/PeopleAccount'

const peopleaccount: PeopleAccount = new PeopleAccount(1, 'Claressa', 1)



const companyaccount: CompanyAccount = new CompanyAccount('DIO', 2, 200)
console.log(companyaccount)
console.log(peopleaccount)

peopleaccount.deposit(1000) 

console.log(peopleaccount)
console.log(companyaccount)
console.log(companyaccount.getLoan(1000))
console.log(companyaccount.deposit(1000))

