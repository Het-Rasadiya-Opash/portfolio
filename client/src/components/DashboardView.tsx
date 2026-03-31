import { Box, Card, CardContent, Typography, Chip, Button } from '@mui/material';
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded';
import TrendingDownRoundedIcon from '@mui/icons-material/TrendingDownRounded';
import EmojiEventsRoundedIcon from '@mui/icons-material/EmojiEventsRounded';
import ShowChartRoundedIcon from '@mui/icons-material/ShowChartRounded';
import CalendarMonthRoundedIcon from '@mui/icons-material/CalendarMonthRounded';
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded';
import WorkRoundedIcon from '@mui/icons-material/WorkRounded';
import SavingsRoundedIcon from '@mui/icons-material/SavingsRounded';
import IncomeChart from './IncomeChart';
import type { Income, Investment } from '../api';
import { useMemo } from 'react';

interface DashboardViewProps {
  incomes: Income[];
  investments: Investment[];
  onViewHistory: () => void;
  onAddIncome: () => void;
}

/* ── Tiny bar chart sparkline ── */
function MiniBarChart({ values, color = '#5bff49' }: { values: number[]; color?: string }) {
  const max = Math.max(...values, 1);
  return (
    <Box sx={{ display: 'flex', alignItems: 'flex-end', gap: '2px', height: 28 }}>
      {values.map((v, i) => (
        <Box
          key={i}
          sx={{
            width: 5,
            height: `${Math.max((v / max) * 100, 8)}%`,
            borderRadius: '2px',
            background: i === values.length - 1 ? color : `${color}60`,
            transition: 'height 0.4s ease',
          }}
        />
      ))}
    </Box>
  );
}



