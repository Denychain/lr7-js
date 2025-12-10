const loader = document.getElementById('loader');
const resultDiv = document.getElementById('result');
const btnCompare = document.getElementById('btn-compare');
const btnAll = document.getElementById('btn-all');

function showLoader() {
    loader.classList.remove('hidden'); 
    resultDiv.textContent = '';
    resultDiv.className = 'result-box'; 
    
    btnCompare.disabled = true;
    btnAll.disabled = true;
}

function hideLoader() {
    loader.classList.add('hidden'); 
    btnCompare.disabled = false;
    btnAll.disabled = false;
}

function displayOutput(message, isError = false) {
    resultDiv.textContent = message;
    if (isError) {
        resultDiv.classList.add('error');
        resultDiv.classList.remove('success');
    } else {
        resultDiv.classList.add('success');
        resultDiv.classList.remove('error');
    }
}

function compareNumbers(num1, num2) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (num1 > num2) {
                resolve("Перше число більше");
            } else if (num1 < num2) {
                resolve("Друге число більше");
            } else {
                reject("Числа рівні");
            }
        }, 1000);
    });
}

btnCompare.addEventListener('click', () => {
    const n1 = parseFloat(document.getElementById('num1').value);
    const n2 = parseFloat(document.getElementById('num2').value);

    if (isNaN(n1) || isNaN(n2)) {
        displayOutput("Будь ласка, введіть обидва числа", true);
        return;
    }

    showLoader();

    compareNumbers(n1, n2)
        .then((message) => {
            displayOutput(`Успіх: ${message}`);
        })
        .catch((error) => {
            displayOutput(`Помилка/Відхилено: ${error}`, true);
        })
        .finally(() => {
            hideLoader();
        });
});

function createRandomPromise(delaySeconds) {
    return new Promise((resolve) => {
        setTimeout(() => {
            const randomNum = Math.floor(Math.random() * 10) + 1;
            console.log(`Проміс (${delaySeconds}с) завершено. Число: ${randomNum}`);
            resolve(randomNum);
        }, delaySeconds * 1000);
    });
}

btnAll.addEventListener('click', () => {
    showLoader();
    resultDiv.textContent = "Виконуються 3 проміси (чекайте 3 секунди)...";

    const promises = [
        createRandomPromise(1),
        createRandomPromise(2),
        createRandomPromise(3)
    ];

    Promise.all(promises)
        .then((values) => {
            console.log("Всі значення отримано:", values);
            
            const sum = values.reduce((acc, curr) => acc + curr, 0);
            
            displayOutput(`Всі проміси виконано! Числа: [${values.join(', ')}]. Сума: ${sum}`);
        })
        .catch((error) => {
            displayOutput(`Сталася помилка в одному з промісів: ${error}`, true);
        })
        .finally(() => {
            hideLoader();
        });
});