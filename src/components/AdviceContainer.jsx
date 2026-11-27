import AdviceNumber from "./AdviceNumber";
import AdviceText from "./AdviceText";
import AdvicePatternDivider from "./AdvicePatternDivider";
import AdviceButton from "./AdviceButton";
import { useState } from "react";
import { useEffect } from "react";
import { use } from "react";

function AdviceContainer() {
  const [advice, setAdvice] = useState("");
  const [adviceNumber, setAdviceNumber] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function getAdvice() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("https://api.adviceslip.com/advice");

      if (!response.ok) {
        throw new Error("La solicitud falló");
      }

      const data = await response.json();
      setAdviceNumber(data.slip.id);
      setAdvice(data.slip.advice);
    } catch {
      setError("No se pudo cargar el consejo. Intenta de nuevo.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() =>{
    getAdvice();
  }, [])

  return (
    <article className="w-9/10 max-w-110 h-65 bg-Blue-900 rounded-xl p-6 flex flex-col align-center text-center gap-6 relative">
      <AdviceNumber number={adviceNumber} />
      <AdviceText
        text={advice} loading={loading} error={error}
      />
      <AdvicePatternDivider />
      <AdviceButton getAdvice={() => getAdvice} />
    </article>
  );
}

export default AdviceContainer;
