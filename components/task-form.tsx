"use client";

import { useActionState } from "react";
import {
  createTaskAction,
  type TaskActionState,
} from "@/app/tasks/actions";
import type { TaskStatus } from "@/types/task";
import {
  TASK_DESCRIPTION_MAX_LENGTH,
  TASK_STATUSES,
  TASK_TITLE_MAX_LENGTH,
} from "@/types/task";

const initialState: TaskActionState = {};

type TaskFormAction = (
  previousState: TaskActionState,
  formData: FormData,
) => Promise<TaskActionState>;

type TaskFormProps = {
  action?: TaskFormAction;
  initialValues?: {
    title: string;
    description: string;
    status: TaskStatus;
  };
  submitLabel?: string;
};

export function TaskForm({
  action = createTaskAction,
  initialValues,
  submitLabel = "Save",
}: TaskFormProps) {
  const [state, formAction, pending] = useActionState(
    action,
    initialState,
  );

  return (
    <form action={formAction}>
      <div className="field">
        <label htmlFor="title">Title</label>
        <input
          aria-describedby={state.errors?.title ? "title-error" : undefined}
          aria-invalid={Boolean(state.errors?.title)}
          id="title"
          defaultValue={initialValues?.title}
          maxLength={TASK_TITLE_MAX_LENGTH}
          name="title"
          placeholder="例: APIテストを追加する"
          required
        />
        {state.errors?.title && (
          <p className="help" id="title-error" role="alert">
            {state.errors.title.join(" ")}
          </p>
        )}
      </div>
      <div className="field">
        <label htmlFor="description">Description</label>
        <textarea
          aria-describedby={state.errors?.description ? "description-error" : undefined}
          aria-invalid={Boolean(state.errors?.description)}
          id="description"
          defaultValue={initialValues?.description}
          maxLength={TASK_DESCRIPTION_MAX_LENGTH}
          name="description"
          rows={5}
        />
        {state.errors?.description && (
          <p className="help" id="description-error" role="alert">
            {state.errors.description.join(" ")}
          </p>
        )}
      </div>
      <div className="field">
        <label htmlFor="status">Status</label>
        <select
          aria-describedby={state.errors?.status ? "status-error" : undefined}
          aria-invalid={Boolean(state.errors?.status)}
          defaultValue={initialValues?.status ?? "TODO"}
          id="status"
          name="status"
        >
          {TASK_STATUSES.map((status) => (
            <option key={status} value={status}>{status}</option>
          ))}
        </select>
        {state.errors?.status && (
          <p className="help" id="status-error" role="alert">
            {state.errors.status.join(" ")}
          </p>
        )}
      </div>
      <button className="button" disabled={pending} type="submit">
        {pending ? "Saving..." : submitLabel}
      </button>
      {state.message && (
        <p aria-live="polite" className="help">
          {state.message}
        </p>
      )}
    </form>
  );
}
