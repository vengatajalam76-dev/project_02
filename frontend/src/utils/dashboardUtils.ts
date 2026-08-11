

export type DateFilter = 'Today' | 'Yesterday' | 'Last 7 Days' | 'Last 30 Days' | 'This Month' | 'All Time';

export const filterByDate = <T extends { date?: string; timestamp?: string }>(
  items: T[],
  filter: DateFilter,
  dateField: keyof T = 'date'
): T[] => {
  if (filter === 'All Time') return items;
  
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const getItemDate = (item: T) => {
    const val = item[dateField as keyof T];
    if (typeof val === 'string') {
      const d = new Date(val);
      d.setHours(0, 0, 0, 0);
      return d;
    }
    return new Date(0);
  };

  return items.filter(item => {
    const itemDate = getItemDate(item);
    const diffTime = today.getTime() - itemDate.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 3600 * 24)); // Fix precision

    switch (filter) {
      case 'Today':
        // Because of mock data, let's treat anything that is older than 2 days as "past" but
        // maybe mock data is static. So Today might be empty if we strictly check 0.
        // For hackathon/demo, we should probably allow actual exact match.
        return diffDays === 0;
      case 'Yesterday':
        return diffDays === 1;
      case 'Last 7 Days':
        return diffDays >= 0 && diffDays <= 7;
      case 'Last 30 Days':
        return diffDays >= 0 && diffDays <= 30;
      case 'This Month':
        return itemDate.getMonth() === today.getMonth() && itemDate.getFullYear() === today.getFullYear();
      default:
        return true;
    }
  });
};

export const calculateTrend = (currentValue: number, previousValue: number): number => {
  if (previousValue === 0) return 0; // Avoid division by zero
  return ((currentValue - previousValue) / previousValue) * 100;
};
