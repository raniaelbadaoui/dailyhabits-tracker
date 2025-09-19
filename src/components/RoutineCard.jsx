import React from "react";

function RoutineCard({ userId, routine, onToggleRoutine, onDeleteRoutine }) {
  return (
    <div className="routine-item">
      {/* Routine name */}
      <div
        className={`routine-name ${routine.completed ? "completed" : ""}`}
        style={{ cursor: "pointer" }}
      >
        {routine.name}
      </div>

      {/* Buttons */}
      <div className="routine-buttons">
        {/* Fait / Annuler button */}
        {!routine.completed ? (
          <button
            className="button-done"
            onClick={() => onToggleRoutine(userId, routine.id)}
          >
            Fait
          </button>
        ) : (
          <button
            className="button-cancel"
            onClick={() => onToggleRoutine(userId, routine.id)}
          >
            Annuler
          </button>
        )}

        {/* Supprimer button */}
        <button
          className="button-delete"
          onClick={() => onDeleteRoutine(userId, routine.id)}
        >
          Supprimer
        </button>
      </div>
    </div>
  );
}

export default RoutineCard;
