let from_currancy="USD"
let api_url=`https://open.er-api.com/v6/latest/${from_currancy}`
 let cur_rates;
async function currancy(params) {
    try {
        let cur=await fetch(api_url);
        let cur_rates=await cur.json();
        cur_rates=cur_rates.rates;
       // console.log(cur_rates)
        let from_currancy=document.querySelector('#from_currancy');
        let to_currancy=document.querySelector('#to_currancy');
      //  console.log(from_currancy)
       // console.log(to_currancy)
        for (const key in cur_rates){
            let option=document.createElement('option')
            option.textContent=key;
            option.value=key
            from_currancy.append(option);
            option=document.createElement('option')
            option.textContent=key;
            option.value=key;
            to_currancy.append(option);
        }
    } catch (error) {
        console.log(error)
    }
}
currancy()

let butn=document.querySelector('#sub');
//console.log(butn)
butn.addEventListener('click',()=>{
    async function getValue(params) {
       try {
            let from_cur=document.querySelector('#from_currancy').value;
            let get_curr=await fetch(`https://open.er-api.com/v6/latest/${from_cur}`);
            let cur_rates=await get_curr.json();
             cur_rates=cur_rates.rates;
            let to_cur=document.querySelector('#to_currancy').value;
            console.log(cur_rates)
            console.log(to_cur)
            let to_Val=cur_rates[to_cur];
            console.log(to_Val)
            let input_val=document.querySelector('#currancy').value;
            console.log(input_val)
            console.log(to_Val*input_val)
            let ans=document.querySelector('h3');
            ans.innerHTML=to_Val*input_val
       } catch (error) {
        console.log(error)
       }
    }

    getValue()
})