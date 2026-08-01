
function fetchData(){

    return new Promise((resolve,reject)=>{

        const success = false;

        setTimeout(()=>{

            if(success){
                resolve("Data loaded");
            }else{
                reject("Server error");
            }

        },1000);

    });

}

async function loadData(){

    try{

        const data = await fetchData();
        console.log(data);

    }catch(error){

        console.error(error);

    }

}

loadData();