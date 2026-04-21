import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { UserProvider } from "@/context/UserContext";
import { ProjectProvider } from "@/context/ProjectContext";
import NotFound from "@/pages/not-found";
import Landing from "@/pages/Landing";
import Platform from "@/pages/Platform";
import Solutions from "@/pages/Solutions";
import Pricing from "@/pages/Pricing";
import Resources from "@/pages/Resources";
import CommandCenter from "@/pages/CommandCenter";
import CampaignsPage from "@/pages/CampaignsPage";
import AssetsPage from "@/pages/AssetsPage";
import LibraryPage from "@/pages/LibraryPage";
import AnalyticsPage from "@/pages/AnalyticsPage";
import SettingsPage from "@/pages/SettingsPage";
import ProjectsPage from "@/pages/ProjectsPage";
import Login from "@/pages/Login";
import Signup from "@/pages/Signup";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Landing} />
      <Route path="/platform" component={Platform} />
      <Route path="/solutions" component={Solutions} />
      <Route path="/pricing" component={Pricing} />
      <Route path="/resources" component={Resources} />
      <Route path="/dashboard" component={CommandCenter} />
      <Route path="/campaigns" component={CampaignsPage} />
      <Route path="/assets" component={AssetsPage} />
      <Route path="/library" component={LibraryPage} />
      <Route path="/analytics" component={AnalyticsPage} />
      <Route path="/projects" component={ProjectsPage} />
      <Route path="/settings" component={SettingsPage} />
      <Route path="/login" component={Login} />
      <Route path="/signup" component={Signup} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <UserProvider>
        <ProjectProvider>
          <TooltipProvider>
            <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
              <Router />
            </WouterRouter>
            <Toaster />
          </TooltipProvider>
        </ProjectProvider>
      </UserProvider>
    </QueryClientProvider>
  );
}

export default App;
