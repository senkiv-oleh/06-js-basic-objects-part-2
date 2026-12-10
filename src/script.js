/**
 * Task 6.1: Об'єкт лічильника з методами increment, decrement, reset (через this)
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
 * Task 6.2: Додати до user метод getFullName() (через this)
 */
function attachFullNameMethod(user) {
  user.getFullName = function () {
    return `${this.firstName} ${this.lastName}`;
  };
  return user;
}

/**
 * Task 6.3: Об'єкт банківського рахунку з методами deposit і withdraw (через this)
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
 * Task 6.4: Масив ключів об'єкта через Object.keys()
 */
function getPropertyNames(obj) {
  return Object.keys(obj);
}

/**
 * Task 6.5: Кількість власних властивостей об'єкта
 */
function countProperties(obj) {
  return Object.keys(obj).length;
}

/**
 * Task 6.6: Сума всіх числових значень (без NaN)
 */
function sumNumericValues(obj) {
  let sum = 0;
  for (const value of Object.values(obj)) {
    if (typeof value === 'number' && !Number.isNaN(value)) {
      sum += value;
    }
  }
  return sum;
}

/**
 * Task 6.7: Масив рядків формату "key: value" через Object.entries()
 */
function formatObjectEntries(obj) {
  return Object.entries(obj).map(([key, value]) => `${key}: ${value}`);
}

/**
 * Task 6.8: Перший ключ, значення якого === targetValue, або null
 */
function findKeyByValue(obj, targetValue) {
  for (const key in obj) {
    if (obj[key] === targetValue) {
      return key;
    }
  }
  return null;
}

/**
 * Task 6.9: Помножити всі числові властивості (крім NaN) на multiplier через for...in
 */
function multiplyNumericProperties(obj, multiplier) {
  for (const key in obj) {
    if (typeof obj[key] === 'number' && !Number.isNaN(obj[key])) {
      obj[key] *= multiplier;
    }
  }
  return obj;
}

/**
 * Task 6.10: Новий об'єкт лише з числовими властивостями (без NaN)
 */
function filterNumericProperties(obj) {
  const result = {};
  for (const key in obj) {
    if (typeof obj[key] === 'number' && !Number.isNaN(obj[key])) {
      result[key] = obj[key];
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
