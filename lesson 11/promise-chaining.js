function multiply(number){

    return new Promise(resolve => {
        setTimeout(() => {
            resolve(number * 2);
        },1000);
    });

}

multiply(5)
.then(result => {
    console.log(result);
    return multiply(result);
})
.then(result => {
    console.log(result);
    return multiply(result);
})
.then(result => {
    console.log(result);
});