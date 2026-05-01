export function formatRuntime(minutes: number): string {
  if (!minutes) return "";
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours} h ${mins} min`;
}

export function getRatingClass(rating: number) {
  if (rating >= 9.0) return "rating-excellent";
  if (rating >= 7.0) return "rating-good";
  if (rating >= 6.0) return "rating-average";
  if (rating >= 5.0) return "rating-below-average";
  return "rating-poor";
}

export function getNumberWithOneDecimal(num: number): number {
  return Math.round(num * 10) / 10;
}

export function toCapitalized(item: string): string {
  return item.charAt(0).toUpperCase() + item.slice(1).toLowerCase();
}

export function formatMovieBudget(budget: string | null | undefined): string {
  let budgetNumber: number | null = null;

  if (typeof budget === "string") {
    const cleanedString = budget.trim();
    const parsedNumber = parseFloat(cleanedString);
    if (!isNaN(parsedNumber)) {
      budgetNumber = parsedNumber;
    }
  }

  if (
    budgetNumber === null ||
    budgetNumber === undefined ||
    isNaN(budgetNumber) ||
    budgetNumber < 0
  ) {
    return " --- ";
  }
  const formatter = new Intl.NumberFormat("ru-RU", {
    style: "decimal",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
  let formattedBudget = formatter.format(budgetNumber);

  return `${formattedBudget} $`;
}
