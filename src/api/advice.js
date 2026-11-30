export async function fetchAdvice() {
  const response = await fetch("https://api.adviceslip.com/advice");

  if (!response.ok) {
    throw new Error("La solicitud falló");
  }

  const data = await response.json();
  return data.slip;
}
