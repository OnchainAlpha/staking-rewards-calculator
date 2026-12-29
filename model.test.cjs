const test = require("node:test");
const assert = require("node:assert/strict");
const { stakingRewards } = require("./model.js");

test("commission is paid only on rewards", () => {
  const r = stakingRewards(1000, 8, 10, 365);
  assert.deepEqual(r, { gross: 80, validator: 8, net: 72, periodReturn: 0.072 });
});
test("day count scales simple rewards without reinvestment", () => {
  const year = stakingRewards(2000, 7, 10, 365);
  const twoYears = stakingRewards(2000, 7, 10, 730);
  assert.equal(twoYears.net, 2 * year.net);
  assert.equal(year.net + year.validator, year.gross);
});
test("zero rates and full commission leave no reward", () => {
  assert.equal(stakingRewards(100, 0, 10, 365).net, 0);
  assert.equal(stakingRewards(100, 8, 100, 100).net, 0);
});
test("invalid inputs fail", () => {
  for (const args of [
    [0, 3, 5, 20],
    [100, -1, 2, 10],
    [100, 5, 101, 20],
    [100, 4, 0, 0],
    [100, 4, 0, 1.5],
  ])
    assert.throws(() => stakingRewards(...args));
});
