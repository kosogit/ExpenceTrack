document.addEventListener('DOMContentLoaded',()=>{
    const expence = document.getElementById("expence-name");
    const amount = document.getElementById("expence-Amount");
    const expenceform = document.getElementById("form");
    const ullist = document.getElementById("list-exp");
    const totaldisplay = document.getElementById("total");

    let list = JSON.parse(localStorage.getItem("explist")) || [];
    updateTotal();
    rendersite();

    expenceform.addEventListener('submit',(e)=>{
        e.preventDefault();
        let exp = expence.value.trim();
        let amt = parseFloat(amount.value.trim());
        if(exp!== "" && amt > 0 && !isNaN(amt)){
            const explist ={
                id:Date.now(),
                name:exp,
                amount:amt,
            };
            list.push(explist);
           
            saveexp();
            updateTotal();
            rendersite();
            expence.value="";
            amount.value="";
        }
    });
    function rendersite(){
        ullist.innerHTML = "";
        list.forEach((e) => {
            const li =document.createElement("li");
            li.innerHTML=`
            ${e.name}-$${e.amount}
            <button data-id ="${e.id}">Delete</button>`
            ullist.appendChild(li);

        });
    }

    function saveexp(){
        localStorage.setItem("explist",JSON.stringify(list));
    }
    function updateTotal(){
        
        totaldisplay.textContent = calculate().toFixed(2);
    }
    function calculate(){
        return list.reduce((sum,i)=> sum+i.amount,0);
    }
    ullist.addEventListener('click',(e)=>{
        if(e.target.tagName === 'BUTTON'){
            const expId = parseInt(e.target.getAttribute("data-id"));
            list = list.filter((e)=> e.id!== expId);
            saveexp();
            updateTotal();
            rendersite();
        }
    })
});    