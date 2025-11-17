let selectedItem = null;

const list = document.getElementById("imagesList");
const btnUp = document.getElementById("btnUp");
const btnDown = document.getElementById("btnDown");

const inWidth = document.getElementById("inputWidth");
const inHeight = document.getElementById("inputHeight");
const inBorder = document.getElementById("inputBorder");
const inAlt = document.getElementById("inputAlt");
const btnApply = document.getElementById("btnApply");


// --- Вибір зображення ---
document.querySelectorAll(".image-item").forEach(item => {
    item.addEventListener("click", () => {
        if (selectedItem) selectedItem.classList.remove("selected");
        selectedItem = item;
        selectedItem.classList.add("selected");

        const img = selectedItem.querySelector("img");

        // Завантажуємо дані в панель
        inWidth.value = img.style.width.replace("px","") || img.width;
        inHeight.value = img.style.height.replace("px","") || img.height;
        inBorder.value = img.style.borderWidth.replace("px","") || 2;
        inAlt.value = img.alt;
    });
});


// --- Переміщення вгору ---
btnUp.addEventListener("click", () => {
    if (!selectedItem) return;
    const prev = selectedItem.previousElementSibling;
    if (prev) list.insertBefore(selectedItem, prev);
});

// --- Переміщення вниз ---
btnDown.addEventListener("click", () => {
    if (!selectedItem) return;
    const next = selectedItem.nextElementSibling;
    if (next) list.insertBefore(next, selectedItem);
});


// --- Застосування параметрів ---
btnApply.addEventListener("click", () => {
    if (!selectedItem) return;

    const img = selectedItem.querySelector("img");

    img.style.width = inWidth.value + "px";
    img.style.height = inHeight.value + "px";
    img.style.borderWidth = inBorder.value + "px";
    img.alt = inAlt.value;
});
