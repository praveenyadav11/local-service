export const PRICING_TYPES = [
  { value: "hourly", title: "Fixed hourly rate", text: "Tutoring, cleaning and similar work" },
  { value: "visit_quote", title: "Visit charge + quote", text: "You inspect the job, then quote the final price" },
  { value: "on_request", title: "Price on request", text: "Agree the price with the customer by phone" },
];

export const priceLabel = (p) => {
  const type = p?.pricingType || "hourly";

  if (type === "visit_quote") {
    const v = p.visitCharge || 0;
    return {
      type,
      kicker: v > 0 ? "Visit charge" : "Pricing",
      main: v > 0 ? `₹${v}` : "Quote after visit",
      unit: "",
      sub: "Final price after inspection",
      short: v > 0 ? `₹${v} visit` : "Quote",
      payNote: "The provider quotes the final price after inspecting the work. You pay after the work.",
    };
  }

  if (type === "on_request") {
    return {
      type,
      kicker: "Pricing",
      main: "On request",
      unit: "",
      sub: "Agreed after you connect",
      short: "On request",
      payNote: "Agree the price with the provider once they confirm. You pay after the work.",
    };
  }

  return {
    type: "hourly",
    kicker: "Starting at",
    main: `₹${p?.hourlyRate ?? 0}`,
    unit: "/hr",
    sub: "",
    short: `₹${p?.hourlyRate ?? 0}/hr`,
    payNote: "You pay after the provider confirms your request.",
  };
};

// What a customer owes for one booking
export const bookingAmount = (booking, provider) => {
  if (booking.finalAmount) {
    return { amount: booking.finalAmount, text: `₹${booking.finalAmount}`, ready: true };
  }
  if (!provider) return null;
  const type = provider.pricingType || "hourly";
  if (type === "hourly") {
    return { amount: provider.hourlyRate, text: `₹${provider.hourlyRate} (1 hour)`, ready: true };
  }
  if (type === "visit_quote") {
    return {
      text: `Visit charge ₹${provider.visitCharge || 0}. Final price after inspection`,
      ready: false,
    };
  }
  return { text: "Price agreed with the provider", ready: false };
};