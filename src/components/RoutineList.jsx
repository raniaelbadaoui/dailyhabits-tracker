import React from "react";
import RoutineCard from "./RoutineCard";

function RoutineList({ user, onToggleRoutine, onDeleteRoutine }) {
  return (
    <div className="routines-list">
      {user.routines.map(routine => (
        <RoutineCard
          key={routine.id}
          userId={user.id}
          routine={routine}
          onToggleRoutine={onToggleRoutine}
          onDeleteRoutine={onDeleteRoutine}
        />
      ))}
    </div>
  );
}

export default RoutineList;
