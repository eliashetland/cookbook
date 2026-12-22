import {
  ArrowDownAZ,
  ArrowDownZA,
  CalendarArrowDown,
  CalendarArrowUp,
  Check,
  TrendingDown,
  TrendingUp,
  X,
} from "lucide-react";
import { SortBy } from "../../../Model/SortBy";
import styles from "./FilterModal.module.css";

interface FilterModalProps {
  onClose: (sortBy: SortBy) => void;
  lastSortBy: SortBy;
}

// The order matches the SortBy enum
export const sortOptions = [
  { label: "Nyeste først", Icon: CalendarArrowDown },
  { label: "Eldste først", Icon: CalendarArrowUp },
  { label: "Mest populær", Icon: TrendingUp },
  { label: "Minst populær", Icon: TrendingDown },
  { label: "A-Å", Icon: ArrowDownAZ },
  { label: "Å-A", Icon: ArrowDownZA },
];

export default function FilterModal({ onClose, lastSortBy }: FilterModalProps) {
  return (
    <div
      className={styles.body}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose(lastSortBy);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") onClose(lastSortBy);
      }}
    >
      <div className={styles.modal} role="dialog" aria-modal="true" aria-labelledby="sortTitle">
        <div className={styles.top}>
          <h2 id="sortTitle">Sorter etter</h2>
          <button type="button" onClick={() => onClose(lastSortBy)} aria-label="Lukk">
            <X size={18} />
          </button>
        </div>
        {sortOptions.map(({ label, Icon }, index) => (
          <button
            key={label}
            type="button"
            className={styles.option}
            aria-pressed={lastSortBy === index}
            autoFocus={lastSortBy === index}
            onClick={() => onClose(index as SortBy)}
          >
            <Icon size={18} />
            <span>{label}</span>
            {lastSortBy === index && <Check size={18} />}
          </button>
        ))}
      </div>
    </div>
  );
}
