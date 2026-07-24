let customerName = "Ali";
let productCategory = "Clothing";
let productPrice = 500;
let quantity = 2;
let couponCode = "abc12";
let paymentMethod = "Cash";
let subtotal = productPrice * quantity; 
let Discount = 0;
if (productCategory == "Electronics") {
    Discount = Discount + (subtotal * 0.10);
} else if (productCategory == "Clothing") {
   Discount = Discount + (subtotal * 0.15);
}
if (couponCode == "abc12") {
    Discount = Discount + (subtotal *0.05);
}
if (paymentMethod == "Cash") {
    Discount = Discount + (subtotal *0.02 );
}
let priceAfterDiscount = subtotal -Discount;

if (priceAfterDiscount < 0) {
    priceAfterDiscount = 0;
}
let vat = priceAfterDiscount * 0.10;
let finalBill = priceAfterDiscount + vat;
console.log("Invoice");
console.log("Customer Name: "+ customerName);
console.log("Product Category: "+ productCategory);
console.log("Product Price: "+ productPrice);
console.log("Quantity: "+ quantity);
console.log("Subtotal: "+ subtotal);
console.log("Payment Method: "+ paymentMethod);
console.log("Price After Discount: "+ priceAfterDiscount);
console.log("VAT: "+ vat);
console.log("Final Bill: "+ finalBill);