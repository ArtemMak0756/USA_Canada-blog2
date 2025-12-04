document.addEventListener("DOMContentLoaded", () => {
    const items = document.querySelectorAll(".qa");

    items.forEach(item => {
        const head = item.querySelector(".qa-head");

        head.addEventListener("click", () => {

            item.classList.toggle("active");

            const body = item.querySelector(".qa-body");

            if (item.classList.contains("active")) {
                body.style.maxHeight = body.scrollHeight + "px";
            } else {
                body.style.maxHeight = "0px";
            }
        });
    });
});


// ---------------------------------

const burger = document.querySelector(".header__burger");
const mobileMenu = document.querySelector(".mobile-menu");

burger.addEventListener("click", () => {
    burger.classList.toggle("active");
    mobileMenu.classList.toggle("active");
});

document.querySelectorAll(".mobile-menu a").forEach(link => {
    link.addEventListener("click", () => {
        burger.classList.remove("active");
        mobileMenu.classList.remove("active");
    });
});

// ---------------------------------

document.addEventListener("DOMContentLoaded", () => {
    const popup = document.getElementById("cookiePopup");
    const acceptAll = document.getElementById("cookieAcceptAll");
    const acceptEssential = document.getElementById("cookieAcceptEssential");

    if (!localStorage.getItem("cookiePreference")) {
        setTimeout(() => popup.classList.add("show"), 700);
    }

    acceptAll.addEventListener("click", () => {
        localStorage.setItem("cookiePreference", "all");
        popup.classList.remove("show");
    });

    acceptEssential.addEventListener("click", () => {
        localStorage.setItem("cookiePreference", "essential");
        popup.classList.remove("show");
    });
});


