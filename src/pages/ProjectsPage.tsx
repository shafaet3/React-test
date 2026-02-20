import { Button } from "@/components/ui/Button";
import { useProjects } from "@/hooks/useProjects";
import { useAppState } from "@/state/AppStateContext";
import { Card } from "@/components/ui/Card";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { DataState } from "@/components/ui/DataState";

export function ProjectsPage() {
  const { state } = useAppState();
  const { loading, error, reload } = useProjects();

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
              </Card>
            </li>
          ))}
        </ul>
      </DataState>
    </section>
  );
}