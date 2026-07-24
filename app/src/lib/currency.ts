export async function getJpyToUsdRate(): Promise<number | null> {
  try {
    const res = await fetch("https://api.frankfurter.app/latest?from=JPY&to=USD", {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data.rates?.USD ?? null;
  } catch {
    return null;
  }
}
