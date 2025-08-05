import React, { useEffect, useRef } from "react";
import styles from "./styles.module.css";

function ValueDisplay({ value }) {
  const prevValueRef = useRef();

  useEffect(() => {
    prevValueRef.current = value;
  }, [value]);

  const prevValue = prevValueRef.current;

  return (
    <div className={styles.wrapper}>
      <p className={styles.text}>
        <strong>Текущее значение:</strong> {value}
      </p>
      <p className={styles.text}>
        <strong>Предыдущее значение:</strong> {prevValue ?? "—"}
      </p>
    </div>
  );
}

export default ValueDisplay;
