// Seleciona os elementos do formulário
const form = document.querySelector("form")
const amount = document.querySelector("#amount")
const expense = document.querySelector("#expense")
const category = document.querySelector("#category")

// Seleciona os elementos da lista
const expenseList = document.querySelector("ul")
const expensesQuantity = document.querySelector("aside header p span")
const expensesTotal = document.querySelector("aside header h2")


// com o oninput podemos verificar qualquer interação com nosso input, desde um caracter a um delet
amount.oninput = () => {
    /* com essa sintaxe conseguimos obter o valor do input e tornamos apenas numeros como valor
    recebido com o regex */
    let value = amount.value.replace(/\D/g, "")
    /* tranforma o valor em centavos (exemplo: 150/100 = 1.50 fazendo assim a digitação ser 
    feita em centavos) */
    value = Number(value) / 100
    /* para que o input pare de receber letras, atribuimos o valor do amount como a variavel value
    para que o valor recebido seja o mesmo que o exibido, e com a nossa função de formato de texto
    (formatCurrenceBRL) poder ser exibido nos padrões BR */ 
    amount.value = formatCurrenceBRL(value)


}

function formatCurrenceBRL (value){
    // formatamos o valor no padrão BRL (Real Brasileiro)
    value = value.toLocaleString("pt-br", {
        style: "currency",
        currency:"BRL"
    })

    // retorna o valor formatado
    return value
}

/* para obter os valores do meu formulario atribuo a função onsubmit */ 
form.onsubmit = (e) => {
    //com o preventDefault faço com que pare de recarregar a pagina
    e.preventDefault()

    // crio um objeto para obter as informações detalhadas
    const newExpense = {
        // forma de gerar um id temporario por não ter banco de dados
        id: new Date().getTime(),
        // pego o valor do meu input de despesa
        expense: expense.value,
        // pego o valor da categoria selecionada dentre as opções
        category_id: category.value,
        /* pego e exibo o nome da categoria selecionada dentre as opções com essa logica ele me 
        retorna apenas o que foi selecionado pelo usuario */
        category_name: category.options[category.selectedIndex].text,
        // pego o valor para o objeto estar completo com todas as informações
        amount: amount.value,
        // pego o horario em que foi criado
        created_at: new Date(), 
    }
    // função que ira adicionar o item na lista, sendo ele o newExpense o parametrô para a criação
    expenseAdd(newExpense)
}

// Adiciona um novo item na lista
function expenseAdd(newExpense){
    try{
        // cria o elemento para adicionar o item (li) na lista (ul)
        const expenseItem = document.createElement("li")
        expenseItem.classList.add("expense")

        // cria o icone da categoria
        const expenseIcon = document.createElement("img")
        /* com o setAttribute eu consigo atribuir dinamicamente o valor dos icones, o primeiro 
        parametro sendo a propriedade src e a segunda sendo o direcionamento de onde estão os 
        icones. Com a interpolação consigo dinamicamente adicionar a categoria que o usuario 
        selecionou*/
        expenseIcon.setAttribute("src", `img/${newExpense.category_id}.svg`) 
        // adiciona dinamicamente a descrição do icone de despesa
        expenseIcon.setAttribute("alt", newExpense.category_name)

        /* cria a informação da despesa */
        const expenseInfo = document.createElement("div")
        expenseInfo.classList.add("expense-info")

        // cria o nome da dispesa
        const expenseName = document.createElement("strong")
        expenseName.textContent = newExpense.expense

        // cria a categoria da despesa
        const expenseCategory = document.createElement("span")
        expenseCategory.textContent = newExpense.category_name


        /* adiciona as informações (expenseName) e (expenseCategory) a div (expenseInfo) */
        expenseInfo.append(expenseName, expenseCategory)

        // valor da despesa
        const expenseAmount = document.createElement("span")
        expenseAmount.classList.add("expense-amount")
        // com o innerHTML consigo fazer exatamente como seria no index.html
        expenseAmount.innerHTML = `<span><small>R$</small>${newExpense.amount
            .toUpperCase()
            .replace("R$","")}</span>`

        // cria o icone de remover
        const removeIcon = document.createElement("img")
        removeIcon.classList.add("remove-icon")
        removeIcon.setAttribute("src", `img/remove.svg`)
        removeIcon.setAttribute("alt", "remover")
        
        
        // aqui eu adiciono e organizo todas as informações dentro do item em sequencia do css dele
        expenseItem.append(expenseIcon, expenseInfo,expenseAmount, removeIcon)       

        //aqui eu estou adicionando o item na lista (ul)
        expenseList.append(expenseItem)
        
        // limpa o form para adicionar um novo item
        formClear()

        // atualiza os totais
        updateTotals()

    }catch(error){
        alert("Não foi possivel atualizar a lista de despesas")
        console.log(error)
    }
}

