// reduce 
// const numbers = [1,2,3,4,5, 10];

// // aim : sum of all the numbers in array 

// const sum = numbers.reduce((accumulator, currentValue)=>{
//     return accumulator + currentValue;
// });

// console.log(sum);
// accumulator , currentValue,  return 
// 1               2              3 
// 3               3              6
// 6               4              10
// 10              5              15
// 15              10             25


// const userCart = [
//     {productId: 1, productName: "mobile", price: 12000},
//     {productId: 2, productName: "laptop", price: 22000},
//     {productId: 3, productName: "tv", price: 15000},
// ]

// const totalAmount = userCart.reduce((totalPrice, currentProduct)=>{
//     return totalPrice + currentProduct.price;
// }, 0)

// console.log(totalAmount);

// total price      currentValue     return 
// 0                {}                  12000
// 12000            22000                34000
// 34000            15000                49000

const array=[
    {productId:1,productName:"mobile",productPrice:10000},
    {productId:2,productName:"laptop",productPrice:20000},
    {productId:3,productName:"tv",productPrice:30000},
];
// const value=array.reduce((totalPrice,currentProduct)=>{
//     return totalPrice + currentProduct.productName;
// },0);
array.forEach((brand)=>{
    // return  brand.productId +" "+ brand.productName + " and " + brand.productPrice ;
    console.log( brand.productName);
})
// console.log(value);
