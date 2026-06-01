const display = document.querySelector('.display');

const b1 = document.querySelector('#n1');
const b2 = document.querySelector('#n2');
const b3 = document.querySelector('#n3');
const b4 = document.querySelector('#n4');
const b5 = document.querySelector('#n5');
const b6 = document.querySelector('#n6');
const b7 = document.querySelector('#n7');
const b8 = document.querySelector('#n8');
const b9 = document.querySelector('#n9');
const b0 = document.querySelector('#n0');

const btnAdd = document.querySelector('#add');
const btnSub = document.querySelector('#sub');
const btnMul = document.querySelector('#mul');
const btnDiv = document.querySelector('#div');
const btnClear = document.querySelector('#clear');
const btnCalc = document.querySelector('#calc');

let numberA = "";
let numberWhat;

function numberPlus() {
    if (numberA === 0) {
        numberA = numberWhat;
    }
    else if (numberA === "0") {
        numberA = numberWhat;
    }
    else {
    numberA += numberWhat;
    }
}

function safeOperator(op) {
    let lastChar = numberA.slice(-1);
    
    if (lastChar === '+' || lastChar === '-' || lastChar === '*' || lastChar === '/') {
        if ((lastChar === '*' || lastChar === '/') && op === '-') {
            
        } else {
            numberA = numberA.slice(0, -1); 
        }
    }
    
    numberWhat = op;
    numberPlus();
    display.textContent = numberA;
}

b1.addEventListener('click', function() {
    numberWhat = "1";
    numberPlus();
    display.textContent = numberA;
});

b2.addEventListener('click', function() {
    numberWhat = "2";
    numberPlus();
    display.textContent = numberA;
});

b3.addEventListener('click', function() {
    numberWhat = "3";
    numberPlus();
    display.textContent = numberA;
});

b4.addEventListener('click', function() {
    numberWhat = "4";
    numberPlus();
    display.textContent = numberA;
});

b5.addEventListener('click', function() {
    numberWhat = "5";
    numberPlus();
    display.textContent = numberA;
});

b6.addEventListener('click', function() {
    numberWhat = "6";
    numberPlus();
    display.textContent = numberA;
});

b7.addEventListener('click', function() {
    numberWhat = "7";
    numberPlus();
    display.textContent = numberA;
});

b8.addEventListener('click', function() {
    numberWhat = "8";
    numberPlus();
    display.textContent = numberA;
});

b9.addEventListener('click', function() {
    numberWhat = "9";
    numberPlus();
    display.textContent = numberA;
});

b0.addEventListener('click', function() {
    numberWhat = "0";
    numberPlus();
    display.textContent = numberA;
});

btnAdd.addEventListener('click', function() {
    safeOperator("+");
});

btnSub.addEventListener('click', function() {
    safeOperator("-");
});

btnMul.addEventListener('click', function() {
    safeOperator("*");
});

btnDiv.addEventListener('click', function() {
    safeOperator("/");
});

btnClear.addEventListener('click', function() {
    numberA = "";
    display.textContent = "0";
});

btnCalc.addEventListener('click', function() {
    if (numberA !== "") {
        let result = eval(numberA);
        display.textContent = result;
        numberA = String(result);
    }
});

document.addEventListener('keydown', function(event) {
    const key = event.key;

    // 1. 숫자 키 입력 처리 (0 ~ 9)
    if (key >= '0' && key <= '9') {
        document.querySelector(`#n${key}`).click();
    }
    
    // 2. 연산자 키 입력 처리 (+, -, *, /)
    if (key === '+') btnAdd.click();
    if (key === '-') btnSub.click();
    if (key === '*') btnMul.click();
    if (key === '/') btnDiv.click();

    // 3. 엔터 키 -> 계산 실행 (= 버튼)
    if (key === 'Enter') {
        event.preventDefault(); // 브라우저 기본 엔터 동작 방지
        btnCalc.click();
    }

    // 4. ESC 키 -> 초기화 (Clear 버튼)
    if (key === 'Escape') btnClear.click();
});