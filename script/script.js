function add(){
    let nome = document.getElementById("nome").value.trim();
    let email = document.getElementById("email").value.trim();
    let senha = document.getElementById("senha").value.trim();
    let conSenha = document.getElementById("confirmSenha").value.trim();
    let botao = document.getElementById("botao");
    let erroSenha = document.getElementById("senha");

    if (nome == "" || email == "" || senha == "" || conSenha == ""){
        if(!document.getElementById("erro")){
            botao.insertAdjacentHTML("beforeend", `<p id="erro" style="color: red">Preencha todos os campos obrigatórios.</p>`)
        }   
    } else {
        if(senha.length < 8)
            if(!document.getElementById("erro1")){
                erroSenha.innerHTML = ("beforeend", `<p id="erro1" style="color: red">Sua senha tem menos de 8 dígitos.`)
            } else {

                document.getElementById("erro")?.remove();

                const user ={
                    nome: nome,
                    email: email,
                    senha: senha,
                    conSenha: conSenha
                }

                let listaUsuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
                listaUsuarios.push(user);

                localStorage.setItem("usuarios", JSON.stringify(listaUsuarios));
            }


    }
}