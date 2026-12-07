const photoForm = document.querySelector(".photo-form");
const heightInput = photoForm.elements.height;
const heightHint = document.querySelector("#height-hint");
const comparisonBody = document.querySelector("#comparison-body");
const comparisonError = document.querySelector("#comparison-error");

function checkHeight() {
    const height = heightInput.valueAsNumber;
    const isValid = height >= 20 && height <= 300;
    heightHint.textContent = isValid ? "" : "Введите рост от 20 до 300 см.";
    return isValid;
}

heightInput.addEventListener("input", checkHeight);

photoForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!checkHeight()) {
        return;
    }

    try {
        await fetch("http://localhost:8000/form", {
            method: "POST",
            body: new FormData(photoForm)
        });
    } catch (error) {
        console.error(error);
    }

    photoForm.submit();
});

async function loadComparison() {
    try {
        const response = await fetch("http://localhost:8000/comparison");
        if (!response.ok) {
            throw new Error();
        }

        const rows = await response.json();
        comparisonBody.textContent = "";
        for (const values of rows) {
            const row = comparisonBody.insertRow();
            row.className = "comparison__row";

            for (const value of values) {
                row.insertCell().textContent = value;
            }
            row.cells[0].className = "comparison__criterion";
        }
        comparisonError.textContent = "";
    } catch {
        comparisonError.textContent = "Не удалось загрузить таблицу.";
    }
}

loadComparison();
setInterval(loadComparison, 10000);
