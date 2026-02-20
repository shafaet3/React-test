import {
  createContext,
  Dispatch,
  PropsWithChildren,
  useContext,
  useMemo,
  useReducer
} from "react";
import { Project } from "@/api/projects";

type AppState = {
  sidebarOpen: boolean;
  projects: Project[];
};

type AppAction =
  | { type: "toggle_sidebar" }
  | { type: "set_projects"; payload: Project[] }
  | { type: "update_project_status"; payload: { id: string; status: "active" | "draft" } };

type AppStateContextValue = {
  state: AppState;
  dispatch: Dispatch<AppAction>;
};

const initialState: AppState = {
  sidebarOpen: true,
  projects: []
};

function appStateReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case "toggle_sidebar":
      return { ...state, sidebarOpen: !state.sidebarOpen };

    case "set_projects":
      return { ...state, projects: action.payload };

    case "update_project_status":
      return {
        ...state,
        projects: state.projects.map((project) =>
          project.id === action.payload.id
            ? { ...project, status: action.payload.status }
            : project
        )
      };

    default:
      return state;
  }
}

const AppStateContext = createContext<AppStateContextValue | undefined>(undefined);

export function AppStateProvider({ children }: PropsWithChildren) {
  const [state, dispatch] = useReducer(appStateReducer, initialState);

  const value = useMemo(() => ({ state, dispatch }), [state]);

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState(): AppStateContextValue {
  const context = useContext(AppStateContext);
  if (!context) {
    throw new Error("useAppState must be used within AppStateProvider");
  }
  return context;
}