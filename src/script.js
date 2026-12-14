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

function attachFullNameMethod(user) {
  user.getFullName = function () {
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
  return Object.values(obj).reduce((sum, value) => {
    return typeof value === "number" && !Number.isNaN(value)
      ? sum + value
      : sum;
  }, 0);
}

function formatObjectEntries(obj) {
  return Object.entries(obj).map(([key, value]) => `${key}: ${value}`);
}

function findKeyByValue(obj, targetValue) {
  return Object.keys(obj).find(key => obj[key] === targetValue) ?? null;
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
  return Object.fromEntries(
    Object.entries(obj).filter(
      ([key, value]) => typeof value === "number" && !Number.isNaN(value)
    )
  );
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