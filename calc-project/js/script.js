'use strict'

const title = document.getElementsByTagName('h1')[0];
const buttonPlus = document.querySelector('.screen-btn');
const otherItemsPersent = document.querySelectorAll('.other-items.percent');
const otherItemsNumber = document.querySelectorAll('.other-items.number');
const inputRange = document.querySelector('.rollback input[type="range"]');
const spanRangeValue = document.querySelector('.rollback .range-value');

const startBtn = document.getElementsByClassName('handler_btn')[0]
const resetBtn = document.getElementsByClassName('handler_btn')[1]

const total = document.getElementsByClassName('total-input')[0]
const totalCount = document.getElementsByClassName('total-input')[1]
const totalCountOther = document.getElementsByClassName('total-input')[2]
const fullTotalCount = document.getElementsByClassName('total-input')[3]
const totalCountRollback = document.getElementsByClassName('total-input')[4]
                 
let screens = document.querySelectorAll('.screen');
const appData = {
    title: '', 
    screens: [], 
    screenPrice: 0,
    adaptive: true,
    rollback: 10,
    servicePricesPersent: 0,
    servicePricesNumber: 0,
    fullPrice: 0,
    servicePercentPrice: 0,
    servicesPersent: {},
    servicesNumber: {},
    
    init: function() {
        this.addTitle();
        startBtn.addEventListener('click', this.start.bind(this));
        resetBtn.addEventListener('click', this.reset.bind(this));
        buttonPlus.addEventListener('click', this.addScreenBlock.bind(this));
        this.setupRangeListener();
        
        // Скрываем resetBtn при загрузке
        resetBtn.style.display = 'none';
    },
    
    setupRangeListener: function() {
        inputRange.addEventListener('input', (e) => {
            this.rollback = +e.target.value;
            spanRangeValue.textContent = this.rollback + '%';
        });
    },
    
    addTitle: function() {
        document.title = title.textContent;
    },
    
    start: function() {
        // Проверяем, заполнены ли все экраны
        const screensValid = Array.from(screens).every((screen) => {
            const select = screen.querySelector('select');
            const input = screen.querySelector('input');
            return select.value && input.value && +input.value > 0;
        });
        
        if (!screensValid) {
            alert('Заполните все типы экранов и их количество!');
            return;
        }
        
        this.addScreens();
        this.addServisces();
        this.addPrices();
        this.showResult();
        
        // Блокируем поля и переключаем кнопки
        this.toggleInputsDisabled(true);
        startBtn.style.display = 'none';
        resetBtn.style.display = 'inline-block';
    },
    
    reset: function() {
        // Очищаем динамически добавленные экраны
        const screensContainer = document.querySelector('.screens-container');
        const initialScreen = document.querySelector('.screen');
        
        if (screensContainer && initialScreen) {
            screensContainer.innerHTML = '';
            screensContainer.appendChild(initialScreen.cloneNode(true));
        }
        
        // Обновляем коллекцию screens
        screens = document.querySelectorAll('.screen');
        
        // Очищаем все поля ввода в экранах
        screens.forEach((screen) => {
            const select = screen.querySelector('select');
            const input = screen.querySelector('input');
            if (select) select.selectedIndex = 0;
            if (input) input.value = '';
        });
        
        // Сбрасываем чекбоксы и поля услуг
        otherItemsPersent.forEach((item) => {
            const check = item.querySelector('input[type=checkbox]');
            const input = item.querySelector('input[type=text]');
            if (check) check.checked = false;
            if (input) input.value = '';
        });
        
        otherItemsNumber.forEach((item) => {
            const check = item.querySelector('input[type=checkbox]');
            const input = item.querySelector('input[type=text]');
            if (check) check.checked = false;
            if (input) input.value = '';
        });
        
        // Сбрасываем range
        inputRange.value = 10;
        spanRangeValue.textContent = '10%';
        
        // Очищаем объект данных
        this.screens = [];
        this.screenPrice = 0;
        this.servicePricesPersent = 0;
        this.servicePricesNumber = 0;
        this.fullPrice = 0;
        this.servicePercentPrice = 0;
        this.servicesPersent = {};
        this.servicesNumber = {};
        this.rollback = 10;
        
        // Очищаем поля вывода
        total.value = '';
        totalCount.value = '';
        totalCountOther.value = '';
        fullTotalCount.value = '';
        totalCountRollback.value = '';
        
        // Разблокируем поля и переключаем кнопки
        this.toggleInputsDisabled(false);
        resetBtn.style.display = 'none';
        startBtn.style.display = 'inline-block';
    },
    
    toggleInputsDisabled: function(disabled) {
        // Блокируем/разблокируем select и input в экранах
        document.querySelectorAll('.screen select, .screen input[type="number"]').forEach((input) => {
            input.disabled = disabled;
        });
        
        // Блокируем/разблокируем чекбоксы и поля услуг
        document.querySelectorAll('.other-items input[type="checkbox"], .other-items input[type="text"]').forEach((input) => {
            input.disabled = disabled;
        });
        
        // Блокируем range
        inputRange.disabled = disabled;
    },
    
    showResult: function() {
        total.value = this.screenPrice;
        totalCountOther.value = this.servicePricesPersent + this.servicePricesNumber;
        fullTotalCount.value = this.fullPrice;
        totalCountRollback.value = this.servicePercentPrice;
    },
    
    addScreens: function() {
        screens.forEach((screen, index) => {
            const select = screen.querySelector('select');
            const input = screen.querySelector('input');
            const selectName = select.options[select.selectedIndex].textContent;

            this.screens.push({
                id: index, 
                name: selectName, 
                price: +select.value * +input.value
            });
        });
    },

    addServisces: function() {
        otherItemsPersent.forEach((item) => {
            const check = item.querySelector('input[type=checkbox]');
            const label = item.querySelector('label');
            const input = item.querySelector('input[type=text]');
            if(check.checked) {
                this.servicesPersent[label.textContent] = +input.value;
            }
        });

        otherItemsNumber.forEach((item) => {
            const check = item.querySelector('input[type=checkbox]');
            const label = item.querySelector('label');
            const input = item.querySelector('input[type=text]');
            if(check.checked) {
                this.servicesNumber[label.textContent] = +input.value;
            }
        });
    },

    isString: (str) => typeof str === 'string' && str.trim().length > 0,
    
    addScreenBlock: function() {
        const cloneScreen = screens[0].cloneNode(true);
        screens[screens.length - 1].after(cloneScreen);
        screens = document.querySelectorAll('.screen');
    },
    
    addPrices: function() {
        this.screenPrice = 0;
        this.servicePricesNumber = 0;
        this.servicePricesPersent = 0;
        
        for (let screen of this.screens) {
            this.screenPrice += +screen.price;
        }
        for (let key in this.servicesNumber) {
            this.servicePricesNumber += this.servicesNumber[key];
        }
        for (let key in this.servicesPersent) {
            this.servicePricesPersent += this.screenPrice * (this.servicesPersent[key] / 100);
        }
        
        this.fullPrice = +this.screenPrice + this.servicePricesNumber + this.servicePricesPersent;
        this.getServicePercentPrice();
    },
    
    getServicePercentPrice: function() {
        this.servicePercentPrice = this.fullPrice - (this.fullPrice * (this.rollback / 100));
    },

    logger: function() {
        console.log(this.fullPrice);
        console.log(this.servicePercentPrice);
        console.log(this.screens);
    },
}

appData.init();