// Atualiza os totais
/* para ser atualizado o valor seguindo a logica iremos fazer a função ser executada assim que
criado um novo item, sendo assim peço que seja feita a execução na nossa função (updateTotals())
ao final da criação dos itens (expenseAdd)*/
function updateTotals(){
    try{
        // Recupera quantos itens (li) que tem na lista
        /* criando essa variavel de itens para que com o .children eu consiga resgatar todos os
        elementos filhos (li) da minha lista (ul) */
        const items = expenseList.children
        // atualiza a quantidade dos itens da lista
        expensesQuantity.textContent = `${items.length} ${items.length > 1 ? "despesas" : "despesa"}` 
        /* com a concatenação assim como no react consigo fazer uma condição com (? (if) : (else))
        para dinamicamente mudar o texto para plural ou não*/ 

        // Variavel para incrementar o total
        let total = 0

        // percorre cada item (li) da lista (ul)
        for(let item = 0; item < items.length; item++){
            /* items + [item] é usado para eu saber em qual item eu estou no momento - e uso o 
            querySelector para acessar a class do item específico*/
            const itemAmount = items[item].querySelector(".expense-amount")
            
            // remove caracteres não numericos com o regex e substitui a vígula pelo ponto
            let value = itemAmount.textContent.replace(/[^\d,]/g, "").replace(",", ".")

            /* converte o valor para float / o parseFloat recebe como string e transforma em numero 
            decimal (10.2) */
            value = parseFloat(value)

            // Verifica se é um numero valido
            const isANumber = isNaN(value)
            if(isNaN(value)){
                return alert("Não foi possivel calcular o total. O valor não parece ser um número.")
            }

            // Incrementa o valor total
            /* o += é apenas ficar um codigo curto, seria igaul a (total = total + Number(value)) 
            transformamos o value em Number para ter mais uma forma de verificação*/
            total += Number(value)
        }

        /* Cria a span para adicionar o R$ formatado*/

        const symbolBRL = document.createElement("small")
        symbolBRL.textContent = "R$" 

        // Formata o valor e remove o R$ que será exibido pela small com um estilo customizado
        total = formatCurrenceBRL(total). toUpperCase().replace("R$", "")

        // Limpa o conteudo do elemento - pois estamos criando um novo (com a small) e com o (value)
        expensesTotal.innerHTML = ""

        // fazendo-os herdar as criações de simbolos e o valor formatado
        expensesTotal.append(symbolBRL, total)

    }catch(error){
        console.log(error)
        alert("Não foi possivel atualizar os totais")
    }
}

// Evento que captura clique nos itens da lista

expenseList.addEventListener("click", function(event){
    // verifica se o elemento clicado é o icone de remover
    if(event.target.classList.contains("remove-icon")){
        /* obtém a li pai do elemento clicado
        com o .closest ele me retorna o elemento pai mais proximo (li) */
        const item = event.target.closest(".expense")
        
        // remove o item da lista
        item.remove()
    }

    //executo a função updateTotals(), para atualiza os totais
    updateTotals()
})

// função para limpar assim que registrado o reembolso

function formClear(){
    // limpa os inputs
    expense.value = ""
    category.value = ""
    amount.value = ""

    // coloca o foco no nome da despesa para voltar a criar uma nova despesa
    expense.focus()
}