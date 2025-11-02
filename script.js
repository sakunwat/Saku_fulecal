const button = document.getElementById("Calculator");
const result = document.getElementById("result");

button.addEventListener('click', () => {
   const distance = parseFloat(document.getElementById("distance").value)
   const consumption = parseFloat(document.getElementById("consumption").value);
   const price = parseFloat(document.getElementById("price").value);

   if(isNaN(distance) || isNaN(consumption) || isNaN(price)) {
       result.textContent = "please enter valid numbers!!"
       return;
   }
   const total = (distance * consumption / 100) * price;
   result.textContent = `total cost ${total.toFixed(2)}`;
});