import type { TreasuryMovement } from "@/types/domain";
import { Icon } from "@/components/ui/icon";

const eur = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 2,
});

export function MovementList({ movements }: { movements: TreasuryMovement[] }) {
  return (
    <ul className="movement-list">
      {movements.map((movement) => (
        <li key={movement.id}>
          <span className={`movement-icon movement-icon--${movement.type}`}>
            <Icon
              name={movement.type === "income" ? "arrow-down-right" : "arrow-up-right"}
              size={18}
            />
          </span>
          <span className="movement-copy">
            <strong>{movement.concept}</strong>
            <span>
              {movement.category} · {movement.dateLabel}
            </span>
          </span>
          <strong className={movement.type === "income" ? "amount-positive" : "amount-negative"}>
            {movement.type === "income" ? "+" : "−"}
            {eur.format(movement.amount)}
          </strong>
        </li>
      ))}
    </ul>
  );
}
