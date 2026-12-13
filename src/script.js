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

function attachFullNameMethod(user) {
  user.getFullName = function() {
    return `${this.firstName} ${this.lastName}`;
  };
  return user;
}

function createBankAccount(owner, initialBalance = 0) {
  return {
    owner,
    balance: initialBalance,
    deposit(amount) {
      this.balance += amount;
      return this.balance;
    },
    withdraw(amount) {
      if (amount <= this.balance) {
        this.balance -= amount;
        return this.balance;
      }
      return "Insufficient funds";
    }
  };
}

function getPropertyNames(obj) {
  return Object.keys(obj);
}

function countProperties(obj) {
  return Object.keys(obj).length;
}

function sumNumericValues(obj) {
  let sum = 0;
  for (const val of Object.values(obj)) {
    if (typeof val === "number" && !Number.isNaN(val)) {
      sum += val;
    }
  }
  return sum;
}

function formatObjectEntries(obj) {
  return Object.entries(obj).map(([key, value]) => `${key}: ${value}`);
}

function findKeyByValue(obj, targetValue) {
  for (const [key, value] of Object.entries(obj)) {
    if (value === targetValue) {
      return key;
    }
  }
  return null;
}

function multiplyNumericProperties(obj, multiplier) {
  for (const key in obj) {
    if (typeof obj[key] === "number" && !Number.isNaN(obj[key])) {
      obj[key] *= multiplier;
    }
  }
  return obj;
}

function filterNumericProperties(obj) {
  const result = {};
  for (const [key, value] of Object.entries(obj)) {
    if (typeof value === "number" && !Number.isNaN(value)) {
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