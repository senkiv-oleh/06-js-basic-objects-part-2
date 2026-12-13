function isValidNumber(value) {
  return typeof value === 'number' && !Number.isNaN(value);
}

/**
 * Task 6.1: Create and return a stateful counter object with `value`,
 * `increment()`, `decrement()`, and `reset()` methods using `this`.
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
 * Task 6.2: Attach a `getFullName()` method to `user` that uses `this`
 * to return `"firstName lastName"`, and return the updated `user` object.
 * @param {Object} user
 * @returns {Object}
 */
function attachFullNameMethod(user) {
  if (!user || typeof user !== 'object') {
    return user;
  }

  user.getFullName = function getFullName() {
    return `${this.firstName} ${this.lastName}`;
  };

  return user;
}

/**
 * Task 6.3: Create a bank account object with `owner`, `balance`,
 * `deposit(amount)`, and `withdraw(amount)` methods using `this`.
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
      if (amount > this.balance) {
        return 'Insufficient funds';
      }

      this.balance -= amount;
      return this.balance;
    }
  };
}

/**
 * Task 6.4: Return an array of all own enumerable property names of `sourceObject`.
 * @param {Object} sourceObject
 * @returns {string[]}
 */
function getPropertyNames(sourceObject) {
  if (!sourceObject || typeof sourceObject !== 'object') {
    return [];
  }

  return Object.keys(sourceObject);
}

/**
 * Task 6.5: Return the count of own enumerable properties in `sourceObject`.
 * @param {Object} sourceObject
 * @returns {number}
 */
function countProperties(sourceObject) {
  return getPropertyNames(sourceObject).length;
}

/**
 * Task 6.6: Sum all valid numeric property values in `sourceObject`,
 * returning 0 when no numeric values exist.
 * @param {Object} sourceObject
 * @returns {number}
 */
function sumNumericValues(sourceObject) {
  if (!sourceObject || typeof sourceObject !== 'object') {
    return 0;
  }

  return Object.values(sourceObject)
    .filter(isValidNumber)
    .reduce((total, currentNumber) => total + currentNumber, 0);
}

/**
 * Task 6.7: Transform key-value pairs of `sourceObject` into `"key: value"` strings.
 * @param {Object} sourceObject
 * @returns {string[]}
 */
function formatObjectEntries(sourceObject) {
  if (!sourceObject || typeof sourceObject !== 'object') {
    return [];
  }

  return Object.entries(sourceObject).map(([key, value]) => `${key}: ${value}`);
}

/**
 * Task 6.8: Find and return the first key in `sourceObject` whose value strictly
 * equals `targetValue`, or `null` if not found.
 * @param {Object} sourceObject
 * @param {*} targetValue
 * @returns {string|null}
 */
function findKeyByValue(sourceObject, targetValue) {
  if (!sourceObject || typeof sourceObject !== 'object') {
    return null;
  }

  const matchingEntry = Object.entries(sourceObject).find(
    ([, value]) => value === targetValue
  );

  return matchingEntry?.[0] ?? null;
}

/**
 * Task 6.9: Multiply all valid numeric properties of `targetObject` in place
 * by `multiplier` using `for...in`, and return `targetObject`.
 * @param {Object} targetObject
 * @param {number} multiplier
 * @returns {Object}
 */
function multiplyNumericProperties(targetObject, multiplier) {
  if (!targetObject || typeof targetObject !== 'object') {
    return targetObject;
  }

  for (const key in targetObject) {
    if (Object.hasOwn(targetObject, key) && isValidNumber(targetObject[key])) {
      targetObject[key] *= multiplier;
    }
  }

  return targetObject;
}

/**
 * Task 6.10: Return a new object containing only the valid numeric properties
 * from `sourceObject` without mutating the original object.
 * @param {Object} sourceObject
 * @returns {Object}
 */
function filterNumericProperties(sourceObject) {
  if (!sourceObject || typeof sourceObject !== 'object') {
    return {};
  }

  const numericEntries = Object.entries(sourceObject).filter(([, value]) =>
    isValidNumber(value)
  );

  return Object.fromEntries(numericEntries);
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
