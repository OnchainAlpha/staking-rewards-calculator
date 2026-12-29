// Fixed principal, no reinvestment. Rate and commission use percentage points.
function stakingRewards(stake, rate, commission, days) {
  if (
    ![stake, rate, commission].every(Number.isFinite) ||
    stake <= 0 ||
    rate < 0 ||
    commission < 0 ||
    commission > 100 ||
    !Number.isSafeInteger(days) ||
    days < 1
  )
    throw new RangeError(
      "Use positive stake and whole days, a nonnegative annual rate and 0–100% commission.",
    );
  const gross = stake * (rate / 100) * (days / 365);
  if (!Number.isFinite(gross)) throw new RangeError("Use smaller values.");
  const validator = gross * (commission / 100);
  const net = gross - validator;
  return { gross, validator, net, periodReturn: net / stake };
}

if (typeof module !== "undefined") module.exports = { stakingRewards };
