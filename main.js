function validarLogin(event) {
    event.preventDefault()

    const usuariovalido = "admin"
    const senhavalido = "12345"

    const usuarioInput = document.getElementById("usuario")
    const senhaInput = document.getElementById("password")
    const mensagemerro = document.getElementById("mensagem-erro")
    mensagemerro.textContent = ""


    const usuario = usuarioInput.value
    const senha = senhaInput.value

    console.log(usuario)


    if (usuario == usuariovalido && senha == senhavalido) {
        window.alert("Login realizado com sucesso! Redirecionando...")
        window.location.href = "Agendamento.html"

    }

    else {
        mensagemerro.textContent = "Credenciais Inválidas"
        usuarioInput.focus()
        usuarioInput.value = ""
        senhaInput.value = ""
        return mensagemerro;
    }
}

function salvarcadastro(event) {

    //Evitar o envio padrão do formulário
    event.preventDefault()

    //coletar os dados do formulário
    const nome = document.getElementById("nome").value
    const email = document.getElementById("email").value
    const telefone = document.getElementById("telefone").value
    const idade = document.getElementById("idade").value
    const data = document.getElementById("data").value
    const horario = document.getElementById("horario").value
    const medico = document.getElementById("medico").value
    const sintomas = document.getElementById("sintomas").value
    const especialidade = document.getElementById("especialidade").value
    const serviçosselect = document.querySelectorAll("input[name='servicos']:checked")
    const convenio = document.querySelectorAll("input[name='convenio']:checked")
    const servicos = Array.from(serviçosselect).map(x => x.value)


    //criar o meu objeto
    const usuario = {
        nome,
        email,
        telefone,
        idade,
        data,
        horario,
        especialidade,
        convenio,
        servicos,
        medico,
        sintomas

    }
    //Armazenar em LocalStorage od dados do cadastro 

    localStorage.setItem("usuarioCadastro", JSON.stringify(usuario))
    alert("Cadastro Efetuado com Sucesso!")
    console.log(usuario);

}
