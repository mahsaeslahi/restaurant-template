// Popup

const popup = document.querySelector("#popup");

setTimeout(() => {
    popup.classList.add("popup");
}, 3000);

function closePopup() {
    popup.classList.remove("popup")
    
}

popup.addEventListener("click" , closePopup);

// Burger Menu
const burger = document.querySelector("#burger");

function Menu() {
    const navItems = document.querySelectorAll(".nav-item");

    for(const navItem of navItems) {
        if (navItem.classList.contains("nav-item-show")) {
            navItem.classList.remove("nav-item-show");
        } 
        else {
            navItem.classList.add("nav-item-show");
        }
    }
}

burger.addEventListener("click", Menu);

// comments

const commentList = [
    {
        name: "پیمان",
        content: 
      " ضای فود لند فوق‌العاده دلنشین و آرومه. ما برای یک دورهمی دوستانه اومدیم و نوشیدنی‌های مخصوصشون واقعاً عالی و خنک بود. برخورد پرسنل هم بسیار محترمانه و حرفه‌ای بود. قطعاً برای دورهمی‌های بعدی هم اینجا رو انتخاب می‌کنیم.",
       image: "peyman.png" ,
    },

{
    name:  "رویا",
    content: " ما آخر هفته با خانواده برای شام اومدیم. پیتزا مخصوصشون یکی از بهترین پیتزاهایی بود که تا حالا خورده بودم؛ خمیرش تازه و پنیرش عالی بود. برخورد پرسنل با بچه‌ها هم خیلی خوب بود و محیط بسیار تمیز و خانوادگی داشت.",
image: "roya.png" ,
},
{
    name: "ملیکا",
    content:
    " من خیلی در موردهمبرگرسخت‌پسند هستم،اماهمبرگر دست‌ساز فود لند واقعاً منو شگفت‌زده کرد! گوشتش کاملاً خالص، آبدار و سس مخصوصش بی‌نظیر بود. فضای رستوران هم شیک و بسیار تمیزه. واقعاً ارزشش رو داشت.",
    image: "melika.png",
},

{
    name: "امید",
    content:" سوخاری‌های فود لند بهترین سوخاری‌ایه که تا حالا خوردم! ترد، خوش‌عطر و اصلاً روغنی نبود. سفارش ما با اینکه رستوران شلوغ بود، خیلی سریع و داغ سرو شد. به همه دوستانی که عاشق فست‌فود هستن اینجا رو پیشنهاد می‌کنم.",
    image: "omid.png",
},

{
  name: "محسن",
    content:" منوی متنوع و قیمت‌های بسیار منصفانه‌ای داره. من این بار یک وعده کاری داشتم و سرعت سرویس‌دهی برام خیلی مهم بود که خوشبختانه عالی بود. غذاها تازه و باکیفیت بودن و محیط هم آرامش خوبی برای صحبت داشت.",
    image: "mohsen.png",
},

{
name: "حمید",
content: " من معمولاً از فود لند سفارش بیرون‌بر می‌دم و همیشه از کیفیت و گرمای غذا راضی هستم. بسته‌بندی‌ها خیلی تمیز و اصولیه و طعم غذا دقیقاً مثل سرو در رستورانه. ممنون که همیشه کیفیت ثابتتون رو حفظ می‌کنید.",
image: "hamid.png",
},

];

const result = commentList.map(function(comment){
    return ` <figure class="comment-item">
                    <img 
                    src="./images/${comment.image}" 
                    class="comment-item-image" 
                    alt=${comment.name}
                    <figcaption class="comment-item-text">
                        <h3>${comment.name}</h3>
                        <p>
                        ${comment.content}
                        </p>
                        </figcaption>
                        </figure> `;
})
.join("");

const commentItemsDiv = document.querySelector("#comment-items")
commentItemsDiv.innerHTML = result;
const comments = document.querySelectorAll(".comment-item");



const observer = new IntersectionObserver(function (items) {
    for (const item of items) {
        if (item.isIntersecting) {
            item.target.classList.add("comment-item-animation");
        } else {
            item.target.classList.remove("comment-item-animation");
        }
    }
},
 {
    threshold: 0.1,
}
);

for (const comment of comments) {
    observer.observe(comment);
}

//form

const form = document.querySelector("#form")
function validation (event) {
if (event.target.name === "name"){
    const farsi = /^[\u0600-\u06FF\s\u0008]*$/;

    if (!farsi.test(event.target.value)) {
        event.target.value = "";
        alert("لطفا فارسی تایپ کنید");
    }
} else if(event.target.name === "phone"){
    const engLishNumbers = /^[0-9]*$/;
 if (!engLishNumbers.test(event.target.value)) {
        event.target.value = "";
        alert("لطفا فقط اعداد انگلیسی تایپ کنید");
    }

}

}

form.addEventListener("keyup", validation);

function submit(event) {
    event.preventDefault();

    const inputs = document.querySelectorAll(".input");
    let error = "";

    for (const input of inputs) {
        if(!input.value) {
           error = error + `\n${input.title}نباید خالی باشد`;
            
        } else if (input.name === "phone") {
            const phoneNumber = /^(?:0|98|\+98|\+980|0098|098|00980)?(9\d{9})$/;

            if(!phoneNumber.test(input.value))  {
                error = error + "لطفا شماره همراه راصحیح وارد نمایید";
            }

        }
    }

    if (error) {
        alert(error);
    }else{
        alert("ارسال در خواست");
    }
    
}

form.addEventListener("submit",submit)

