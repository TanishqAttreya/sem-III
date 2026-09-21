const promise1 = new Promise((resolve, reject) => {
success=true
if(success)
{
    resolve({
        id:290309,
        username: "John Doe"
    })
}
else{
    reject(new Error("Data not fetched"))
}
})

promise1
.then((response)=>{
    console.log("Data fetched successfully");
    console.log(response);
})
.catch((error)=>{
    console.log("Error occurred");
    console.log(error);
});

const promise2 = new Promise((resolve, reject) => {
    let success = true;
    if(success){
        resolve({
            id: 68997,
            username: "New Delhi",
        });
    } else{
        reject(new Error("Order not fetched"));
    }
});
Promise.all([promise1, promise2])
.then((response)=>{
    console.log(response);
})
.catch((error)=>{
    console.log(error);
})