/**
 * Task 6.1: Створити та повернути об'єкт лічильника зі станом та методами (використовуйте `this`)
 */
function createCounter(initialValue = 0) {
  return {
    value: initialValue,
    increment() {
      this.value += 1;
      return this.value;
    },
    decrement() {
      this.value -= 1;
      return this.value;
    },
    reset() {
      this.value = initialValue;
      return this.value;
    }
  };
}

/**
 * Task 6.2: Додати до переданого об'єкта `user` метод `getFullName()`
 */
function attachFullNameMethod(user) {
  user.getFullName = function () {
    return `${this.firstName} ${this.lastName}`;
  };
  return user;
}

/**
 * Task 6.3: Створити об'єкт банківського рахунку з властивостями та методами
 */
function createBankAccount(owner, initialBalance = 0) {
  return {
    owner,
    balance: initialBalance,
    deposit(amount) {
      this.balance += amount;
      return this.balance;
    },
    withdraw(amount) {
      if (amount > this.balance) {
        return 'Insufficient funds';
      }
      this.balance -= amount;
      return this.balance;
    }
  };
}

/**
 * Task 6.4: Повернути масив усіх ключів переданого об'єкта `obj`
 */
function getPropertyNames(obj) {
  return Object.keys(obj);
}

/**
 * Task 6.5: Повернути кількість власних властивостей (ключів) у переданому об'єкті `obj`
 */
function countProperties(obj) {
  return Object.keys(obj).length;
}

/**
 * Task 6.6: Перебрати всі властивості об'єкта `obj` та знайти суму всіх числових значень
 */
function sumNumericValues(obj) {
  let sum = 0;
  for (const val of Object.values(obj)) {
    if (typeof val === 'number' && !Number.isNaN(val)) {
      sum += val;
    }
  }
  return sum;
}

/**
 * Task 6.7: Перетворити пари ключ-значення об'єкта `obj` у масив рядків формату `"key: value"`
 */
function formatObjectEntries(obj) {
  return Object.entries(obj).map(([key, value]) => `${key}: ${value}`);
}

/**
 * Task 6.8: Знайти та повернути перший ключ в об'єкті `obj`, значення якого строго дорівнює `targetValue`
 */
function findKeyByValue(obj, targetValue) {
  for (const [key, value] of Object.entries(obj)) {
    if (value === targetValue) {
      return key;
    }
  }
  return null;
}

/**
 * Task 6.9: За допомогою циклу `for...in` змінити переданий об'єкт `obj` (помножити числові властивості)
 */
function multiplyNumericProperties(obj, multiplier) {
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      if (typeof obj[key] === 'number' && !Number.isNaN(obj[key])) {
        obj[key] *= multiplier;
      }
    }
  }
  return obj;
}

/**
 * Task 6.10: Створити та повернути НОВИЙ об'єкт, який містить лише числові властивості з `obj`
 */
function filterNumericProperties(obj) {
  const result = {};
  for (const [key, value] of Object.entries(obj)) {
    if (typeof value === 'number' && !Number.isNaN(value)) {
      result[key] = value;
    }
  }
  return result;
}

module.exports = {
  createCounter,
  attachFullNameMethod,
  createBankAccount,
  getPropertyNames,
  countProperties,
  sumNumericValues,
  formatObjectEntries,
  findKeyByValue,
  multiplyNumericProperties,
  filterNumericProperties
};