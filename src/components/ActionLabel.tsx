import type { IconType } from "react-icons";

// Duplicate only the moving artwork. Screen readers get one stable label.
export default function ActionLabel({ children, icon: Icon, down = false }: {
  children: string; icon: IconType; down?: boolean;
}) {
  return <>
    <span className="action-label">
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
    <span aria-hidden="true" className={down ? "action-port down" : "action-port"}>
      <Icon /><Icon />
    </span>
  </>;
}
