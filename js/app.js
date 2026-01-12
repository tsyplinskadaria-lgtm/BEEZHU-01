(() => {
    "use strict";
    document.querySelectorAll(".select-field").forEach((select => {
        const input = select.querySelector(".select-field__input");
        const list = select.querySelector(".select-field__list");
        const items = list.querySelectorAll("li");
        input.addEventListener("focus", (() => {
            closeAll();
            select.classList.add("open");
        }));
        select.querySelector(".arrow-block").addEventListener("click", (e => {
            e.stopPropagation();
            closeAll();
            select.classList.toggle("open");
            input.focus();
        }));
        input.addEventListener("input", (() => {
            const value = input.value.toLowerCase();
            items.forEach((item => {
                item.style.display = item.textContent.toLowerCase().includes(value) ? "block" : "none";
            }));
        }));
        items.forEach((item => {
            item.addEventListener("click", (() => {
                input.value = item.textContent;
                select.classList.remove("open");
            }));
        }));
    }));
    function closeAll() {
        document.querySelectorAll(".select-field.open").forEach((el => el.classList.remove("open")));
    }
    document.addEventListener("click", (e => {
        if (!e.target.closest(".select-field")) closeAll();
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        const scrollBtn = document.querySelector(".scroll");
        const nextSection = document.querySelector(".next-section");
        if (scrollBtn && nextSection) scrollBtn.addEventListener("click", (() => {
            nextSection.scrollIntoView({
                behavior: "smooth"
            });
        }));
    }));
    window.addEventListener("load", (function() {
        const grid = document.querySelector(".js-masonry");
        if (!grid) return;
        const gutter = window.innerWidth <= 375 ? 16 : 32;
        imagesLoaded(grid, (function() {
            new Masonry(grid, {
                itemSelector: ".response__card",
                columnWidth: ".grid-sizer",
                gutter,
                percentPosition: false
            });
        }));
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        const switchers = document.querySelectorAll(".languages");
        if (!switchers.length) return;
        switchers.forEach((switcher => {
            const button = switcher.querySelector(".languages__current");
            if (!button) return;
            button.addEventListener("click", (e => {
                e.stopPropagation();
                switcher.classList.toggle("active");
            }));
        }));
        document.addEventListener("click", (e => {
            switchers.forEach((switcher => {
                if (!switcher.contains(e.target)) switcher.classList.remove("active");
            }));
        }));
    }));
    new Swiper(".reviews__slider", {
        loop: true,
        speed: 700,
        navigation: {
            nextEl: ".reviews__arrow--next",
            prevEl: ".reviews__arrow--prev"
        },
        slidesPerView: 1,
        spaceBetween: 20,
        effect: "slide"
    });
    document.addEventListener("DOMContentLoaded", (() => {
        try {
            const headers = document.querySelectorAll(".header");
            if (!headers.length) return;
            const handleScroll = () => {
                headers.forEach((header => {
                    if (window.scrollY > 200) header.classList.add("slidedown"); else header.classList.remove("slidedown");
                }));
            };
            window.addEventListener("scroll", handleScroll);
            handleScroll();
        } catch (e) {
            console.warn("Header scroll effect skipped:", e);
        }
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        const burgers = document.querySelectorAll(".burger");
        const mobileMenus = document.querySelectorAll(".header__info.mobile-menu");
        const closeBtns = document.querySelectorAll(".mobile-menu__close");
        if (!burgers.length || !mobileMenus.length) return;
        burgers.forEach(((burger, index) => {
            const menu = mobileMenus[index];
            const closeBtn = closeBtns[index];
            burger.addEventListener("click", (() => {
                menu.classList.add("active");
                document.body.classList.add("no-scroll");
            }));
            closeBtn?.addEventListener("click", (() => {
                menu.classList.remove("active");
                document.body.classList.remove("no-scroll");
            }));
        }));
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        try {
            let currentRoom = "room";
            let currentType = "maintenance";
            const data = {
                corridor: {
                    image: "./img/main/corridor.webp",
                    texts: {
                        general: [ {
                            text: "Пилососимо підлогу",
                            x: 50,
                            y: 85,
                            align: "left"
                        }, {
                            text: "Протираємо дзеркала",
                            x: 35,
                            y: 30,
                            align: "right"
                        } ],
                        maintenance: [ {
                            text: "Протираємо дзеркала",
                            x: 35,
                            y: 30,
                            align: "right"
                        }, {
                            text: "Пилососимо та миємо \n плінтуса",
                            x: 13,
                            y: 87,
                            align: "right"
                        } ],
                        afterRepair: [ {
                            text: "Чистимо плінтуси",
                            x: 45,
                            y: 90,
                            align: "left"
                        }, {
                            text: "Протираємо двері",
                            x: 30,
                            y: 40,
                            align: "right"
                        } ],
                        detail: [ {
                            text: "Чистимо плінтуси",
                            x: 45,
                            y: 90,
                            align: "left"
                        }, {
                            text: "Протираємо двері",
                            x: 30,
                            y: 40,
                            align: "right"
                        }, {
                            text: "Чистимо вимикачі",
                            x: 60,
                            y: 55,
                            align: "left"
                        } ]
                    }
                },
                room: {
                    image: "./img/main/rooms.webp",
                    texts: {
                        general: [ {
                            text: "Протираємо доступні \n поверхні меблів від пилу",
                            x: 30,
                            y: 33,
                            align: "left"
                        }, {
                            text: "Пилососимо і миємо підлогу",
                            x: 55,
                            y: 80,
                            align: "right"
                        } ],
                        maintenance: [ {
                            text: "Протираємо доступні \n поверхні меблів від пилу",
                            x: 30,
                            y: 33,
                            align: "left"
                        }, {
                            text: "Пилососимо і миємо підлогу",
                            x: 53,
                            y: 87,
                            align: "right"
                        }, {
                            text: "Протираємо дзеркала",
                            x: 65,
                            y: 30,
                            align: "right"
                        }, {
                            text: "Акуратно складаємо \n одяг та речі",
                            x: 63,
                            y: 62,
                            align: "right"
                        }, {
                            text: "Пилососимо килимові \n покриття",
                            x: 13,
                            y: 85,
                            align: "right"
                        } ],
                        detail: [ {
                            text: "Чистимо полиці",
                            x: 65,
                            y: 30,
                            align: "left"
                        }, {
                            text: "Миємо плінтуси",
                            x: 45,
                            y: 85,
                            align: "right"
                        } ],
                        afterRepair: [ {
                            text: "Чистимо коври",
                            x: 45,
                            y: 90,
                            align: "left"
                        }, {
                            text: "Протираємо стіни",
                            x: 30,
                            y: 40,
                            align: "right"
                        } ]
                    }
                },
                kitchen: {
                    image: "./img/main/kichen.webp",
                    texts: {
                        general: [ {
                            text: "Миємо витяжку",
                            x: 35,
                            y: 30,
                            align: "right"
                        }, {
                            text: "Миємо плиту",
                            x: 35,
                            y: 75,
                            align: "right"
                        } ],
                        detail: [ {
                            text: "Миємо витяжку",
                            x: 35,
                            y: 30,
                            align: "right"
                        }, {
                            text: "Протираємл стіни",
                            x: 65,
                            y: 50,
                            align: "right"
                        }, {
                            text: "Миємо холодильник",
                            x: 20,
                            y: 60,
                            align: "left"
                        } ],
                        maintenance: [ {
                            text: "Миємо витяжку",
                            x: 35,
                            y: 30,
                            align: "right"
                        }, {
                            text: "Протираємл тумби",
                            x: 13,
                            y: 87,
                            align: "right"
                        } ],
                        afterRepair: [ {
                            text: "Чистимо плінтуси",
                            x: 45,
                            y: 90,
                            align: "right"
                        }, {
                            text: "Протираємо двері",
                            x: 8,
                            y: 25,
                            align: "left"
                        } ]
                    }
                },
                bathroom: {
                    image: "./img/main/bathroom.webp",
                    texts: {
                        general: [ {
                            text: "Миємо тумби та раковину",
                            x: 50,
                            y: 85,
                            align: "left"
                        }, {
                            text: "Протираємо дзеркала",
                            x: 35,
                            y: 30,
                            align: "right"
                        }, {
                            text: "Чистемо душ",
                            x: 80,
                            y: 55,
                            align: "right"
                        } ],
                        maintenance: [ {
                            text: "Протираємо дзеркала",
                            x: 35,
                            y: 30,
                            align: "right"
                        }, {
                            text: "Пилососимо та миємо \n плінтуса",
                            x: 13,
                            y: 87,
                            align: "right"
                        } ],
                        afterRepair: [ {
                            text: "Протираємо дзеркала",
                            x: 35,
                            y: 30,
                            align: "right"
                        }, {
                            text: "Чистемо душ",
                            x: 80,
                            y: 55,
                            align: "right"
                        } ],
                        detail: [ {
                            text: "Миємо тумби та раковину",
                            x: 50,
                            y: 85,
                            align: "left"
                        }, {
                            text: "Протираємо дзеркала",
                            x: 35,
                            y: 30,
                            align: "right"
                        }, {
                            text: "Чистемо душ",
                            x: 80,
                            y: 55,
                            align: "right"
                        } ]
                    }
                }
            };
            const preview = document.querySelector(".preview");
            const image = document.querySelector(".preview__image");
            const labelsBox = document.querySelector(".preview__labels");
            if (!preview || !image || !labelsBox) return;
            function updatePreview(changeImage = false) {
                const roomData = data[currentRoom];
                if (!roomData) return;
                if (changeImage && roomData.image) image.src = roomData.image;
                labelsBox.innerHTML = "";
                roomData.texts[currentType]?.forEach(((item, index) => {
                    const label = document.createElement("div");
                    label.className = "preview__label " + (item.align || "left");
                    label.style.left = item.x + "%";
                    label.style.top = item.y + "%";
                    label.style.transform = "translate(-50%, 0)";
                    const span = document.createElement("span");
                    span.innerText = item.text;
                    label.appendChild(span);
                    labelsBox.appendChild(label);
                    setTimeout((() => {
                        label.classList.add("show");
                    }), 80 * index);
                }));
            }
            document.querySelectorAll("[data-room]").forEach((btn => {
                btn.addEventListener("click", (() => {
                    document.querySelectorAll("[data-room]").forEach((b => b.classList.remove("active")));
                    btn.classList.add("active");
                    currentRoom = btn.dataset.room;
                    updatePreview(true);
                }));
            }));
            document.querySelectorAll("[data-type]").forEach((btn => {
                btn.addEventListener("click", (() => {
                    document.querySelectorAll("[data-type]").forEach((b => b.classList.remove("active")));
                    btn.classList.add("active");
                    currentType = btn.dataset.type;
                    updatePreview(false);
                }));
            }));
            updatePreview(true);
        } catch (e) {
            console.error(e);
        }
    }));
    new Swiper(".result__swiper", {
        loop: true,
        speed: 700,
        navigation: {
            nextEl: ".result__arrow--next",
            prevEl: ".result__arrow--prev"
        },
        slidesPerView: 1,
        spaceBetween: 20,
        effect: "slide"
    });
    document.addEventListener("DOMContentLoaded", (() => {
        try {
            function animateValue(el, start, end, duration, decimals = 0) {
                let startTime = null;
                function step(timestamp) {
                    if (!startTime) startTime = timestamp;
                    const progress = Math.min((timestamp - startTime) / duration, 1);
                    const value = start + (end - start) * progress;
                    el.textContent = value.toFixed(decimals);
                    if (progress < 1) window.requestAnimationFrame(step);
                }
                window.requestAnimationFrame(step);
            }
            const ratingSection = document.querySelector(".rating");
            if (!ratingSection) return;
            let animated = false;
            const observer = new IntersectionObserver((entries => {
                entries.forEach((entry => {
                    if (entry.isIntersecting && !animated) {
                        animated = true;
                        const numbers = ratingSection.querySelectorAll(".number");
                        if (!numbers.length) return;
                        numbers.forEach((num => {
                            const target = parseFloat(num.dataset.target);
                            if (isNaN(target)) return;
                            const decimals = parseInt(num.dataset.decimals) || 0;
                            animateValue(num, 0, target, 2e3, decimals);
                        }));
                    }
                }));
            }), {
                threshold: .5
            });
            observer.observe(ratingSection);
        } catch (e) {}
    }));
    new Swiper(".team__slider", {
        loop: true,
        speed: 700,
        navigation: {
            nextEl: ".team__arrow--next",
            prevEl: ".team__arrow--prev"
        },
        slidesPerView: 4,
        spaceBetween: 32,
        breakpoints: {
            320: {
                slidesPerView: 1,
                spaceBetween: 10
            },
            576: {
                slidesPerView: 2,
                spaceBetween: 15
            },
            768: {
                slidesPerView: 3,
                spaceBetween: 15
            },
            1024: {
                slidesPerView: 4,
                spaceBetween: 32
            }
        }
    });
    document.addEventListener("DOMContentLoaded", (() => {
        try {
            const items = document.querySelectorAll(".popular-questions__item");
            if (!items.length) return;
            items.forEach((item => {
                const header = item.querySelector(".popular-questions__header");
                const content = item.querySelector(".popular-questions__content");
                const servicesWrapper = item.querySelector(".popular-questions-services__wrapper");
                if (!header) return;
                const openItem = () => {
                    item.classList.add("active");
                    if (content) {
                        content.style.maxHeight = content.scrollHeight + "px";
                        content.style.opacity = "1";
                    }
                    if (servicesWrapper) {
                        servicesWrapper.style.maxHeight = servicesWrapper.scrollHeight + "px";
                        servicesWrapper.style.opacity = "1";
                    }
                };
                const closeItem = () => {
                    item.classList.remove("active");
                    if (content) {
                        content.style.maxHeight = null;
                        content.style.opacity = "0";
                    }
                    if (servicesWrapper) {
                        servicesWrapper.style.maxHeight = null;
                        servicesWrapper.style.opacity = "0";
                    }
                };
                if (item.classList.contains("active")) openItem();
                header.addEventListener("click", (() => {
                    const isActive = item.classList.contains("active");
                    items.forEach((el => {
                        if (el !== item) try {
                            const elContent = el.querySelector(".popular-questions__content");
                            const elServicesWrapper = el.querySelector(".popular-questions-services__wrapper");
                            el.classList.remove("active");
                            if (elContent) {
                                elContent.style.maxHeight = null;
                                elContent.style.opacity = "0";
                            }
                            if (elServicesWrapper) {
                                elServicesWrapper.style.maxHeight = null;
                                elServicesWrapper.style.opacity = "0";
                            }
                        } catch (e) {}
                    }));
                    isActive ? closeItem() : openItem();
                }));
            }));
        } catch (e) {}
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        const tabSections = document.querySelectorAll(".comprehensive-cleaning, .zonal-cleaning");
        if (!tabSections.length) return;
        tabSections.forEach((section => {
            const tabs = section.querySelectorAll(".pricing__tab");
            const groups = section.querySelectorAll("[data-content]");
            if (!tabs.length || !groups.length) return;
            tabs.forEach((tab => {
                tab.addEventListener("click", (e => {
                    e.preventDefault();
                    const target = tab.dataset.tab;
                    const group = section.querySelector(`[data-content="${target}"]`);
                    if (!group) return;
                    tabs.forEach((t => t.classList.remove("pricing__tab--active")));
                    groups.forEach((g => g.classList.remove("pricing__group--active")));
                    tab.classList.add("pricing__tab--active");
                    group.classList.add("pricing__group--active");
                }));
            }));
        }));
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        const switches = document.querySelectorAll(".after-repair__btns .mode-switch");
        if (!switches.length) return;
        switches.forEach((switchBlock => {
            const buttons = switchBlock.querySelectorAll(".mode-switch__btn");
            if (!buttons.length) return;
            buttons.forEach((btn => {
                btn.addEventListener("click", (e => {
                    e.preventDefault();
                    buttons.forEach((b => b.classList.remove("furniture--active")));
                    btn.classList.add("furniture--active");
                }));
            }));
        }));
    }));
    new Swiper(".our-clients__slider", {
        loop: true,
        speed: 700,
        navigation: {
            nextEl: ".our-clients__arrow--next",
            prevEl: ".our-clients__arrow--prev"
        },
        slidesPerView: 1,
        spaceBetween: 40,
        effect: "slide"
    });
    document.addEventListener("DOMContentLoaded", (() => {
        const phones = document.querySelectorAll(".phone");
        if (!phones.length) return;
        phones.forEach((phone => {
            const btn = phone.querySelector(".phone__country");
            const list = phone.querySelector(".phone__list");
            const code = phone.querySelector(".phone__code");
            const input = phone.querySelector(".phone__input");
            if (!btn || !list || !code || !input) return;
            btn.addEventListener("click", (e => {
                e.stopPropagation();
                phones.forEach((p => {
                    if (p !== phone) p.classList.remove("is-open");
                }));
                phone.classList.toggle("is-open");
            }));
            list.addEventListener("click", (e => {
                const item = e.target.closest("li");
                if (!item) return;
                code.textContent = item.dataset.code;
                input.placeholder = item.dataset.placeholder || "";
                phone.classList.remove("is-open");
            }));
        }));
        document.addEventListener("click", (() => {
            document.querySelectorAll(".phone.is-open").forEach((phone => phone.classList.remove("is-open")));
        }));
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        try {
            const deleteButtons = document.querySelectorAll(".your-order__added .delete");
            deleteButtons.forEach((btn => {
                btn.addEventListener("click", (() => {
                    const item = btn.closest(".your-order__added-item");
                    if (item) item.remove();
                }));
            }));
        } catch (e) {}
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        const ORDER_KEY = "cleaningOrder";
        const getOrder = () => JSON.parse(localStorage.getItem(ORDER_KEY)) || [];
        const saveOrder = order => {
            localStorage.setItem(ORDER_KEY, JSON.stringify(order));
        };
        const buttons = document.querySelectorAll("[data-order-btn]");
        buttons.forEach((btn => {
            if (!btn.dataset.defaultText) btn.dataset.defaultText = btn.textContent.trim();
            const itemData = {
                type: btn.dataset.type,
                category: btn.dataset.category,
                mode: btn.dataset.mode,
                zone: btn.dataset.zone || null,
                title: btn.dataset.title,
                area: btn.dataset.area,
                price: btn.dataset.price || null,
                pricePerMeter: btn.dataset.pricePerMeter || null,
                discount: btn.dataset.discount || null
            };
            const order = getOrder();
            const exists = order.find((item => item.title === itemData.title));
            if (exists) setBtnActive(btn);
            btn.addEventListener("click", (e => {
                e.preventDefault();
                let order = getOrder();
                if (itemData.type === "base") {
                    const existingIndex = order.findIndex((item => item.type === "base"));
                    if (existingIndex !== -1 && order[existingIndex].title === itemData.title) {
                        order.splice(existingIndex, 1);
                        setBtnDefault(btn);
                        saveOrder(order);
                        return;
                    }
                    order = order.filter((item => item.type !== "base"));
                    document.querySelectorAll('[data-type="base"]').forEach((b => setBtnDefault(b)));
                    order.push(itemData);
                    saveOrder(order);
                    setBtnActive(btn);
                    return;
                }
                const index = order.findIndex((item => item.title === itemData.title));
                if (index === -1) {
                    order.push(itemData);
                    setBtnActive(btn);
                } else {
                    order.splice(index, 1);
                    setBtnDefault(btn);
                }
                saveOrder(order);
            }));
        }));
        function setBtnActive(btn) {
            btn.classList.add("pricing__btn--selected");
            btn.textContent = "Відхилити";
        }
        function setBtnDefault(btn) {
            btn.classList.remove("pricing__btn--selected");
            btn.textContent = btn.dataset.defaultText;
        }
    }));
    document.addEventListener("DOMContentLoaded", (function() {
        function smoothScrollTo(targetSelector, duration = 800) {
            const target = targetSelector === "top" ? document.body : document.querySelector(targetSelector);
            if (!target) {
                console.warn("Target not found:", targetSelector);
                return;
            }
            const start = window.pageYOffset;
            const end = targetSelector === "top" ? 0 : target.getBoundingClientRect().top + start;
            const distance = end - start;
            let startTime = null;
            function animation(currentTime) {
                if (startTime === null) startTime = currentTime;
                const timeElapsed = currentTime - startTime;
                const run = easeInOutCubic(timeElapsed, start, distance, duration);
                window.scrollTo(0, run);
                if (timeElapsed < duration) requestAnimationFrame(animation);
            }
            function easeInOutCubic(t, b, c, d) {
                t /= d / 2;
                if (t < 1) return c / 2 * t * t * t + b;
                t -= 2;
                return c / 2 * (t * t * t + 2) + b;
            }
            requestAnimationFrame(animation);
        }
        document.querySelectorAll('nav a[href^="#"]').forEach((link => {
            link.addEventListener("click", (function(e) {
                const targetID = this.getAttribute("href");
                if (targetID && targetID.length > 1) {
                    e.preventDefault();
                    smoothScrollTo(targetID, 1e3);
                }
            }));
        }));
        const upBtn = document.querySelector(".up");
        if (upBtn) {
            window.addEventListener("scroll", (() => {
                if (window.scrollY > 400) upBtn.classList.add("show"); else upBtn.classList.remove("show");
            }));
            upBtn.addEventListener("click", (e => {
                e.preventDefault();
                smoothScrollTo("top", 1e3);
            }));
        }
    }));
    window["FLS"] = true;
})();