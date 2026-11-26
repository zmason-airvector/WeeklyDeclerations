import { DAY_META, SHIFT_META, dayDate, formatShort } from "../model";
import { SHIFT_WRAP, type DueShift } from "../shiftSchedule";

export function ShiftHandover({
  due,
  onExit,
  onOpen,
}: {
  due: DueShift;
  onExit: () => void;
  onOpen: () => void;
}) {
  const meta = SHIFT_META[due.shift];
  const wrap = SHIFT_WRAP[due.shift];
  const date = dayDate(due.weekStart, due.day);

  return (
    <div className="meeting-popup" role="dialog" aria-modal="true">
      <div className={`meeting-popup-card shift-theme-${due.shift}`}>
        <header className={`meeting-popup-banner shift-${due.shift}`}>
          <div className="meeting-popup-banner-top">
            <p className="kicker">Fin de quart / End of shift</p>
            <button type="button" className="meeting-popup-exit" onClick={onExit}>
              Quitter / Exit
            </button>
          </div>
          <h2>
            {meta.icon} {meta.fr} <small>{meta.en}</small>
          </h2>
          <p>
            {DAY_META[due.day].fr} / {DAY_META[due.day].en} · {formatShort(date, "fr-CA")} /{" "}
            {formatShort(date, "en-CA")}
            <br />
            Des formulaires de ce quart ne sont pas envoyés. Quittez pour ouvrir
            un autre quart ({wrap.label}).
            <br />
            This shift still has unsent forms. Exit to open another shift (
            {wrap.label}).
          </p>
        </header>
        <div className="meeting-popup-body">
          <button type="button" className="submit-btn" onClick={onOpen}>
            Ouvrir ce quart / Open this shift
          </button>
        </div>
      </div>
    </div>
  );
}
