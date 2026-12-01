import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { PreviewProvider } from "@/contexts/PreviewContext";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { SHOPIFY_DEBUG_ROLES } from "@/lib/shopifyAccess";
import { InternalLayout } from "@/components/layout/InternalLayout";
import { ClientLayout } from "@/components/layout/ClientLayout";
import { MemberPortalLayout } from "@/components/layout/MemberPortalLayout";

// Pages
import Auth from "@/pages/Auth";
import ProspectDetail from "@/pages/internal/ProspectDetail";
import Accounts from "@/pages/internal/Accounts";
import AccountDetail from "@/pages/internal/AccountDetail";
import AuthCallback from "@/pages/AuthCallback";
import SetPassword from "@/pages/SetPassword";
import Dashboard from "@/pages/internal/Dashboard";
import Orders from "@/pages/internal/Orders";
import OrderDetail from "@/pages/internal/OrderDetail";
import CreateOrderForClient from "@/pages/internal/CreateOrderForClient";
import Clients from "@/pages/internal/Clients";
import Products from "@/pages/internal/Products";
import RoastGroups from "@/pages/internal/RoastGroups";
import RoastGroupDetail from "@/pages/internal/RoastGroupDetail";
import ProductMap from "@/pages/internal/ProductMap";
import ManufacturingSettings from "@/pages/internal/ManufacturingSettings";
import Pricing from "@/pages/internal/Pricing";
import PricingAdmin from "@/pages/internal/PricingAdmin";

