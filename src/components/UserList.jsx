import React from "react";
import UserCard from "./UserCard";

function UserList({ users, onToggleRoutine, onDeleteRoutine, calculateProgress }) {
  return (
    <div className="users-grid">
      {users.map(user => (
        <UserCard
          key={user.id}
          user={user}
          onToggleRoutine={onToggleRoutine}
          onDeleteRoutine={onDeleteRoutine}
          calculateProgress={calculateProgress}
        />
      ))}
    </div>
  );
}

export default UserList;
