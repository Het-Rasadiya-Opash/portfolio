import {
  Box,
  Typography,
  Button,
  Card,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
} from '@mui/material';
import { useMemo } from 'react';
import AddCircleRoundedIcon from '@mui/icons-material/AddCircleRounded';
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded';
import TrendingDownRoundedIcon from '@mui/icons-material/TrendingDownRounded';
import MoreVertRoundedIcon from '@mui/icons-material/MoreVertRounded';
import IncomeChart from './IncomeChart';
import type { Income, Investment } from '../api';

interface PortfolioViewProps {
  incomes: Income[];
  investments: Investment[];
  onAddAsset: () => void;
}

/* ── Sparkline SVG ── */
function Sparkline({ data, color }: { data: number[]; color: string }) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const width = 80;
  const height = 30;
  
  const points = data.map((v, i) => {
    const x = (i / (data.length - 1)) * width;
    const y = height - ((v - min) / range) * height;
    return `${x},${y}`;
  }).join(' ');

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  );
}

export default function PortfolioView({ incomes, investments, onAddAsset }: PortfolioViewProps) {
  const totalIncome = incomes.reduce((s, i) => s + i.amount, 0);
  const totalInvestment = investments.reduce((s, i) => s + i.amount, 0);
  const totalPortfolio = totalIncome + totalInvestment;

  const { percentageChange, absoluteChange } = useMemo(() => {
    const now = new Date();
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    // Sum of everything before 30 days ago
    const prevIncome = incomes
      .filter(i => new Date(i.date) < thirtyDaysAgo)
      .reduce((s, i) => s + i.amount, 0);
    
    const prevInvestment = investments
      .filter(i => new Date(i.date) < thirtyDaysAgo)
      .reduce((s, i) => s + i.amount, 0);

    const previousTotal = prevIncome + prevInvestment;
    const currentTotal = totalPortfolio;

    if (previousTotal === 0) {
      return { 
        percentageChange: currentTotal > 0 ? 100 : 0, 
        absoluteChange: currentTotal 
      };
    }

    const diff = currentTotal - previousTotal;
    const pct = (diff / previousTotal) * 100;

    return { percentageChange: pct, absoluteChange: diff };
  }, [incomes, investments, totalPortfolio]);

  const allocation = useMemo(() => {
    const types: Record<string, number> = { Cash: totalIncome };
    investments.forEach(inv => {
      const type = inv.type.charAt(0).toUpperCase() + inv.type.slice(1);
      types[type] = (types[type] || 0) + inv.amount;
    });
    
    return Object.entries(types)
      .map(([label, value]) => ({
        label,
        value,
        percentage: totalPortfolio > 0 ? (value / totalPortfolio) * 100 : 0
      }))
      .sort((a, b) => b.value - a.value);
  }, [incomes, investments, totalIncome, totalPortfolio]);

  const colors = ['#5bff49', '#00e1ef', '#8ef9a5', '#46484b', '#747579'];

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 6, pb: 10 }}>
      {/* Hero Section */}
      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', lg: 'row' }, justifyContent: 'space-between', alignItems: { xs: 'flex-start', lg: 'flex-end' }, gap: 4 }}>
        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
            <Box sx={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#5bff49', boxShadow: '0 0 12px #5bff49' }} />
            <Typography variant="overline" sx={{ color: '#aaabaf', fontWeight: 800, letterSpacing: '0.15em', fontSize: '0.7rem' }}>
              Total Portfolio Value
            </Typography>
          </Box>
          <Typography variant="h1" sx={{ color: '#f9f9fd', fontWeight: 900, fontFamily: 'Manrope', fontSize: { xs: '2.5rem', md: '3.5rem' }, letterSpacing: '-0.04em', lineHeight: 1 }}>
            ₹{totalPortfolio.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, alignItems: { xs: 'flex-start', sm: 'center' }, gap: 2, mt: 2 }}>
            <Chip
              icon={absoluteChange >= 0 ? <TrendingUpRoundedIcon sx={{ fontSize: '14px !important', color: '#003700 !important' }} /> : <TrendingDownRoundedIcon sx={{ fontSize: '14px !important', color: '#370000 !important' }} />}
              label={`${percentageChange >= 0 ? '+' : ''}${percentageChange.toFixed(1)}%`}
              size="small"
              sx={{ 
                backgroundColor: absoluteChange >= 0 ? '#5bff49' : '#ff7351', 
                color: absoluteChange >= 0 ? '#003700' : '#370000', 
                fontWeight: 800, 
                fontSize: '0.7rem', 
                height: 24 
              }}
            />
            <Typography sx={{ color: '#aaabaf', fontSize: '0.85rem' }}>
              {absoluteChange >= 0 ? '+' : '-'}₹{Math.abs(absoluteChange).toLocaleString('en-IN')} this month
            </Typography>
          </Box>
        </Box>
        <Box sx={{ display: 'flex', gap: 2, width: { xs: '100%', lg: 'auto' } }}>
          <Button
            fullWidth
            variant="contained"
            startIcon={<AddCircleRoundedIcon />}
            onClick={onAddAsset}
            sx={{
              background: 'linear-gradient(135deg, #5bff49 0%, #07ca09 100%)',
              color: '#003700',
              fontWeight: 800,
              px: 4,
              py: 1.5,
              borderRadius: '14px',
              textTransform: 'none',
              fontSize: '0.95rem',
            }}
          >
            Buy Asset
          </Button>
          <Button
            fullWidth
            variant="outlined"
            sx={{
              backgroundColor: '#1d2024',
              borderColor: 'rgba(70, 72, 75, 0.3)',
              color: '#5bff49',
              fontWeight: 800,
              px: 4,
              py: 1.5,
              borderRadius: '14px',
              textTransform: 'none',
              fontSize: '0.95rem',
              '&:hover': { borderColor: '#5bff49', backgroundColor: 'rgba(91, 255, 73, 0.05)' }
            }}
          >
            Sell Asset
          </Button>
        </Box>
      </Box>

      {/* Bento Grid */}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '8fr 4fr' }, gap: 4 }}>
        {/* Performance History */}
        <Card sx={{ backgroundColor: '#171a1d', borderRadius: '24px', border: '1px solid rgba(70, 72, 75, 0.2)', p: 4 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
            <Typography variant="h6" sx={{ color: '#f9f9fd', fontWeight: 800, fontFamily: 'Manrope' }}>
              Performance History
            </Typography>
          </Box>
          <Box sx={{ height: 350 }}>
            <IncomeChart incomes={incomes} />
          </Box>
        </Card>

        {/* Allocation */}
        <Card sx={{ backgroundColor: '#171a1d', borderRadius: '24px', border: '1px solid rgba(70, 72, 75, 0.2)', p: 4, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Typography variant="h6" sx={{ color: '#f9f9fd', fontWeight: 800, fontFamily: 'Manrope', width: '100%', mb: 4 }}>
            Allocation
          </Typography>
          
          <Box sx={{ position: 'relative', width: 220, height: 220, display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 5 }}>
            <svg width="220" height="220" viewBox="0 0 100 100" style={{ transform: 'rotate(-90deg)' }}>
              <circle cx="50" cy="50" r="40" fill="transparent" stroke="#23262a" strokeWidth="10" />
              {allocation.reduce((acc: any[], curr, i) => {
                const prevSum = acc.length > 0 ? acc[acc.length - 1].end : 0;
                acc.push({ start: prevSum, end: prevSum + curr.percentage, color: colors[i % colors.length] });
                return acc;
              }, []).map((seg, i) => (
                <circle
                  key={i}
                  cx="50"
                  cy="50"
                  r="40"
                  fill="transparent"
                  stroke={seg.color}
                  strokeWidth="10"
                  strokeDasharray={`${seg.end - seg.start} ${100 - (seg.end - seg.start)}`}
                  strokeDashoffset={-seg.start}
                />
              ))}
            </svg>
            <Box sx={{ position: 'absolute', textAlign: 'center' }}>
              <Typography variant="caption" sx={{ color: '#aaabaf', fontWeight: 800, letterSpacing: '0.1em', fontSize: '0.6rem' }}>DIVERSE</Typography>
              <Typography variant="h4" sx={{ color: '#f9f9fd', fontWeight: 900 }}>94/100</Typography>
            </Box>
          </Box>

          <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 3, width: '100%' }}>
            {allocation.slice(0, 4).map((item, i) => (
              <Box key={item.label} sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <Box sx={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: colors[i % colors.length] }} />
                <Box>
                  <Typography variant="caption" sx={{ color: '#aaabaf', fontWeight: 700, display: 'block', fontSize: '0.6rem', textTransform: 'uppercase' }}>
                    {item.label}
                  </Typography>
                  <Typography sx={{ color: '#f9f9fd', fontWeight: 800, fontSize: '0.85rem' }}>
                    {item.percentage.toFixed(0)}%
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </Card>
      </Box>

      {/* Individual Holdings */}
      <Card sx={{ backgroundColor: '#171a1d', borderRadius: '24px', border: '1px solid rgba(70, 72, 75, 0.2)', overflow: 'hidden' }}>
        <Box sx={{ p: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(70, 72, 75, 0.1)' }}>
          <Typography variant="h6" sx={{ color: '#f9f9fd', fontWeight: 800, fontFamily: 'Manrope' }}>
            Individual Holdings
          </Typography>
          <Button sx={{ color: '#5bff49', fontWeight: 700, textTransform: 'none' }}>
            View All
          </Button>
        </Box>
        
        <TableContainer sx={{ overflowX: 'auto' }}>
          <Table sx={{ minWidth: { xs: 650, sm: 'auto' } }}>
            <TableHead>
              <TableRow sx={{ backgroundColor: 'rgba(17, 20, 23, 0.4)' }}>
                <TableCell sx={{ color: '#aaabaf', fontSize: '0.65rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.2em', border: 'none', py: 2.5, px: 4 }}>Asset Name</TableCell>
                <TableCell sx={{ color: '#aaabaf', fontSize: '0.65rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.2em', border: 'none', py: 2.5 }}>Price</TableCell>
                <TableCell sx={{ color: '#aaabaf', fontSize: '0.65rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.2em', border: 'none', py: 2.5 }}>24h Change</TableCell>
                <TableCell sx={{ color: '#aaabaf', fontSize: '0.65rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.2em', border: 'none', py: 2.5 }}>Total Value</TableCell>
                <TableCell sx={{ color: '#aaabaf', fontSize: '0.65rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.2em', border: 'none', py: 2.5 }}>Trend</TableCell>
                <TableCell sx={{ color: '#aaabaf', fontSize: '0.65rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.2em', border: 'none', py: 2.5, px: 4, textAlign: 'right' }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {investments.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} sx={{ py: 6, textAlign: 'center', border: 'none' }}>
                    <Typography sx={{ color: '#46484b' }}>No holdings recorded. Buy your first asset!</Typography>
                  </TableCell>
                </TableRow>
              ) : (
                investments.map((inv) => {
                  // Generate stable but dynamic mockup data for performance
                  const nameHash = inv.name.split('').reduce((a, b) => a + b.charCodeAt(0), 0);
                  const dailyChange = (nameHash % 15 - 5) + (nameHash % 10 / 10); // result between -5% and +10%
                  const isPositive = dailyChange >= 0;
                  const sparkData = Array.from({ length: 7 }, (_, i) => 30 + (nameHash % 20) + (i * (dailyChange / 2)));

                  return (
                    <TableRow key={inv._id} sx={{ '&:hover': { backgroundColor: 'rgba(35, 38, 42, 0.3)' }, transition: 'background 0.2s', '& td': { borderBottom: '1px solid rgba(70, 72, 75, 0.08)' } }}>
                      <TableCell sx={{ py: 3, px: 4 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <Box sx={{ width: 40, height: 40, borderRadius: '12px', backgroundColor: '#23262a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: '0.7rem', color: '#f9f9fd', border: '1px solid rgba(70, 72, 75, 0.2)' }}>
                            {inv.name.slice(0, 4).toUpperCase()}
                          </Box>
                          <Box>
                            <Typography sx={{ color: '#f9f9fd', fontSize: '0.85rem', fontWeight: 700 }}>{inv.name}</Typography>
                            <Typography sx={{ color: '#aaabaf', fontSize: '0.75rem', textTransform: 'capitalize' }}>{inv.type}</Typography>
                          </Box>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Typography sx={{ color: '#f9f9fd', fontWeight: 500, fontSize: '0.9rem', fontFamily: 'monospace' }}>
                          ₹{inv.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: isPositive ? '#5bff49' : '#ff7351' }}>
                          <Typography sx={{ fontWeight: 700, fontSize: '0.85rem' }}>
                            {isPositive ? '+' : ''}{dailyChange.toFixed(2)}%
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Typography sx={{ color: '#f9f9fd', fontWeight: 700, fontSize: '0.9rem' }}>₹{inv.amount.toLocaleString('en-IN')}</Typography>
                        <Typography sx={{ color: '#aaabaf', fontSize: '0.7rem' }}>1.00 Unit</Typography>
                      </TableCell>
                      <TableCell>
                        <Sparkline data={sparkData} color={isPositive ? '#5bff49' : '#ff7351'} />
                      </TableCell>
                      <TableCell sx={{ textAlign: 'right', px: 4 }}>
                        <MoreVertRoundedIcon sx={{ color: '#aaabaf', cursor: 'pointer', '&:hover': { color: '#5bff49' } }} />
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>
    </Box>
  );
}