export default function DashboardView({ incomes, investments, onViewHistory, onAddIncome }: DashboardViewProps) {
  const totalIncome = incomes.reduce((s, i) => s + i.amount, 0);
  const totalInvestment = investments.reduce((s, i) => s + i.amount, 0);
  const totalPortfolio = totalIncome + totalInvestment;


  // Highest income
  const highestIncome = incomes.reduce<Income | null>((best, cur) => (!best || cur.amount > best.amount ? cur : best), null);

  // Average growth (simple: total income / count)
  const avgAmount = incomes.length > 0 ? totalIncome / incomes.length : 0;

  // Next investment due (latest by date)
  const nextInvestment = [...investments].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0];

  const { percentageChange, absoluteChange } = useMemo(() => {
    const now = new Date();
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    const prevIncome = incomes
      .filter(i => new Date(i.date) < thirtyDaysAgo)
      .reduce((s, i) => s + i.amount, 0);
    
    const prevInvestment = investments
      .filter(i => new Date(i.date) < thirtyDaysAgo)
      .reduce((s, i) => s + i.amount, 0);

    const previousTotal = prevIncome + prevInvestment;
    const currentTotal = totalPortfolio;

    if (previousTotal === 0) return { percentageChange: currentTotal > 0 ? 100 : 0, absoluteChange: currentTotal };
    const diff = currentTotal - previousTotal;
    const pct = (diff / previousTotal) * 100;
    return { percentageChange: pct, absoluteChange: diff };
  }, [incomes, investments, totalPortfolio]);

  // Sparkline values for recent remunerations
  const sparkValues = (id: string) => {
    const seed = id.charCodeAt(0) % 5;
    return [40, 55, 45, 60, seed * 10 + 50, 70, 80].map((v) => v + (seed * 3));
  };

  const recentItems = incomes
    .slice()
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      {/* ── Top Header Row ── */}
      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: { xs: 'flex-start', sm: 'flex-end' }, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="overline">Total Portfolio Value</Typography>
          <Typography
            variant="h3"
            sx={{ fontWeight: 700, color: '#f9f9fd', fontSize: { xs: '2rem', md: '2.8rem' }, mt: 0.25 }}
          >
            ₹{totalPortfolio.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </Typography>
        </Box>
        <Chip
          icon={absoluteChange >= 0 ? <TrendingUpRoundedIcon sx={{ fontSize: '1rem !important', color: '#003700 !important' }} /> : <TrendingDownRoundedIcon sx={{ fontSize: '1rem !important', color: '#370000 !important' }} />}
          label={`${percentageChange >= 0 ? '+' : ''}${percentageChange.toFixed(1)}% Improvement`}
          sx={{
            background: absoluteChange >= 0 ? 'linear-gradient(135deg,#5bff49,#07ca09)' : 'linear-gradient(135deg,#ff7351,#d32f2f)',
            color: absoluteChange >= 0 ? '#000' : '#fff',
            fontWeight: 700,
            fontSize: '0.8rem',
            height: 36,
            px: 1,
            boxShadow: absoluteChange >= 0 ? '0 4px 16px rgba(91,255,73,0.35)' : '0 4px 16px rgba(255,115,81,0.35)',
          }}
        />
      </Box>

      {/* ── Main Content Row ── */}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '1fr 280px' }, gap: 3 }}>
        {/* Left Column */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          {/* Chart Card */}
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2, flexWrap: 'wrap', gap: 1 }}>
                <Typography variant="h6" sx={{ color: '#f9f9fd', fontFamily: 'Manrope', fontWeight: 800 }}>
                  Salary Projection & Trends
                </Typography>
              </Box>
              <IncomeChart incomes={incomes} />
            </CardContent>
          </Card>

          {/* Recent Remunerations Table */}
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2.5 }}>
                <Typography variant="h6" sx={{ color: '#f9f9fd' }}>
                  Recent Remunerations
                </Typography>
                <Button
                  size="small"
                  endIcon={<ArrowOutwardRoundedIcon sx={{ fontSize: '14px !important' }} />}
                  onClick={onViewHistory}
                  sx={{ color: '#5bff49', fontSize: '0.75rem', fontWeight: 600 }}
                >
                  View Detailed Log
                </Button>
              </Box>

              {/* Table Header */}
              <Box
                sx={{
                  display: { xs: 'none', sm: 'grid' },
                  gridTemplateColumns: '2fr 1fr 120px 80px',
                  px: 2,
                  pb: 1,
                  borderBottom: '1px solid rgba(70,72,75,0.3)',
                }}
              >
                {['DATE & SOURCE', 'AMOUNT', 'TREND', 'ACTIONS'].map((h) => (
                  <Typography key={h} variant="overline" sx={{ fontSize: '0.6rem', color: '#aaabaf' }}>
                    {h}
                  </Typography>
                ))}
              </Box>

              {recentItems.length === 0 ? (
                <Box sx={{ py: 4, textAlign: 'center' }}>
                  <Typography sx={{ color: '#aaabaf', fontSize: '0.85rem' }}>No income records yet. Add your first income!</Typography>
                  <Button variant="contained" sx={{ mt: 2 }} onClick={onAddIncome}>
                    Add Income
                  </Button>
                </Box>
              ) : (
                recentItems.map((income) => (
                    <Box
                      key={income._id}
                      sx={{
                        display: 'grid',
                        gridTemplateColumns: { xs: '1fr', sm: '2fr 1fr 120px 80px' },
                        alignItems: 'center',
                        px: 2,
                        py: { xs: 2, sm: 1.75 },
                        borderBottom: '1px solid rgba(70,72,75,0.15)',
                        borderRadius: '12px',
                        '&:hover': { backgroundColor: 'rgba(91,255,73,0.03)' },
                        transition: 'background 0.2s',
                        gap: { xs: 2, sm: 0 },
                      }}
                    >
                      {/* Date & Source */}
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Box
                          sx={{
                            width: 36,
                            height: 36,
                            borderRadius: '10px',
                            background: income.category === 'salary'
                              ? 'rgba(91,255,73,0.12)'
                              : 'rgba(100,150,255,0.12)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                          }}
                        >
                          {income.category === 'salary' ? (
                            <WorkRoundedIcon sx={{ fontSize: 18, color: '#5bff49' }} />
                          ) : (
                            <SavingsRoundedIcon sx={{ fontSize: 18, color: '#6496ff' }} />
                          )}
                        </Box>
                        <Box>
                          <Typography sx={{ fontSize: '0.82rem', fontWeight: 600, color: '#f9f9fd' }}>
                            {new Date(income.date).toLocaleDateString('en-IN', { month: 'short', day: '2-digit', year: 'numeric' })}
                          </Typography>
                          <Typography sx={{ fontSize: '0.72rem', color: '#aaabaf' }}>
                            {income.title} • {income.category.charAt(0).toUpperCase() + income.category.slice(1)}
                          </Typography>
                        </Box>
                      </Box>

                      {/* Amount */}
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Box>
                          <Typography sx={{ fontSize: '0.85rem', fontWeight: 700, color: '#E8F5E2' }}>
                            ₹{income.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                          </Typography>
                          <Typography sx={{ fontSize: '0.7rem', color: '#39FF14', display: { xs: 'none', sm: 'block' } }}>↑ Base salary</Typography>
                        </Box>
                        
                        {/* Mobile Actions/Sparkline */}
                        <Box sx={{ display: { xs: 'flex', sm: 'none' }, gap: 2, alignItems: 'center' }}>
                          <MiniBarChart values={sparkValues(income._id)} />
                          <Button
                            size="small"
                            variant="outlined"
                            sx={{
                              fontSize: '0.7rem',
                              py: 0.5,
                              px: 1.5,
                              minWidth: 'unset',
                              borderColor: 'rgba(91,255,73,0.2)',
                              color: '#aaabaf',
                            }}
                          >
                            View
                          </Button>
                        </Box>
                      </Box>

                      {/* Trend Sparkline (Desktop) */}
                      <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
                        <MiniBarChart values={sparkValues(income._id)} />
                      </Box>

                      {/* Action (Desktop) */}
                      <Box sx={{ display: { xs: 'none', sm: 'block' }, textAlign: 'right' }}>
                        <Button
                          size="small"
                          variant="outlined"
                          sx={{
                            fontSize: '0.7rem',
                            py: 0.5,
                            px: 1.5,
                            minWidth: 'unset',
                            borderColor: 'rgba(91,255,73,0.2)',
                            color: '#aaabaf',
                          }}
                        >
                          View
                        </Button>
                      </Box>
                    </Box>
                ))
              )}
            </CardContent>
          </Card>
        </Box>

        {/* Right Column — Stat Cards */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {/* Highest Income */}
          <Card>
            <CardContent sx={{ p: 2.5 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                <Typography variant="overline" sx={{ fontSize: '0.6rem' }}>
                  HIGHEST INCOME
                </Typography>
                <EmojiEventsRoundedIcon sx={{ color: '#5bff49', fontSize: 22 }} />
              </Box>
              <Typography variant="h5" sx={{ color: '#f9f9fd', fontWeight: 700, mb: 0.5 }}>
                {highestIncome
                  ? `₹${highestIncome.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`
                  : '₹0.00'}
              </Typography>
              <Typography variant="body2" sx={{ fontSize: '0.72rem' }}>
                {highestIncome
                  ? `${new Date(highestIncome.date).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })} • ${highestIncome.title}`
                  : 'No income recorded'}
              </Typography>
            </CardContent>
          </Card>

          {/* Average Income */}
          <Card>
            <CardContent sx={{ p: 2.5 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                <Typography variant="overline" sx={{ fontSize: '0.6rem' }}>
                  AVERAGE INCOME
                </Typography>
                <ShowChartRoundedIcon sx={{ color: '#5bff49', fontSize: 22 }} />
              </Box>
              <Typography variant="h5" sx={{ color: '#f9f9fd', fontWeight: 700, mb: 0.5 }}>
                ₹{avgAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </Typography>
              <Typography variant="body2" sx={{ fontSize: '0.72rem' }}>
                Across {incomes.length} record{incomes.length !== 1 ? 's' : ''}
              </Typography>
            </CardContent>
          </Card>

          {/* Next Investment / Latest Investment */}
          <Card>
            <CardContent sx={{ p: 2.5 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                <Typography variant="overline" sx={{ fontSize: '0.6rem' }}>
                  LATEST INVESTMENT
                </Typography>
                <CalendarMonthRoundedIcon sx={{ color: '#5bff49', fontSize: 22 }} />
              </Box>
              <Typography variant="h5" sx={{ color: '#f9f9fd', fontWeight: 700, mb: 0.5 }}>
                {nextInvestment
                  ? new Date(nextInvestment.date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })
                  : 'None yet'}
              </Typography>
              <Typography variant="body2" sx={{ fontSize: '0.72rem' }}>
                {nextInvestment
                  ? `${nextInvestment.name} — ₹${nextInvestment.amount.toLocaleString('en-IN')}`
                  : 'Add your first investment'}
              </Typography>
            </CardContent>
          </Card>

          {/* Summary Stats */}
          <Card sx={{ background: 'linear-gradient(145deg, #111417 0%, #171a1d 100%) !important' }}>
            <CardContent sx={{ p: 2.5 }}>
              <Typography variant="overline" sx={{ fontSize: '0.6rem', mb: 1.5, display: 'block' }}>
                PORTFOLIO SPLIT
              </Typography>
              {[
                { label: 'Income', value: totalIncome, total: totalPortfolio, color: '#5bff49' },
                { label: 'Investments', value: totalInvestment, total: totalPortfolio, color: '#6496ff' },
              ].map((item) => {
                const pct = totalPortfolio > 0 ? (item.value / totalPortfolio) * 100 : 0;
                return (
                  <Box key={item.label} sx={{ mb: 1.5 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                      <Typography sx={{ fontSize: '0.75rem', color: '#aaabaf' }}>{item.label}</Typography>
                      <Typography sx={{ fontSize: '0.75rem', color: '#f9f9fd', fontWeight: 600 }}>
                        {pct.toFixed(1)}%
                      </Typography>
                    </Box>
                    <Box sx={{ height: 6, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
                      <Box
                        sx={{
                          height: '100%',
                          width: `${pct}%`,
                          borderRadius: 3,
                          background: item.color,
                          transition: 'width 0.6s ease',
                          boxShadow: `0 0 8px ${item.color}60`,
                        }}
                      />
                    </Box>
                  </Box>
                );
              })}
            </CardContent>
          </Card>
        </Box>
      </Box>
    </Box>
  );
}
