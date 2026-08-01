
function getMessage(){

    return new Promise(resolve => {

        setTimeout(() => {
            resolve("Hello Async/Await");
        },2000);

    });

}

async function showMessage(){

    const message = await getMessage();
    console.log(message);

}

showMessage();