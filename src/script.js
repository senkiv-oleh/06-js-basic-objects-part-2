// 6.1 - Створення лічильника
function createCounter(initialValue = 0) {
  return {
    value: initialValue,

    increment() {
      return ++this.value;
    },

    decrement() {
      return --this.value;
    },

    reset() {
      this.value = initialValue;
      return this.value;
    }
  };
}

// 6.2 - Отримання повного імені
function attachFullNameMethod(user) {
  user.getFullName = function() {
    return `${this.firstName} ${this.lastName}`;
  };
  return user;
}

// 6.3 - Створення банківського рахунку
function createBankAccount(owner, initialBalance = 0) {
  return {
    owner: owner,
    balance: initialBalance,

    // Поповнення рахунку
    deposit(amount) {
      this.balance += amount;
      return this.balance;
    },

    // Зняття коштів
    withdraw(amount) {
      if (amount <= this.balance) {
        this.balance -= amount;
        return this.balance;
      }
      return "Insufficient funds";
    }
  };
}

// 6.4 - Отримання всіх ключів об'єкта
function getPropertyNames(obj) {
  return Object.keys(obj);
}

// 6.5 - Підрахунок властивостей
function countProperties(obj) {
  return Object.keys(obj).length;
}

// 6.6 - Сума числових значень
function sumNumericValues(obj) {
  let sum = 0;

  for (const value of Object.values(obj)) {
    // Перевіряємо, чи значення є числом і не NaN
    if (typeof value === "number" && !Number.isNaN(value)) {
      sum += value;
    }
  }

  return sum;
}

// 6.7 - Форматування ключів і значень
function formatObjectEntries(obj) {
  let result = [];

  for (const [key, value] of Object.entries(obj)) {
    result.push(`${key}: ${value}`);
  }

  return result;
}

// 6.8 - Пошук ключа за значенням
function findKeyByValue(obj, targetValue) {
  for (const key of Object.keys(obj)) {
    if (obj[key] === targetValue) {
      return key;
    }
  }

  return null;
}

// 6.9 - Множення числових властивостей
function multiplyNumericProperties(obj, multiplier) {
  for (const key in obj) {
    if (typeof obj[key] === "number" && !Number.isNaN(obj[key])) {
      obj[key] *= multiplier;
    }
  }

  return obj;
}

// 6.10 - Фільтрація числових властивостей
function filterNumericProperties(obj) {
  // Створюємо новий порожній об'єкт
  const result = {};

  for (const [key, value] of Object.entries(obj)) {
    if (typeof value === "number" && !Number.isNaN(value)) {
      result[key] = value;
    }
  }

  return result;
}

// Експорт функцій для автоматичних тестів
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
