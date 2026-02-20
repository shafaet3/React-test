import { withDelay } from "@/api/httpClient";

export type Project = {
  id: string;
  name: string;
  owner: string;
  status: "active" | "draft";
};

let MOCK_PROJECTS: Project[] = [
  { id: "p-001", name: "Alpha Platform", owner: "A. Khan", status: "active" },
  { id: "p-002", name: "Billing Revamp", owner: "M. Chan", status: "draft" },
  { id: "p-003", name: "Mobile Migration", owner: "S. Patel", status: "active" }
];

export function fetchProjects(): Promise<Project[]> {
  return withDelay(() => [...MOCK_PROJECTS], 800);
}

export function fetchProjectById(id: string): Promise<Project | null> {
  return withDelay(() => {
    return MOCK_PROJECTS.find((p) => p.id === id) ?? null;
  }, 700);
}

export function updateProjectStatus(
  id: string,
  status: "active" | "draft"
): Promise<Project> {
  return withDelay(() => {
    // Simulated failure path
    if (id === "p-002") {
      throw new Error("Simulated network failure while updating project.");
    }

    const project = MOCK_PROJECTS.find((p) => p.id === id);
    if (!project) {
      throw new Error("Project not found.");
    }

    project.status = status;
    return project;
  }, 900);
}