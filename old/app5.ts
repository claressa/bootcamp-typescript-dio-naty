// const user = {
//     name: 'Nath',
//     age: 32,
//     showName(){
//         return console.log(this.name)
//     }

// }


// const otherUser = {
//     name: 'Claressa',
//     age: 42,
//     showName(){
//         return console.log(this.name)
//     }

// }

class User {
    name:string = 'Joao'
    age:number =28

    constructor(name:string, age:number){
        this.name = name
        this.age = age
    }

    showName = () => {
        console.log(this.name)
    }

}

const user = new User('Claressa', 42)
const otherUser = new User('Paulo', 25)


user.showName()
console.log(user)
console.log(otherUser)



