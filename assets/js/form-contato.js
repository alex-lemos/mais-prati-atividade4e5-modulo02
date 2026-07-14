import { buscarCep } from "./viacep.js";

let form = document.querySelector('#form-contato') 
let campoCep = document.querySelector('#cep') 

campoCep.addEventListener('blur', async () => {
    if(!campoCep.value) return

    try {
        let endereco = await buscarCep(campoCep.value)
        document.querySelector('#cidade').value = endereco.localidade
        document.querySelector('#estado').value = endereco.uf
        document.querySelector('#aviso-cep').textContent = ""
    } catch (error) {
        console.error(error.message)
        document.querySelector('#aviso-cep').textContent = error.message
        document.querySelector('#cidade').value = ""
        document.querySelector('#estado').value = ""
    }
})

form.addEventListener('submit', (event) => {
    event.preventDefault();

    document.querySelector('#mensagem-sucesso').textContent = "Obrigado! Sua mensagem foi enviada com sucesso."

    form.reset();
})