const input=document.getElementById("input");
const paragraph=document.getElementById("para");
const meaningcontainer=document.getElementById("meaning-container")
const title=document.getElementById("title");
const meaning=document.getElementById("meaning");
const audioel=document.getElementById("voice");

// fetching the data from the api

 async function fetchurl(word){
    try {
        paragraph.style.display="block";
        paragraph.innerHTML=`Searching the meaning of ${word}`
        const url=`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`;
        const result= await fetch(url).then((res)=>res.json());
        if(result.title){
            meaningcontainer.style.display="block";
            paragraph.style.display="none";
            title.innerHTML=word;
            meaning.innerHTML="N/A";
            audioel.style.display="none";
        }
        else{
            paragraph.style.display="none";
            meaningcontainer.style.display="block";
            title.innerHTML=result[0].word;
            meaning.innerHTML=result[0].meanings[0].definitions[0].definition;
            audioel.style.display="inline-flex";
            audioel.src=result[0].phonetics[0].audio;
        }
       
        
    } 

    // if any error by fetching the data
    
    catch (error) {
        paragraph.innerHTML=`an error happened, try again later`;
    }
}

// getting the input value

input.addEventListener("keyup",(e)=>{
if(e.target.value && e.key==="Enter"){
    fetchurl(e.target.value);
}
})