// const num: number = 15

// console.log(num)

const typeUser = {
    admin: 'Olá admin!',
    student: 'Você é um estudante',
    viewr: 'Você é um visitante'

}

function validadeUser(user: string){
    console.log(typeUser[user as keyof typeof typeUser])
}

const usuario ='admin'

validadeUser(usuario)