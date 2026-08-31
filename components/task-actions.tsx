"use client";

import { useActionState } from "react";
import {
  changeTaskStatusAction,
  deleteTaskAction,
  type TaskActionState,
} from "@/app/tasks/actions";
import { TASK_STATUSES, type TaskStatus } from "@/types/task";

const initialState: TaskActionState = {};

type TaskActionsProps = {
  taskId: number;
  taskTitle: string;
  currentStatus: TaskStatus;
};

export function TaskActions({ taskId, taskTitle, currentStatus }: TaskActionsProps) {
  const changeStatus = changeTaskStatusAction.bind(null, taskId);
  const removeTask = deleteTaskAction.bind(null, taskId);
  const [statusState, statusAction, statusPending] = useActionState(
    changeStatus,
    initialState,
  );
  const [deleteState, deleteAction, deletePending] = useActionState(
    removeTask,
    initialState,
  );

  return (
    <div className="task-actions">
      <form action={statusAction} className="status-form">
        <label className="sr-only" htmlFor={`status-${taskId}`}>
          {`「${taskTitle}」のステータス`}
        </label>
        <select
          defaultValue={currentStatus}
          disabled={statusPending || deletePending}
          id={`status-${taskId}`}
          name="status"
        >
          {TASK_STATUSES.map((status) => (
            <option key={status} value={status}>{status}</option>
          ))}
        </select>
        <button className="button secondary" disabled={statusPending || deletePending} type="submit">
          {statusPending ? "Updating..." : "Change status"}
        </button>
      </form>
      <form
        action={deleteAction}
        onSubmit={(event) => {
          if (!window.confirm("このタスクを削除しますか？")) {
            event.preventDefault();
          }
        }}
      >
        <button className="button danger" disabled={deletePending || statusPending} type="submit">
          {deletePending ? "Deleting..." : "Delete"}
        </button>
      </form>
      {(statusState.message || deleteState.message) && (
        <p aria-live="polite" className="help task-action-message">
          {statusState.message ?? deleteState.message}
        </p>
      )}
    </div>
  );
}
