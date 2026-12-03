import { useEffect, useState } from "react";
import { fetchAdvice } from "../api/advice";
import AdviceNumber from "./AdviceNumber";
import AdviceText from "./AdviceText";
import AdvicePatternDivider from "./AdvicePatternDivider";
import AdviceButton from "./AdviceButton";

function AdviceContainer() {
  const [advice, setAdvice] = useState("");
  const [adviceNumber, setAdviceNumber] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function getAdvice() {
    setLoading(true);
    setError("");

    try {
      const slip = await fetchAdvice();
      setAdviceNumber(slip.id);
      setAdvice(slip.advice);
    } catch {
      setError("No se pudo cargar el consejo. Intenta de nuevo.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getAdvice();
  }, []);

  return (
    <article className="w-9/10 max-w-110 min-h-20 bg-Blue-900 rounded-xl px-6 pt-6 pb-14 flex flex-col align-center text-center gap-6 relative">
      <AdviceNumber number={adviceNumber} />
      <AdviceText text={advice} loading={loading} error={error} />
      <AdvicePatternDivider />
      <AdviceButton onClick={getAdvice} />
    </article>
  );
}

export default AdviceContainer;
