function add(){
    let nome = document.getElementById("nome").value.trim();
    let email = document.getElementById("email").value.trim();
    let senha = document.getElementById("senha").value.trim();
    let conSenha = document.getElementById("confirmSenha").value.trim();
    let botao = document.getElementById("botao");

    if (nome == "" || email == "" || senha == "" || conSenha == ""){
        if(!document.getElementById("erro")){
            document.getElementById("erro1")?.remove();
            document.getElementById("erro2")?.remove();
            botao.insertAdjacentHTML("beforeend", `<p id="erro" style="color: red">Preencha todos os campos obrigatórios.</p>`);
        }   
    } else {
        if(senha.length < 8) {
            if(!document.getElementById("erro1")){
                document.getElementById("erro")?.remove();
                document.getElementById("erro2")?.remove();
                botao.insertAdjacentHTML("beforeend", `<p id="erro1" style="color: red"> Sua senha tem menos de 8 dígitos.</p>`);
            }
        } else {
            if(conSenha !== senha) {
                if(!document.getElementById("erro2")){
                    document.getElementById("erro")?.remove();
                    document.getElementById("erro1")?.remove();
                    botao.insertAdjacentHTML("beforeend", `<p id="erro2" style="color: red">As senhas não conferem.</p>`);
                }
            } else {
                document.getElementById("erro")?.remove();
                document.getElementById("erro1")?.remove();
                document.getElementById("erro2")?.remove();

                const user ={
                    nome: nome,
                    email: email,
                    senha: senha,
                    conSenha: conSenha
                }

                let listaUsuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
                listaUsuarios.push(user);

                localStorage.setItem("usuarios", JSON.stringify(listaUsuarios));

                alert("Dados enviados com sucesso!");
                limpar();
            }
        }


    }
}

function limpar(){
    document.getElementById("nome").value = "";
    document.getElementById("email").value = "";
    document. getElementById("senha").value = "";
    document.getElementById("confirmSenha").value = "";
}