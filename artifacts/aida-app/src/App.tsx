import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { UserProvider } from "@/context/UserContext";
import { BrandProvider } from "@/context/BrandContext";
import NotFound from "@/pages/not-found";
import Landing from "@/pages/Landing";
import Platform from "@/pages/Platform";
import Solutions from "@/pages/Solutions";
import Pricing from "@/pages/Pricing";
import Resources from "@/pages/Resources";
import CommandCenter from "@/pages/CommandCenter";
import LaunchpadPage from "@/pages/LaunchpadPage";
import BrandsPage from "@/pages/BrandsPage";
import AnalyticsPage from "@/pages/AnalyticsPage";
import ActivityPage from "@/pages/ActivityPage";
import SettingsPage from "@/pages/SettingsPage";
import HistoryPage from "@/pages/HistoryPage";
import DealsPage from "@/pages/DealsPage";
import NurturePage from "@/pages/NurturePage";
import CallsPage from "@/pages/CallsPage";
import AssetsPage from "@/pages/AssetsPage";
import PlanPage from "@/pages/PlanPage";
import OpportunitiesPage from "@/pages/OpportunitiesPage";
import AcquisitionPage from "@/pages/AcquisitionPage";
import EnterpriseAccountsPage from "@/pages/EnterpriseAccountsPage";
import AccountIntelligencePage from "@/pages/AccountIntelligencePage";
import ProjectsPage from "@/pages/ProjectsPage";
import BrandLabPage from "@/pages/BrandLabPage";
import CampaignBuilderPage from "@/pages/CampaignBuilderPage";
import CampaignsPage from "@/pages/CampaignsPage";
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
      <Route path="/dashboard" component={LaunchpadPage} />
      <Route path="/maas-overview" component={CommandCenter} />
      <Route path="/brands" component={BrandsPage} />
      <Route path="/deals" component={DealsPage} />
      <Route path="/nurture" component={NurturePage} />
      <Route path="/calls" component={CallsPage} />
      <Route path="/assets" component={AssetsPage} />
      <Route path="/plan" component={PlanPage} />
      <Route path="/plan/opportunities" component={OpportunitiesPage} />
      <Route path="/plan/acquisition" component={AcquisitionPage} />
      <Route path="/accounts" component={EnterpriseAccountsPage} />
      <Route path="/accounts/:company" component={AccountIntelligencePage} />
      <Route path="/projects" component={ProjectsPage} />
      <Route path="/brand-lab" component={BrandLabPage} />
      <Route path="/campaign-builder" component={CampaignBuilderPage} />
      <Route path="/campaigns" component={CampaignsPage} />
      <Route path="/history" component={HistoryPage} />
      <Route path="/analytics" component={AnalyticsPage} />
      <Route path="/activity" component={ActivityPage} />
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
        <BrandProvider>
          <TooltipProvider>
            <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
              <Router />
            </WouterRouter>
            <Toaster />
          </TooltipProvider>
        </BrandProvider>
      </UserProvider>
    </QueryClientProvider>
  );
}

export default App;
