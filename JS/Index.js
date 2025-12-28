let randomcount = document.querySelectorAll(".random");
let finalcount = [5500, 2000, 1500, 1100];

randomcount.forEach((li, index) => { 
    let target = finalcount[index];
    let current = 0;

    let interval = setInterval(() => { 
        current += Math.floor(Math.random() * 35); 

        li.textContent = current; 
        if (current >= target) {
            li.textContent = target + "+";
            clearInterval(interval); 
        }
    }, 1);
});



document.addEventListener("DOMContentLoaded", () => {
    let buttons = document.getElementsByClassName("buttons");


  let content = ["Saving Account is designed to help you grow your money securely while giving you easy access whenever you need it. With attractive interest rates,digital banking convenience, and reliable service, we make saving simple, safe, and rewarding"  ,
                "A deposit is money placed into an account for safekeeping or future.  It can be made in cash, by check, online transfer, or other payment methods.Deposits may be for savings, fees, security, business, or investments.Some deposits are refundable, while others are adjusted against payment .Deposits help manage finances and ensure timely transactions.",
                "Investment and wealth involve putting money into assets to grow over time.These assets may include stocks, bonds, real estate, or savings plans.The goal is to earn returns while managing risk wisely.Long-term planning helps build financial security and stability.Smart investing supports future needs and financial independence.",
                "We provide reliable credit and loan services for personal and business needs.Our offerings include personal loans, business loans, and flexible credit options.We ensure quick approvals with simple documentation.Competitive interest rates and flexible repayment plans are available.Customer support is dedicated to guiding you at every step.",
                "We offer secure and fast payment and transaction services.Our solutions support online, mobile, and in-store payments.  We enable seamless money transfers and bill payments.Advanced security ensures safe and reliable transactions.Our services help businesses and individuals manage payments efficiently."
                ];

               

  let containt = document.getElementsByClassName("contents")[0];
  containt.innerHTML= content[0];
  Array.from(buttons).forEach((button, index)=>{
            button.addEventListener('click', function (){
             
              containt.innerHTML = content[index];
            });
  });

});


let ans =  document.getElementsByClassName("ans");
let ques = document.getElementsByClassName("ques");



Array.from(ans).forEach((a)=>{
       a.style.display = "none";
    })
Array.from(ques).forEach((p, Index)=>{
  p.addEventListener("click", function (){
    if(ans[Index].style.display === "block"){
      ans[Index].style.display = "none";
    }
    else{
      ans[Index].style.display = "block";
    }
  })
})


document.addEventListener("DOMContentLoaded", () => {

let about = document.querySelector(".abttus");
let key = document.querySelector(".key");
let struct = document.querySelector(".struct");

let content1 = document.querySelector(".contentflex");
let content2 = document.querySelector(".contentflextwo");
let content3 = document.querySelector(".contentflexthree");




function hideAll() {
  content1.style.display = "none";
  content2.style.display = "none";
  content3.style.display = "none";
}


hideAll();
content1.style.display = "block";
  content1.innerHTML =
    "Jeevan Bank has been serving customers with trust, transparency, and reliable financial solutions since 1957.Founded in 1998, Jeevan Bank was established with a clear purpose—to empower individuals,families, and businesses through accessible and trustworthy banking. We offer inclusive financial services, from savings and current accounts to home, education, personal, and business loans, tailored to meet diverse needs across both urban and rural landscapes.";


about.addEventListener("click", () => {
  hideAll();
  content1.style.display = "block";
  content1.innerHTML =
    "Jeevan Bank has been serving customers with trust, transparency, and reliable financial solutions since 1957.Founded in 1998, Jeevan Bank was established with a clear purpose—to empower individuals,families, and businesses through accessible and trustworthy banking. We offer inclusive financial services, from savings and current accounts to home, education, personal, and business loans, tailored to meet diverse needs across both urban and rural landscapes.";
});


key.addEventListener("click", () => {
  hideAll();
  content2.style.display = "block";
  content2.innerHTML =
    "Jeevan Bank is guided by an experienced leadership team including the Chairman, Managing Director, and senior management. Their combined expertise in banking, finance, and administration ensures strong governance, efficient operations, and customer-focused services, supporting the bank’s sustainable growth and community development.";
});


struct.addEventListener("click", () => {
  hideAll();
  content3.style.display = "block";
  content3.innerHTML =
    "Jeevan Bank follows a well-defined organizational structure led by the Board of Directors, supported by the Chairman and Managing Director. The management team oversees key departments such as operations, finance, credit, and customer service, ensuring smooth functioning, accountability, and effective decision-making across the bank.";
});



})




               


