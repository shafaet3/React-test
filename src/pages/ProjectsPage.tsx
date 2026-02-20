import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { useProjects } from "@/hooks/useProjects";
import { useAppState } from "@/state/AppStateContext";
import { Card } from "@/components/ui/Card";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { DataState } from "@/components/ui/DataState";
import { updateProjectStatus } from "@/api/projects";

export function ProjectsPage() {
  const { state, dispatch } = useAppState();
  const { loading, error, reload } = useProjects();

  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [updateError, setUpdateError] = useState<string>("");

  async function handleToggleStatus(id: string, currentStatus: "active" | "draft") {
    setUpdatingId(id);
    setUpdateError("");

    const newStatus = currentStatus === "active" ? "draft" : "active";

    try {
      const updatedProject = await updateProjectStatus(id, newStatus);

      dispatch({
        type: "update_project_status",
        payload: { id: updatedProject.id, status: updatedProject.status }
      });
    } catch (err) {
      setUpdateError((err as Error).message);
    } finally {
      setUpdatingId(null);
    }
  }

  return (
    <section>
      <div className="projects-header">
        <h2>Projects</h2>
        <Button variant="secondary" onClick={() => void reload()}>
          Refresh
        </Button>
      </div>

      <DataState
        loading={loading}
        error={error}
        isEmpty={!loading && !error && state.projects.length === 0}
      >
        <ul className="project-list" aria-label="project-list">
          {state.projects.map((project) => (
            <li key={project.id}>
              <Card title={project.name}>
                <p>Owner: {project.owner}</p>
                <StatusBadge status={project.status} />

                <div style={{ marginTop: "10px" }}>
                  <Button
                    variant="primary"
                    onClick={() => handleToggleStatus(project.id, project.status)}
                    disabled={updatingId === project.id}
                  >
                    {updatingId === project.id
                      ? "Updating..."
                      : `Set ${project.status === "active" ? "Draft" : "Active"}`}
                  </Button>
                </div>
              </Card>
            </li>
          ))}
        </ul>

        {updateError && (
          <p role="alert" style={{ marginTop: "12px", color: "red" }}>
            {updateError}
          </p>
        )}
      </DataState>
    </section>
  );
}