import Quotes from "@/pages/internal/Quotes";
import NewQuote from "@/pages/internal/NewQuote";
import QuoteDetail from "@/pages/internal/QuoteDetail";
import Prospects from "@/pages/internal/Prospects";
import Production from "@/pages/internal/Production";
import SourcingVendors from "@/pages/internal/SourcingVendors";
import SourcingSamples from "@/pages/internal/SourcingSamples";
import SourcingContracts from "@/pages/internal/SourcingContracts";
import SourcingLots from "@/pages/internal/SourcingLots";
import SourcingPurchases from "@/pages/internal/SourcingPurchases";
import SourcingReleases from "@/pages/internal/SourcingReleases";
import ReleaseDetail from "@/pages/internal/ReleaseDetail";
import Baskets from "@/pages/internal/Baskets";
import BasketDetail from "@/pages/internal/BasketDetail";
import CoRoastMembers from "@/pages/internal/CoRoastMembers";
import CoRoastMemberDetail from "@/pages/internal/CoRoastMemberDetail";
import CoRoastLoringSchedule from "@/pages/internal/CoRoastLoringSchedule";
import BookingCalendar from "@/pages/internal/BookingCalendar";
import CoRoastBilling from "@/pages/internal/CoRoastBilling";
import CoRoastPricing from "@/pages/internal/CoRoastPricing";
import BoardsDisabled from "@/pages/internal/BoardsDisabled";
import BulkProducts from "@/pages/internal/BulkProducts";
import Inventory from "@/pages/internal/Inventory";
import InventoryLedger from "@/pages/internal/InventoryLedger";
import AdminTools from "@/pages/internal/AdminTools";
import BatchHistory from "@/pages/internal/BatchHistory";
import NotificationPreferences from "@/pages/internal/NotificationPreferences";
import MarketPriceAudit from "@/pages/internal/MarketPriceAudit";
import MarketPricingAnalysis from "@/pages/shared/MarketPricingAnalysis";
import UsersAccess from "@/pages/internal/UsersAccess";
import AdminFeedback from "@/pages/internal/AdminFeedback";
import ShopifyDebug from "@/pages/internal/ShopifyDebug";
import FunkImport from "@/pages/internal/FunkImport";
import ShopifyFetchReview from "@/pages/internal/ShopifyFetchReview";
import Portal from "@/pages/client/Portal";
import NewOrder from "@/pages/client/NewOrder";
import OrderHistory from "@/pages/client/OrderHistory";
import ClientProducts from "@/pages/client/Products";
import Account from "@/pages/client/Account";
import MemberSchedule from "@/pages/member/MemberSchedule";
import MemberBilling from "@/pages/member/MemberBilling";
import MemberAccount from "@/pages/member/MemberAccount";
import MyNumbers from "@/pages/member/MyNumbers";
import ClientMyNumbers from "@/pages/client/MyNumbers";
import NotFound from "@/pages/NotFound";
import ExplorePage from "@/pages/public/ExplorePage";
import OAuthConsent from "@/pages/OAuthConsent";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <PreviewProvider>
        <AuthProvider>
          <Routes>
            {/* Public routes — no auth required */}
            <Route path="/auth" element={<Auth />} />
            <Route path="/auth/callback" element={<AuthCallback />} />
            <Route path="/auth/set-password" element={<SetPassword />} />
            <Route path="/explore/:token" element={<ExplorePage />} />
            <Route path="/.lovable/oauth/consent" element={<OAuthConsent />} />
            <Route path="/" element={<Navigate to="/auth" replace />} />

            {/* Internal (Admin/Ops) */}
            <Route path="/accounts" element={
              <ProtectedRoute allowedRoles={['ADMIN', 'OPS']}>
                <InternalLayout><Accounts /></InternalLayout>
              </ProtectedRoute>
            } />
            <Route path="/accounts/pricing" element={
              <ProtectedRoute allowedRoles={['ADMIN', 'OPS']}>
                <InternalLayout><PricingAdmin /></InternalLayout>
              </ProtectedRoute>
            } />
            <Route path="/accounts/quotes" element={
              <ProtectedRoute allowedRoles={['ADMIN', 'OPS']}>
                <InternalLayout><Quotes /></InternalLayout>
              </ProtectedRoute>
            } />
            <Route path="/accounts/quotes/new" element={
              <ProtectedRoute allowedRoles={['ADMIN', 'OPS']}>
                <InternalLayout><NewQuote /></InternalLayout>
              </ProtectedRoute>
            } />
            <Route path="/accounts/quotes/:id" element={
              <ProtectedRoute allowedRoles={['ADMIN', 'OPS']}>
                <InternalLayout><QuoteDetail /></InternalLayout>
              </ProtectedRoute>
            } />
            <Route path="/accounts/:id" element={
              <ProtectedRoute allowedRoles={['ADMIN', 'OPS']}>
                <InternalLayout><AccountDetail /></InternalLayout>
              </ProtectedRoute>
            } />
            <Route path="/dashboard" element={
              <ProtectedRoute allowedRoles={['ADMIN', 'OPS']}>
                <InternalLayout><Dashboard /></InternalLayout>
              </ProtectedRoute>
            } />
            <Route path="/orders" element={
              <ProtectedRoute allowedRoles={['ADMIN', 'OPS']}>
                <InternalLayout><Orders /></InternalLayout>
              </ProtectedRoute>
            } />
            <Route path="/orders/new" element={
              <ProtectedRoute allowedRoles={['ADMIN', 'OPS']}>
                <InternalLayout><CreateOrderForClient /></InternalLayout>
              </ProtectedRoute>
            } />
            <Route path="/orders/:id" element={
              <ProtectedRoute allowedRoles={['ADMIN', 'OPS']}>
                <InternalLayout><OrderDetail /></InternalLayout>
              </ProtectedRoute>
            } />
            <Route path="/clients" element={
              <ProtectedRoute allowedRoles={['ADMIN', 'OPS']}>
                <InternalLayout><Clients /></InternalLayout>
              </ProtectedRoute>
            } />
            <Route path="/products" element={
              <ProtectedRoute allowedRoles={['ADMIN', 'OPS']}>
                <InternalLayout><Products /></InternalLayout>
              </ProtectedRoute>
            } />
            <Route path="/roast-groups" element={
              <ProtectedRoute allowedRoles={['ADMIN', 'OPS']}>
                <InternalLayout><RoastGroups /></InternalLayout>
              </ProtectedRoute>
            } />
            <Route path="/roast-groups/:id" element={
              <ProtectedRoute allowedRoles={['ADMIN', 'OPS']}>
                <InternalLayout><RoastGroupDetail /></InternalLayout>
              </ProtectedRoute>
            } />
            <Route path="/manufacturing/settings" element={
              <ProtectedRoute allowedRoles={['ADMIN', 'OPS']}>
                <InternalLayout><ManufacturingSettings /></InternalLayout>
              </ProtectedRoute>
            } />
            <Route path="/product-map" element={
              <ProtectedRoute allowedRoles={['ADMIN', 'OPS']}>
                <InternalLayout><ProductMap /></InternalLayout>
              </ProtectedRoute>
            } />
            <Route path="/pricing" element={
              <ProtectedRoute allowedRoles={['ADMIN', 'OPS']}>
                <InternalLayout><Pricing /></InternalLayout>
              </ProtectedRoute>
            } />
            <Route path="/prospects" element={
              <ProtectedRoute allowedRoles={['ADMIN', 'OPS']}>
                <InternalLayout><Prospects /></InternalLayout>
              </ProtectedRoute>
            } />
            <Route path="/prospects/:id" element={
              <ProtectedRoute allowedRoles={['ADMIN', 'OPS']}>
                <InternalLayout><ProspectDetail /></InternalLayout>
              </ProtectedRoute>
            } />
            <Route path="/production" element={
              <ProtectedRoute allowedRoles={['ADMIN', 'OPS']}>
                <InternalLayout><Production /></InternalLayout>
              </ProtectedRoute>
            } />
            {/* Andon boards disabled for MVP - show disabled message */}
            <Route path="/production/matchstick" element={
              <ProtectedRoute allowedRoles={['ADMIN', 'OPS']}>
                <InternalLayout><BoardsDisabled /></InternalLayout>
              </ProtectedRoute>
            } />
            <Route path="/production/funk" element={
              <ProtectedRoute allowedRoles={['ADMIN', 'OPS']}>
                <InternalLayout><BoardsDisabled /></InternalLayout>
              </ProtectedRoute>
            } />
            <Route path="/production/nosmoke" element={
              <ProtectedRoute allowedRoles={['ADMIN', 'OPS']}>
                <InternalLayout><BoardsDisabled /></InternalLayout>
              </ProtectedRoute>
            } />
            <Route path="/boards" element={
              <ProtectedRoute allowedRoles={['ADMIN', 'OPS']}>
                <InternalLayout><BoardsDisabled /></InternalLayout>
              </ProtectedRoute>
            } />
            <Route path="/green-coffee" element={<Navigate to="/sourcing/vendors" replace />} />
            <Route path="/sourcing/vendors" element={
              <ProtectedRoute allowedRoles={['ADMIN', 'OPS']}>
                <InternalLayout><SourcingVendors /></InternalLayout>
              </ProtectedRoute>
            } />
            <Route path="/sourcing/samples" element={
              <ProtectedRoute allowedRoles={['ADMIN', 'OPS']}>
                <InternalLayout><SourcingSamples /></InternalLayout>
              </ProtectedRoute>
            } />
            <Route path="/sourcing/contracts" element={
              <ProtectedRoute allowedRoles={['ADMIN', 'OPS']}>
                <InternalLayout><SourcingContracts /></InternalLayout>
              </ProtectedRoute>
            } />
            <Route path="/sourcing/purchases" element={
              <ProtectedRoute allowedRoles={['ADMIN', 'OPS']}>
                <InternalLayout><SourcingPurchases /></InternalLayout>
              </ProtectedRoute>
            } />
            <Route path="/sourcing/lots" element={
              <ProtectedRoute allowedRoles={['ADMIN', 'OPS']}>
                <InternalLayout><SourcingLots /></InternalLayout>
              </ProtectedRoute>
            } />
            <Route path="/sourcing/releases" element={
              <ProtectedRoute allowedRoles={['ADMIN', 'OPS']}>
                <InternalLayout><SourcingReleases /></InternalLayout>
              </ProtectedRoute>
            } />
            <Route path="/sourcing/releases/:id" element={
              <ProtectedRoute allowedRoles={['ADMIN', 'OPS']}>
                <InternalLayout><ReleaseDetail /></InternalLayout>
              </ProtectedRoute>
            } />
            <Route path="/sourcing/baskets" element={
              <ProtectedRoute allowedRoles={['ADMIN', 'OPS']}>
                <InternalLayout><Baskets /></InternalLayout>
              </ProtectedRoute>
            } />
            <Route path="/sourcing/baskets/:id" element={
              <ProtectedRoute allowedRoles={['ADMIN', 'OPS']}>
                <InternalLayout><BasketDetail /></InternalLayout>
              </ProtectedRoute>
            } />
            <Route path="/inventory" element={
              <ProtectedRoute allowedRoles={['ADMIN', 'OPS']}>
                <InternalLayout><Inventory /></InternalLayout>
              </ProtectedRoute>
            } />
            <Route path="/inventory/ledger" element={
              <ProtectedRoute allowedRoles={['ADMIN', 'OPS']}>
                <InternalLayout><InventoryLedger /></InternalLayout>
              </ProtectedRoute>
            } />
            <Route path="/bulk-products" element={
              <ProtectedRoute allowedRoles={['ADMIN', 'OPS']}>
                <InternalLayout><BulkProducts /></InternalLayout>
              </ProtectedRoute>
            } />
            <Route path="/co-roasting/members" element={
              <ProtectedRoute allowedRoles={['ADMIN', 'OPS']}>
                <InternalLayout><CoRoastMembers /></InternalLayout>
              </ProtectedRoute>
            } />
            <Route path="/co-roasting/members/:id" element={
              <ProtectedRoute allowedRoles={['ADMIN', 'OPS']}>
                <InternalLayout><CoRoastMemberDetail /></InternalLayout>
              </ProtectedRoute>
            } />
            <Route path="/co-roasting/bookings" element={
              <ProtectedRoute allowedRoles={['ADMIN', 'OPS']}>
                <InternalLayout><BookingCalendar /></InternalLayout>
              </ProtectedRoute>
            } />
            <Route path="/co-roasting/billing" element={
              <ProtectedRoute allowedRoles={['ADMIN', 'OPS']}>
                <InternalLayout><CoRoastBilling /></InternalLayout>
              </ProtectedRoute>
            } />
            <Route path="/co-roasting/pricing" element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <InternalLayout><CoRoastPricing /></InternalLayout>
              </ProtectedRoute>
            } />
            <Route path="/co-roasting/loring-schedule" element={
              <ProtectedRoute allowedRoles={['ADMIN', 'OPS']}>
                <InternalLayout><CoRoastLoringSchedule /></InternalLayout>
              </ProtectedRoute>
            } />
            <Route path="/production/batches" element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <InternalLayout><BatchHistory /></InternalLayout>
              </ProtectedRoute>
            } />
            <Route path="/admin-tools" element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <InternalLayout><AdminTools /></InternalLayout>
              </ProtectedRoute>
            } />
            <Route path="/orders/shopify-fetch" element={
              <ProtectedRoute allowedRoles={['ADMIN', 'OPS']}>
                <InternalLayout><ShopifyFetchReview /></InternalLayout>
              </ProtectedRoute>
            } />
            <Route path="/admin/funk-import" element={
              <ProtectedRoute allowedRoles={['ADMIN', 'OPS']}>
                <InternalLayout><FunkImport /></InternalLayout>
              </ProtectedRoute>
            } />
            <Route path="/settings/notifications" element={
              <ProtectedRoute allowedRoles={['ADMIN', 'OPS']}>
                <InternalLayout><NotificationPreferences /></InternalLayout>
              </ProtectedRoute>
            } />
            <Route path="/admin/users" element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <InternalLayout><UsersAccess /></InternalLayout>
              </ProtectedRoute>
            } />
            <Route path="/admin/market-audit" element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <InternalLayout><MarketPriceAudit /></InternalLayout>
              </ProtectedRoute>
            } />
            <Route path="/admin/feedback" element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <InternalLayout><AdminFeedback /></InternalLayout>
              </ProtectedRoute>
            } />
            <Route path="/admin/shopify-debug" element={
              <ProtectedRoute allowedRoles={SHOPIFY_DEBUG_ROLES}>
                <InternalLayout><ShopifyDebug /></InternalLayout>
              </ProtectedRoute>
            } />

            {/* Client Portal */}
            <Route path="/portal" element={
              <ProtectedRoute allowedRoles={['CLIENT']}>
                <ClientLayout><Portal /></ClientLayout>
              </ProtectedRoute>
            } />
            <Route path="/portal/new-order" element={
              <ProtectedRoute allowedRoles={['CLIENT']}>
                <ClientLayout><NewOrder /></ClientLayout>
              </ProtectedRoute>
            } />
            <Route path="/portal/orders" element={
              <ProtectedRoute allowedRoles={['CLIENT']}>
                <ClientLayout><OrderHistory /></ClientLayout>
              </ProtectedRoute>
            } />
            <Route path="/portal/products" element={
              <ProtectedRoute allowedRoles={['CLIENT']}>
                <ClientLayout><ClientProducts /></ClientLayout>
              </ProtectedRoute>
            } />
            <Route path="/portal/account" element={
              <ProtectedRoute allowedRoles={['CLIENT']}>
                <ClientLayout><Account /></ClientLayout>
              </ProtectedRoute>
            } />
            <Route path="/portal/market-pricing" element={
              <ProtectedRoute allowedRoles={['CLIENT']}>
                <ClientLayout><MarketPricingAnalysis /></ClientLayout>
              </ProtectedRoute>
            } />
            <Route path="/portal/numbers" element={
              <ProtectedRoute allowedRoles={['CLIENT']}>
                <ClientLayout><ClientMyNumbers /></ClientLayout>
              </ProtectedRoute>
            } />
            <Route path="/client/numbers" element={
              <ProtectedRoute allowedRoles={['CLIENT']}>
                <ClientLayout><ClientMyNumbers /></ClientLayout>
              </ProtectedRoute>
            } />

            {/* Member Portal (CLIENT users linked to coroast_members) */}
            <Route path="/member-portal" element={
              <ProtectedRoute allowedRoles={['CLIENT']}>
                <MemberPortalLayout><MemberSchedule /></MemberPortalLayout>
              </ProtectedRoute>
            } />
            <Route path="/member-portal/billing" element={
              <ProtectedRoute allowedRoles={['CLIENT']}>
                <MemberPortalLayout><MemberBilling /></MemberPortalLayout>
              </ProtectedRoute>
            } />
            <Route path="/member-portal/account" element={
              <ProtectedRoute allowedRoles={['CLIENT']}>
                <MemberPortalLayout><MemberAccount /></MemberPortalLayout>
              </ProtectedRoute>
            } />
            <Route path="/member-portal/numbers" element={
              <ProtectedRoute allowedRoles={['CLIENT']}>
                <MemberPortalLayout><MyNumbers /></MemberPortalLayout>
              </ProtectedRoute>
            } />
            <Route path="/member-portal/market-pricing" element={
              <ProtectedRoute allowedRoles={['CLIENT']}>
                <MemberPortalLayout><MarketPricingAnalysis /></MemberPortalLayout>
              </ProtectedRoute>
            } />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
        </PreviewProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
