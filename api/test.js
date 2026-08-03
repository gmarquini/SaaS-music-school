const arr = [];

Array.prototype.last = function () {
  return this.length === 0 ? -1 : this[this.length - 1];
};

console.log(arr.last());
