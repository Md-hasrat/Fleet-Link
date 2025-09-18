
// export function estimatedRideDurationHours(fromPincode, toPincode) {
//   const from = parseInt(fromPincode, 10);
//   const to = parseInt(toPincode, 10);

//   if (isNaN(from) || isNaN(to)) {
//     throw new Error("Invalid pincodes for duration calculation");
//   }

//   return Math.abs(to - from) % 24;
// }

export function estimatedRideDurationHours(fromPincode, toPincode) {
  const from = parseInt(fromPincode, 10);
  const to = parseInt(toPincode, 10);

  if (isNaN(from) || isNaN(to)) {
    throw new Error("Invalid pincodes for duration calculation");
  }

  // Ensure duration is at least 1 hour
  return Math.max(1, Math.abs(to - from) % 24);
}

export function intervalsOverlap(aStart, aEnd, bStart, bEnd) {
  const startA = new Date(aStart).getTime();
  const endA = new Date(aEnd).getTime();
  const startB = new Date(bStart).getTime();
  const endB = new Date(bEnd).getTime();

  if (isNaN(startA) || isNaN(endA) || isNaN(startB) || isNaN(endB)) {
    throw new Error("Invalid date(s) provided for interval check");
  }

  return startA < endB && startB < endA;
}
