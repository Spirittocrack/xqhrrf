// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import styles from "./FloatingRefreshButton.module.scss";

interface FloatingRefreshButtonProps {
  fetching: boolean;
  onClick: () => void;
  label?: string;
}

const FloatingRefreshButton = ({
  fetching,
  onClick,
  label = "Refresh opportunities",
}: FloatingRefreshButtonProps) => {
  return (
    <button
      className={styles.fab}
      onClick={() => {
        if (!fetching) onClick();
      }}
      aria-disabled={fetching}
      aria-label={label}
    >
      <span className={fetching ? styles.spinning : ""} aria-hidden="true">
        ↻
      </span>
    </button>
  );
};

export default FloatingRefreshButton;
