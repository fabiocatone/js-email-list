const endpoint = "https://flynn.boolean.careers/exercises/api/random/mail"
const buttEl = document.getElementById("btn")
console.log(buttEl);
const ulEl = document.getElementById("lista")


buttEl.addEventListener("click", () => {
    for (i = 0; i < 11; i++) {
        fetch(endpoint)
            .then(response => response.json())
            .then(data => {
                const mail = data.response
               const lista = document.createElement("li")
               lista.innerHTML = mail
               ulEl.appendChild(lista)


                
            })
    }
})


