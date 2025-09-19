import React from "react";
import RoutineList from "./RoutineList";

function UserCard({ user, onToggleRoutine, onDeleteRoutine, calculateProgress }) {
  return (
    <div className="user-card">
      <div className="user-header">
        <div className="user-avatar">
          <img src={user.avatar} alt={user.name} />
        </div>
        <div className="user-name">{user.name}</div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: calculateProgress(user) + "%" }}></div>
        </div>
      </div>
      <RoutineList user={user} onToggleRoutine={onToggleRoutine} onDeleteRoutine={onDeleteRoutine} />
    </div>
  );
}

export default UserCard;
