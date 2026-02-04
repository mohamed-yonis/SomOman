import Request from "../models/Request.js";
import ApiError from "../utils/ApiError.js";

/**
 * Check if a given date + time slot still has capacity.
 * Only requests with paymentStatus = 'paid' OR status = 'confirmed' are counted.
 */
const ensureTimeSlotAvailable = async (preferredDate, preferredTime) => {
  const date = new Date(preferredDate);
  if (Number.isNaN(date.getTime())) {
    throw new ApiError(400, "Invalid preferredDate");
  }

  const startOfDay = new Date(date);
  startOfDay.setHours(0, 0, 0, 0);
  const endOfDay = new Date(date);
  endOfDay.setHours(23, 59, 59, 999);

  const count = await Request.countDocuments({
    preferredDate: { $gte: startOfDay, $lte: endOfDay },
    preferredTime,
    $or: [{ paymentStatus: "paid" }, { status: "confirmed" }],
  });

  const MAX_PER_SLOT = 10;
  if (count >= MAX_PER_SLOT) {
    throw new ApiError(
      400,
      "This time slot is full. Please choose another available time."
    );
  }
};

export { ensureTimeSlotAvailable };
