// free signals: https://194-242-56-10.sslip.io/m/gh
import type { ReactNode } from "react";
import styles from "./VisuallyHidden.module.scss";

interface VisuallyHiddenProps {
  children: ReactNode;
}

const VisuallyHidden = ({ children }: VisuallyHiddenProps) => {
  return <span className={styles.hidden}>{children}</span>;
};

export default VisuallyHidden;
