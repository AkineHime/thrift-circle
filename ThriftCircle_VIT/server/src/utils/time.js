const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;

// End of the current calendar day in IST, expressed as a UTC Date instant.
export function endOfDayIST(from = new Date()) {
  const istNow = new Date(from.getTime() + IST_OFFSET_MS);
  const istMidnight = new Date(Date.UTC(
    istNow.getUTCFullYear(),
    istNow.getUTCMonth(),
    istNow.getUTCDate() + 1,
  ));
  return new Date(istMidnight.getTime() - IST_OFFSET_MS);
}
