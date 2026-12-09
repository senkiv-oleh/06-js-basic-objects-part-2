
/**
 * Task 6.1
 */
function createCounter(initialValue = 0) {
  return {
    value: initialValue,

    increment() {
      this.value++;
      return this.value;
    },

    decrement() {
      this.value--;
      return this.value;
    },

    reset() {
      this.value = initialValue;
      return this.value;
    }
  };
}

/**
 * Task 6.2
 */
function attachFullNameMethod(user) {
  user.getFullName = function() {
    return `${this.firstName} ${this.lastName}`;
  };

  return user;
}

/**
 * Task 6.3
 */
function createBankAccount(owner, initialBalance = 0) {
  return {
    owner: owner,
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

/**
 * Task 6.4
 */
function getPropertyNames(obj) {
  return Object.keys(obj);
}

/**
 * Task 6.5
 */
function countProperties(obj) {
  return Object.keys(obj).length;
}

/**
 * Task 6.6
 */
function sumNumericValues(obj) {
  let sum = 0;

  for (let key in obj) {
    if (typeof obj[key] === "number" && !Number.isNaN(obj[key])) {
      sum += obj[key];
    }
  }

  return sum;
}

/**
 * Task 6.7
 */
function formatObjectEntries(obj) {
  return Object.entries(obj).map(([key, value]) => `${key}: ${value}`);
}

/**
 * Task 6.8
 */
function findKeyByValue(obj, targetValue) {
  for (let key in obj) {
    if (obj[key] === targetValue) {
      return key;
    }
  }

  return null;
}

/**
 * Task 6.9
 */
function multiplyNumericProperties(obj, multiplier) {
  for (let key in obj) {
    if (typeof obj[key] === "number" && !Number.isNaN(obj[key])) {
      obj[key] *= multiplier;
    }
  }

  return obj;
}

/**
 * Task 6.10
 */
function filterNumericProperties(obj) {
  const result = {};

  for (let key in obj) {
    if (
      Object.prototype.hasOwnProperty.call(obj, key) &&
      typeof obj[key] === "number" &&
      !Number.isNaN(obj[key])
    ) {
      result[key] = obj[key];
    }
  }

  return result;
}

// Export functions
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
