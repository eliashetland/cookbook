import { Minus, Plus } from "lucide-react";

import { useEffect, useState } from "react";
import styles from "./Amount.module.css";

interface AmountProps {
  unit: string;
  quantity: number;
  callback: (val: number) => void;
}

export default function Amount({ unit, quantity, callback }: AmountProps) {
  const [currentQuantity, setCurrentQuantity] = useState<number>(quantity);

  useEffect(() => {
    setCurrentQuantity(quantity);
  }, [quantity]);

  return (
    <>
      <div className={styles.amountBox}>
        <span>Ingrediensene gir</span>
        <div className={styles.stepper}>
                <button
                  className={styles.button}
                  aria-label="Færre"
                  disabled={currentQuantity <= 0}
                  onClick={() => {
                    const newQuantity = currentQuantity - 1;
                    setCurrentQuantity(newQuantity);
                    callback(newQuantity);
                  }}
                >
                  <Minus size={18} />
                </button>
                <input
                  onChange={(e) => {
                    const newQuantity = parseFloat(e.target.value);
                    if (Number.isNaN(newQuantity)) {
                      setCurrentQuantity(0);
                      callback(0);
                    } else {
                      setCurrentQuantity(newQuantity);
                      callback(newQuantity);
                    }
                  }}
                  type="number"
                  value={currentQuantity.toString().replace(/^0+(?!\.|$)/, '')}
                  
                  className={styles.inputIng}
                />
                <button
                  className={styles.button}
                  onClick={() => {
                    const newQuantity = currentQuantity + 1;
                    setCurrentQuantity(newQuantity);
                    callback(newQuantity);
                  }}
                >
                  <Plus size={18} />
                </button>
        </div>
        <span>{unit}</span>
      </div>
    </>
  );
}
