/**
 * Task 6.1: Create a counter object with methods that use this.
 * @param {number} [initialValue=0]
 * @returns {Object}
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
 * Task 6.2: Attach a method that returns the user's full name using this.
 * @param {Object} user
 * @returns {Object}
 */
function attachFullNameMethod(user) {
  user.getFullName = function () {
    return `${this.firstName} ${this.lastName}`;
  };

  return user;
}

/**
 * Task 6.3: Create a bank account object with deposit and withdraw methods.
 * @param {string} owner
 * @param {number} [initialBalance=0]
 * @returns {Object}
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
      if (amount <= this.balance) {
        this.balance -= amount;
        return this.balance;
      }

      return 'Insufficient funds';
    }
  };
}

/**
 * Task 6.4: Return all own enumerable property names of an object.
 * @param {Object} obj
 * @returns {string[]}
 */
function getPropertyNames(obj) {
  return Object.keys(obj);
}

/**
 * Task 6.5: Count an object's own enumerable properties.
 * @param {Object} obj
 * @returns {number}
 */
function countProperties(obj) {
  return Object.keys(obj).length;
}

/**
 * Task 6.6: Sum numeric, non-NaN values from the object.
 * @param {Object} obj
 * @returns {number}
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
 * Task 6.7: Format each object entry as "key: value".
 * @param {Object} obj
 * @returns {string[]}
 */
function formatObjectEntries(obj) {
  return Object.entries(obj).map(([key, value]) => `${key}: ${value}`);
}

/**
 * Task 6.8: Return the first key whose value strictly equals targetValue.
 * @param {Object} obj
 * @param {*} targetValue
 * @returns {string|null}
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
 * Task 6.9: Multiply numeric, non-NaN properties in place using for...in.
 * @param {Object} obj
 * @param {number} multiplier
 * @returns {Object}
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
 * Task 6.10: Return a new object containing only numeric, non-NaN properties.
 * @param {Object} obj
 * @returns {Object}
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
