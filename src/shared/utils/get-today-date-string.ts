export function getTodayDateString(now = new Date()) {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

export function getTodayDateStringAtOffset(timezoneOffset: number) {
  return new Date(Date.now() - timezoneOffset * 60_000)
    .toISOString()
    .slice(0, 10);
}
