import {
  Box,
  Button,
  Card,
  Chip,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
} from '@mui/material';
import { useState, useMemo } from 'react';
import EditRoundedIcon from '@mui/icons-material/EditRounded';
import DeleteRoundedIcon from '@mui/icons-material/DeleteRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import FileDownloadRoundedIcon from '@mui/icons-material/FileDownloadRounded';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import CalendarMonthRoundedIcon from '@mui/icons-material/CalendarMonthRounded';
import ExpandMoreRoundedIcon from '@mui/icons-material/ExpandMoreRounded';
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded';
import VerifiedUserRoundedIcon from '@mui/icons-material/VerifiedUserRounded';
import type { Income, Investment } from '../api';

interface HistoryViewProps {
  incomes: Income[];
  investments: Investment[];
  onEditIncome: (income: Income) => void;
  onDeleteIncome: (id: string) => void;
  onEditInvestment: (investment: Investment) => void;
  onDeleteInvestment: (id: string) => void;
  onAddNew: () => void;
}

type FilterType = 'All' | 'Income' | 'Investment';

export default function HistoryView({
  incomes,
  investments,
  onEditIncome,
  onDeleteIncome,
  onEditInvestment,
  onDeleteInvestment,
  onAddNew,
}: HistoryViewProps) {
  const [filter, setFilter] = useState<FilterType>('All');

  const allTransactions = useMemo(() => {
    const list = [
      ...incomes.map((i) => ({ ...i, _type: 'income' as const })),
      ...investments.map((i) => ({ ...i, _type: 'investment' as const })),
    ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    if (filter === 'All') return list;
    return list.filter((item) => (filter === 'Income' ? item._type === 'income' : item._type === 'investment'));
  }, [incomes, investments, filter]);

  const netInflow30d = useMemo(() => {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    return incomes
      .filter((i) => new Date(i.date) >= thirtyDaysAgo)
      .reduce((sum, i) => sum + i.amount, 0);
  }, [incomes]);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
      {/* Hero Header */}
      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', alignItems: { xs: 'flex-start', md: 'flex-end' }, gap: 3 }}>
        <Box>
          <Typography variant="h3" sx={{ color: '#f9f9fd', fontWeight: 800, fontFamily: 'Manrope', letterSpacing: '-0.02em', mb: 1 }}>
            Transaction History
          </Typography>
          <Typography sx={{ color: '#aaabaf', fontFamily: 'Inter' }}>
            Review your institutional-grade flow of capital.
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 2, width: { xs: '100%', sm: 'auto' }, flexWrap: 'wrap' }}>
          <Button
            variant="outlined"
            fullWidth={false}
            startIcon={<FileDownloadRoundedIcon />}
            sx={{
              flex: { xs: 1, sm: 'none' },
              borderColor: 'rgba(70, 72, 75, 0.4)',
              color: '#f9f9fd',
              borderRadius: '12px',
              px: 2.5,
              py: 1.25,
              fontSize: '0.8rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              '&:hover': { borderColor: '#5bff49', backgroundColor: 'rgba(91, 255, 73, 0.05)' },
            }}
          >
            Export CSV
          </Button>
          <Button
            variant="contained"
            fullWidth={false}
            startIcon={<AddRoundedIcon />}
            onClick={onAddNew}
            sx={{
              flex: { xs: 1, sm: 'none' },
              background: 'linear-gradient(135deg, #5bff49 0%, #07ca09 100%)',
              color: '#003700',
              borderRadius: '12px',
              px: 3,
              py: 1.25,
              fontSize: '0.8rem',
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              boxShadow: '0 8px 24px rgba(91, 255, 73, 0.25)',
            }}
          >
            New Entry
          </Button>
        </Box>
      </Box>

      {/* Filters & Controls Bento */}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '3fr 1fr' }, gap: 2 }}>
        {/* Filter Bar */}
        <Box sx={{ backgroundColor: '#171a1d', borderRadius: '16px', p: 1.5, border: '1px solid rgba(70, 72, 75, 0.2)', display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
          <Typography variant="caption" sx={{ color: '#aaabaf', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.15em', px: 1.5, fontSize: '0.65rem' }}>
            Filter By
          </Typography>
          {['All', 'Income', 'Investment'].map((f) => (
            <Button
              key={f}
              onClick={() => setFilter(f as FilterType)}
              sx={{
                px: 3,
                py: 0.75,
                borderRadius: '999px',
                fontSize: '0.8rem',
                fontWeight: 600,
                color: filter === f ? '#003700' : '#f9f9fd',
                backgroundColor: filter === f ? '#5bff49' : 'rgba(35, 38, 42, 0.5)',
                '&:hover': {
                  backgroundColor: filter === f ? '#5bff49' : 'rgba(35, 38, 42, 0.8)',
                  color: filter === f ? '#003700' : '#5bff49',
                },
                transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                textTransform: 'none',
              }}
            >
              {f}
            </Button>
          ))}
        </Box>

        {/* Date Picker (Mock) */}
        <Box sx={{ backgroundColor: '#171a1d', borderRadius: '16px', p: 1.5, border: '1px solid rgba(70, 72, 75, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer', '&:hover': { backgroundColor: '#1d2024' }, transition: 'background 0.2s' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <CalendarMonthRoundedIcon sx={{ color: '#aaabaf' }} />
            <Box>
              <Typography variant="caption" sx={{ display: 'block', color: '#aaabaf', fontSize: '0.6rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                Timeframe
              </Typography>
              <Typography sx={{ color: '#f9f9fd', fontSize: '0.85rem', fontWeight: 700 }}>
                Last 30 Days
              </Typography>
            </Box>
          </Box>
          <ExpandMoreRoundedIcon sx={{ color: '#aaabaf' }} />
        </Box>
      </Box>

      {/* Transaction Table Canvas */}
      <Card sx={{ backgroundColor: '#171a1d', borderRadius: '24px', border: '1px solid rgba(70, 72, 75, 0.2)', overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.4)' }}>
        <TableContainer sx={{ overflowX: 'auto' }}>
          <Table sx={{ minWidth: { xs: 800, lg: 'auto' } }}>
            <TableHead>
              <TableRow sx={{ backgroundColor: 'rgba(17, 20, 23, 0.4)' }}>
                <TableCell sx={{ color: '#aaabaf', fontSize: '0.65rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.2em', border: 'none', py: 2.5, px: 3 }}>Status</TableCell>
                <TableCell sx={{ color: '#aaabaf', fontSize: '0.65rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.2em', border: 'none', py: 2.5 }}>Date & Time</TableCell>
                <TableCell sx={{ color: '#aaabaf', fontSize: '0.65rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.2em', border: 'none', py: 2.5 }}>Description</TableCell>
                <TableCell sx={{ color: '#aaabaf', fontSize: '0.65rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.2em', border: 'none', py: 2.5 }}>Category</TableCell>
                <TableCell sx={{ color: '#aaabaf', fontSize: '0.65rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.2em', border: 'none', py: 2.5, textAlign: 'right' }}>Amount</TableCell>
                <TableCell sx={{ color: '#aaabaf', fontSize: '0.65rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.2em', border: 'none', py: 2.5, px: 3, textAlign: 'right' }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {allTransactions.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} sx={{ border: 'none', py: 10, textAlign: 'center' }}>
                    <Typography sx={{ color: '#46484b', fontSize: '0.9rem' }}>No transactions found for this period.</Typography>
                  </TableCell>
                </TableRow>
              ) : (
                allTransactions.map((tx) => (
                  <TableRow
                    key={tx._id}
                    sx={{
                      '&:hover': { backgroundColor: 'rgba(35, 38, 42, 0.3)' },
                      transition: 'background 0.2s',
                      cursor: 'pointer',
                      '& td': { borderBottom: '1px solid rgba(70, 72, 75, 0.08)' },
                    }}
                  >
                    <TableCell sx={{ py: 3, px: 3 }}>
                      <Box sx={{ width: 40, height: 40, borderRadius: '12px', backgroundColor: tx._type === 'income' ? 'rgba(91, 255, 73, 0.1)' : 'rgba(255, 115, 81, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <CheckCircleRoundedIcon sx={{ fontSize: 20, color: tx._type === 'income' ? '#5bff49' : '#ff7351' }} />
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography sx={{ color: '#f9f9fd', fontSize: '0.85rem', fontWeight: 700 }}>
                        {new Date(tx.date).toLocaleDateString('en-IN', { month: 'short', day: '2-digit', year: 'numeric' })}
                      </Typography>
                      <Typography sx={{ color: '#aaabaf', fontSize: '0.75rem' }}>
                        {new Date(tx.date).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true })}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography sx={{ color: '#f9f9fd', fontSize: '0.85rem', fontWeight: 600 }}>
                        {'title' in tx ? tx.title : tx.name}
                      </Typography>
                      <Typography sx={{ color: '#aaabaf', fontSize: '0.75rem' }}>
                        Ref ID: {tx._id.slice(-6).toUpperCase()}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={'category' in tx ? tx.category : tx.type}
                        size="small"
                        sx={{
                          backgroundColor: tx._type === 'income' ? 'rgba(91, 255, 73, 0.1)' : 'rgba(35, 38, 42, 0.8)',
                          color: tx._type === 'income' ? '#5bff49' : '#aaabaf',
                          fontWeight: 700,
                          fontSize: '0.65rem',
                          textTransform: 'uppercase',
                          letterSpacing: '0.05em',
                          height: 24,
                        }}
                      />
                    </TableCell>
                    <TableCell sx={{ textAlign: 'right' }}>
                      <Typography sx={{ color: tx._type === 'income' ? '#5bff49' : '#f9f9fd', fontSize: '1.05rem', fontWeight: 800, fontFamily: 'Manrope' }}>
                        {tx._type === 'income' ? '+' : '-'}₹{tx.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                      </Typography>
                    </TableCell>
                    <TableCell sx={{ textAlign: 'right', px: 3 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
                        <IconButton
                          size="small"
                          onClick={(e) => { e.stopPropagation(); tx._type === 'income' ? onEditIncome(tx as Income) : onEditInvestment(tx as Investment); }}
                          sx={{ color: '#aaabaf', '&:hover': { color: '#5bff49', backgroundColor: 'rgba(91, 255, 73, 0.1)' } }}
                        >
                          <EditRoundedIcon sx={{ fontSize: 18 }} />
                        </IconButton>
                        <IconButton
                          size="small"
                          onClick={(e) => { e.stopPropagation(); tx._type === 'income' ? onDeleteIncome(tx._id) : onDeleteInvestment(tx._id); }}
                          sx={{ color: '#aaabaf', '&:hover': { color: '#ff7351', backgroundColor: 'rgba(255, 115, 81, 0.1)' } }}
                        >
                          <DeleteRoundedIcon sx={{ fontSize: 18 }} />
                        </IconButton>
                      </Box>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Pagination (Mock) */}
        <Box sx={{ py: 3, px: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'rgba(17, 20, 23, 0.3)' }}>
          <Typography variant="caption" sx={{ color: '#aaabaf', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Showing 1-{allTransactions.length} of {allTransactions.length} transactions
          </Typography>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <IconButton size="small" disabled sx={{ backgroundColor: '#23262a', color: '#46484b', borderRadius: '8px', border: '1px solid rgba(70, 72, 75, 0.2)' }}>
              <ExpandMoreRoundedIcon sx={{ transform: 'rotate(90deg)' }} />
            </IconButton>
            <Button sx={{ minWidth: 32, p: 0, height: 32, backgroundColor: '#5bff49', color: '#003700', fontWeight: 800, borderRadius: '8px', '&:hover': { backgroundColor: '#5bff49' } }}>1</Button>
            <IconButton size="small" disabled sx={{ backgroundColor: '#23262a', color: '#46484b', borderRadius: '8px', border: '1px solid rgba(70, 72, 75, 0.2)' }}>
              <ExpandMoreRoundedIcon sx={{ transform: 'rotate(-90deg)' }} />
            </IconButton>
          </Box>
        </Box>
      </Card>

      {/* Side Stats Bento */}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 3 }}>
        <Box sx={{ backgroundColor: '#171a1d', p: 3, borderRadius: '24px', border: '1px solid rgba(70, 72, 75, 0.2)' }}>
          <Typography variant="overline" sx={{ color: '#aaabaf', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.2em', fontSize: '0.65rem', display: 'block', mb: 2 }}>
            Net Inflow (30d)
          </Typography>
          <Typography variant="h4" sx={{ color: '#5bff49', fontWeight: 900, fontFamily: 'Manrope', mb: 2 }}>
            +₹{netInflow30d.toLocaleString('en-IN')}
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, backgroundColor: 'rgba(91, 255, 73, 0.1)', color: '#5bff49', px: 1.5, py: 0.5, borderRadius: '8px', width: 'fit-content' }}>
            <TrendingUpRoundedIcon sx={{ fontSize: 16 }} />
            <Typography sx={{ fontSize: '0.7rem', fontWeight: 700 }}>12% increase</Typography>
          </Box>
        </Box>

        <Box sx={{ backgroundColor: '#171a1d', p: 3, borderRadius: '24px', border: '1px solid rgba(70, 72, 75, 0.2)' }}>
          <Typography variant="overline" sx={{ color: '#aaabaf', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.2em', fontSize: '0.65rem', display: 'block', mb: 2 }}>
            Taxable Events
          </Typography>
          <Typography variant="h4" sx={{ color: '#f9f9fd', fontWeight: 900, fontFamily: 'Manrope', mb: 1 }}>
            {allTransactions.length}
          </Typography>
          <Typography sx={{ color: '#aaabaf', fontSize: '0.75rem' }}>
            Estimated liability: ₹{(netInflow30d * 0.1).toLocaleString('en-IN', { maximumFractionDigits: 0 })}
          </Typography>
        </Box>

        <Box sx={{ backgroundColor: '#171a1d', p: 3, borderRadius: '24px', border: '1px solid rgba(70, 72, 75, 0.2)', position: 'relative', overflow: 'hidden' }}>
          <Box sx={{ position: 'relative', zIndex: 1 }}>
            <Typography variant="overline" sx={{ color: '#aaabaf', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.2em', fontSize: '0.65rem', display: 'block', mb: 2 }}>
              Audit Health
            </Typography>
            <Typography variant="h4" sx={{ color: '#8ef9a5', fontWeight: 900, fontFamily: 'Manrope', mb: 1 }}>
              Verified
            </Typography>
            <Typography sx={{ color: '#aaabaf', fontSize: '0.75rem' }}>
              Last verified: 2h ago
            </Typography>
          </Box>
          <VerifiedUserRoundedIcon sx={{ position: 'absolute', bottom: -16, right: -16, fontSize: 120, color: 'rgba(91, 255, 73, 0.05)' }} />
        </Box>
      </Box>
    </Box>
  );
}
