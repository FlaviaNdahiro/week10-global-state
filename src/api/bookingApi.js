
export async function submitBooking(payload) {
  if (!payload || !payload.traveller || !payload.activities?.length) {
    throw new Error("Invalid booking information.");
  }

  const delay = Math.floor(500 + Math.random() * 1000);

  await new Promise((resolve) => setTimeout(resolve, delay));

  if (Math.random() < 0.2) {
    throw new Error(
      "The booking service is currently busy. Please try again."
    );
  }

  const reference = `RWX-${Math.random()
    .toString(36)
    .substring(2, 8)
    .toUpperCase()}`;

  return {
    reference,
    timestamp: new Date().toISOString(),
    ...payload,
  };
}
