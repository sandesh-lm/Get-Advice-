const url="https://api.adviceslip.com/advice";
const quote=document.getElementById("quote");
const button=document.querySelector("#btn");
const copyBtn=document.getElementById("copy");


const getAdvice=async ()=>{
    try{
        quote.innerText="Loading new advice....";
        let response = await fetch(url+"?timestamp="+new Date().getTime());
        if(!response.ok)
        throw new Error("Failed to fetch advice!");
        let data=await response.json();
        quote.innerText=`"${data.slip.advice}"`;
    }
    catch (error){
        quote.innerText="OOPS! Couldn't get advice.Please try again.";
        quote.style="color:red;font-size:40px";
        console.error(error);
    }
 
}
copyBtn.addEventListener("click",async()=>{
    try{
        await navigator.clipboard.writeText(quote.innerText);
        copyBtn.innerText="Copied!";

        setTimeout(()=>{
            copyBtn.innerText="Copy Quote"
        },1500);
    } catch (err){
        alert("Failed to copy");
    }

})

button.addEventListener("click",getAdvice)
window.addEventListener("load",getAdvice);
document.addEventListener("keydown",(e)=>{
    if(e.key==="" || e.key==="Enter"){
        getAdvice();
    }
})



