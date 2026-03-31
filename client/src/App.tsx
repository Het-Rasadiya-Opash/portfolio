import { useEffect, useState } from 'react';
import { ThemeProvider, CssBaseline, useMediaQuery } from '@mui/material';
import { Alert, Box, Snackbar, Toolbar, Typography } from '@mui/material';
import {
  setAuthToken,
  type User,
  type Income,
  type Investment,
  registerUser,
  loginUser,
  fetchIncomes,
  fetchInvestments,
  addIncome,
  updateIncome,
  deleteIncome,
  addInvestment,
  updateInvestment,
  deleteInvestment,
} from './api';
import theme from './theme';
import AuthForm from './components/AuthForm';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import DashboardView from './components/DashboardView';
import HistoryView from './components/HistoryView';
import IncomeForm from './components/IncomeForm';
import InvestmentForm from './components/InvestmentForm';
import PortfolioView from './components/PortfolioView';

type AuthFormState = { name: string; email: string; password: string };
type IncomeFormState = { title: string; amount: string; category: string; date: string };
type InvestmentFormState = { name: string; amount: string; type: string; date: string; description: string };

const TAB_LABELS = ['Dashboard', 'Portfolio', 'Add Income', 'Add Investment', 'Transactions'];

const App = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [token, setToken] = useState<string>('');
  const [user, setUser] = useState<User | null>(null);
  const [snack, setSnack] = useState<{ msg: string; severity: 'success' | 'error' } | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const isMobile = useMediaQuery(theme.breakpoints.down('lg'));

  const [incomes, setIncomes] = useState<Income[]>([]);
  const [investments, setInvestments] = useState<Investment[]>([]);

  const [authForm, setAuthForm] = useState<AuthFormState>({ name: '', email: '', password: '' });
  const [incomeForm, setIncomeForm] = useState<IncomeFormState>({ title: '', amount: '', category: 'salary', date: '' });
  const [investmentForm, setInvestmentForm] = useState<InvestmentFormState>({ name: '', amount: '', type: '', date: '', description: '' });

  const [editingIncomeId, setEditingIncomeId] = useState<string | null>(null);
  const [editingInvestmentId, setEditingInvestmentId] = useState<string | null>(null);

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');
    if (storedToken) {
      setToken(storedToken);
      setAuthToken(storedToken);
    }
    if (storedUser) {
      try { setUser(JSON.parse(storedUser)); } catch { setUser(null); }
    }
  }, []);

  useEffect(() => {
    if (token) fetchData();
  }, [token]);

  const showSnack = (msg: string, severity: 'success' | 'error' = 'success') => setSnack({ msg, severity });

  const fetchData = async () => {
    try {
      const [incomesResp, investmentsResp] = await Promise.all([fetchIncomes(), fetchInvestments()]);
      setIncomes(incomesResp.data);
      setInvestments(investmentsResp.data);
    } catch (err: any) {
      showSnack(err.response?.data?.message ?? err.message ?? 'Failed to load data', 'error');
    }
  };

  const handleLoginRegister = async (event: React.FormEvent) => {
    event.preventDefault();
    try {
      if (authMode === 'register') {
        await registerUser({ name: authForm.name, email: authForm.email, password: authForm.password });
        showSnack('Registered successfully. Please sign in.');
        setAuthMode('login');
        return;
      }
      const response = await loginUser({ email: authForm.email, password: authForm.password });
      const data = response.data;
      setToken(data.token);
      setUser(data.user);
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      setAuthToken(data.token);
      showSnack(`Welcome back, ${data.user.name}!`);
    } catch (err: any) {
      showSnack(err.response?.data?.message ?? err.message ?? 'Authentication failed', 'error');
    }
  };

  const logout = () => {
    setToken('');
    setUser(null);
    setIncomes([]);
    setInvestments([]);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setAuthToken();
    showSnack('Logged out successfully');
  };

  const handleIncomeSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!incomeForm.title || !incomeForm.amount || !incomeForm.category || !incomeForm.date) {
      showSnack('Please complete all income fields.', 'error');
      return;
    }
    try {
      if (editingIncomeId) {
        const resp = await updateIncome(editingIncomeId, {
          title: incomeForm.title,
          amount: Number(incomeForm.amount),
          category: incomeForm.category,
          date: incomeForm.date,
        });
        setIncomes((prev) => prev.map((item) => (item._id === editingIncomeId ? resp.data : item)));
        showSnack('Income updated successfully');
      } else {
        const resp = await addIncome({
          title: incomeForm.title,
          amount: Number(incomeForm.amount),
          category: incomeForm.category,
          date: incomeForm.date,
        });
        setIncomes((prev) => [resp.data.income, ...prev]);
        showSnack('Income added successfully');
      }
      setIncomeForm({ title: '', amount: '', category: 'salary', date: '' });
      setEditingIncomeId(null);
      setActiveTab(0);
    } catch (err: any) {
      showSnack(err.response?.data?.message ?? err.message ?? 'Income request failed', 'error');
    }
  };

  const handleInvestmentSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!investmentForm.name || !investmentForm.amount || !investmentForm.type || !investmentForm.date) {
      showSnack('Please complete all investment fields.', 'error');
      return;
    }
    try {
      if (editingInvestmentId) {
        const resp = await updateInvestment(editingInvestmentId, {
          name: investmentForm.name,
          amount: Number(investmentForm.amount),
          type: investmentForm.type,
          date: investmentForm.date,
          description: investmentForm.description,
        });
        setInvestments((prev) => prev.map((item) => (item._id === editingInvestmentId ? resp.data : item)));
        showSnack('Investment updated successfully');
      } else {
        const resp = await addInvestment({
          name: investmentForm.name,
          amount: Number(investmentForm.amount),
          type: investmentForm.type,
          date: investmentForm.date,
          description: investmentForm.description,
        });
        setInvestments((prev) => [resp.data.investment, ...prev]);
        showSnack('Investment added successfully');
      }
      setInvestmentForm({ name: '', amount: '', type: '', date: '', description: '' });
      setEditingInvestmentId(null);
      setActiveTab(0);
    } catch (err: any) {
      showSnack(err.response?.data?.message ?? err.message ?? 'Investment request failed', 'error');
    }
  };

  const handleDeleteIncome = async (id: string) => {
    try {
      await deleteIncome(id);
      setIncomes((prev) => prev.filter((item) => item._id !== id));
      showSnack('Income deleted');
    } catch (err: any) {
      showSnack(err.response?.data?.message ?? err.message ?? 'Delete failed', 'error');
    }
  };

  const handleDeleteInvestment = async (id: string) => {
    try {
      await deleteInvestment(id);
      setInvestments((prev) => prev.filter((item) => item._id !== id));
      showSnack('Investment deleted');
    } catch (err: any) {
      showSnack(err.response?.data?.message ?? err.message ?? 'Delete failed', 'error');
    }
  };

  const startEditIncome = (income: Income) => {
    setEditingIncomeId(income._id);
    setIncomeForm({ title: income.title, amount: String(income.amount), category: income.category, date: income.date.slice(0, 10) });
    setActiveTab(2);
  };

  const startEditInvestment = (investment: Investment) => {
    setEditingInvestmentId(investment._id);
    setInvestmentForm({ name: investment.name, amount: String(investment.amount), type: investment.type, date: investment.date.slice(0, 10), description: investment.description });
    setActiveTab(3);
  };

  const netWorth = incomes.reduce((s, i) => s + i.amount, 0) + investments.reduce((s, i) => s + i.amount, 0);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      {/* Snackbar notifications */}
      <Snackbar
        open={!!snack}
        autoHideDuration={4000}
        onClose={() => setSnack(null)}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Alert
          severity={snack?.severity ?? 'success'}
          onClose={() => setSnack(null)}
          sx={{ borderRadius: '12px', fontWeight: 600 }}
        >
          {snack?.msg}
        </Alert>
      </Snackbar>

      {!token ? (
        /* ── Auth Screen ── */
        <AuthForm
          mode={authMode}
          authForm={authForm}
          onChange={(name, value) => setAuthForm((prev) => ({ ...prev, [name]: value }))}
          onSubmit={handleLoginRegister}
          onToggleMode={() => setAuthMode((prev) => (prev === 'login' ? 'register' : 'login'))}
        />
      ) : (
        /* ── Authenticated Layout ── */
        <Box sx={{ display: 'flex', minHeight: '100vh', backgroundColor: '#0c0e11' }}>
          <Sidebar
            activeTab={activeTab}
            onTabChange={(tab) => {
              setActiveTab(tab);
              if (isMobile) setMobileOpen(false);
            }}
            netWorth={netWorth}
            netWorthChange={12.5}
            mobileOpen={mobileOpen}
            onMobileClose={() => setMobileOpen(false)}
          />

          <Box component="main" sx={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
            <Topbar
              activeTabLabel={TAB_LABELS[activeTab] ?? 'Dashboard'}
              userName={user?.name ?? ''}
              onLogout={logout}
              onTabChange={setActiveTab}
              onDrawerToggle={() => setMobileOpen(!mobileOpen)}
            />

            {/* Toolbar spacer */}
            <Toolbar sx={{ minHeight: '64px !important' }} />

            {/* Page Content */}
            <Box sx={{ flex: 1, p: 3, overflowY: 'auto' }}>
              {activeTab === 0 && (
                <DashboardView
                  incomes={incomes}
                  investments={investments}
                  onViewHistory={() => setActiveTab(4)}
                  onAddIncome={() => setActiveTab(2)}
                />
              )}

              {activeTab === 1 && (
                <PortfolioView
                  incomes={incomes}
                  investments={investments}
                  onAddAsset={() => setActiveTab(3)}
                />
              )}

              {activeTab === 2 && (
                <Box>
                  <Typography variant="overline" sx={{ mb: 2, display: 'block' }}>
                    Income Management
                  </Typography>
                  <IncomeForm
                    incomeForm={incomeForm}
                    onChange={(name, value) => setIncomeForm((prev) => ({ ...prev, [name]: value }))}
                    onSubmit={handleIncomeSubmit}
                    onCancel={() => {
                      setEditingIncomeId(null);
                      setIncomeForm({ title: '', amount: '', category: 'salary', date: '' });
                    }}
                    editingIncomeId={editingIncomeId}
                  />
                </Box>
              )}

              {activeTab === 3 && (
                <Box>
                  <Typography variant="overline" sx={{ mb: 2, display: 'block' }}>
                    Investment Management
                  </Typography>
                  <InvestmentForm
                    investmentForm={investmentForm}
                    onChange={(name, value) => setInvestmentForm((prev) => ({ ...prev, [name]: value }))}
                    onSubmit={handleInvestmentSubmit}
                    onCancel={() => {
                      setEditingInvestmentId(null);
                      setInvestmentForm({ name: '', amount: '', type: '', date: '', description: '' });
                    }}
                    editingInvestmentId={editingInvestmentId}
                  />
                </Box>
              )}

              {activeTab === 4 && (
                <HistoryView
                  incomes={incomes}
                  investments={investments}
                  onEditIncome={startEditIncome}
                  onDeleteIncome={handleDeleteIncome}
                  onEditInvestment={startEditInvestment}
                  onDeleteInvestment={handleDeleteInvestment}
                  onAddNew={() => setActiveTab(2)}
                />
              )}
            </Box>

            {/* Footer */}
            <Box
              sx={{
                px: 3,
                py: 1.5,
                borderTop: '1px solid rgba(35,38,42,0.3)',
                display: 'flex',
                justifyContent: 'space-between',
                backgroundColor: '#000',
              }}
            >
              <Typography variant="caption" sx={{ color: '#46484b', fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase', '&:hover': { color: '#f9f9fd' }, cursor: 'default', transition: 'color 0.2s' }}>
                V2.4.0 • SYSTEM OPERATIONAL
              </Typography>
              <Box sx={{ display: 'flex', gap: 2 }}>
                {['STATUS', 'PRIVACY', 'TERMS'].map((item) => (
                  <Typography key={item} variant="caption" sx={{ color: '#46484b', fontSize: '0.65rem', cursor: 'pointer', letterSpacing: '0.1em', textTransform: 'uppercase', opacity: 0.8, '&:hover': { color: '#f9f9fd', opacity: 1 }, transition: 'all 0.2s' }}>
                    {item}
                  </Typography>
                ))}
              </Box>
            </Box>
          </Box>
        </Box>
      )}
    </ThemeProvider>
  );
};

export default App;
