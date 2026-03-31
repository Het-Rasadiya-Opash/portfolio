import { Box, Button, Card, CardContent, TextField, Typography, InputAdornment } from '@mui/material';
import type { FormEvent } from 'react';
import AttachMoneyRoundedIcon from '@mui/icons-material/AttachMoneyRounded';
import ShowChartRoundedIcon from '@mui/icons-material/ShowChartRounded';
import CalendarTodayRoundedIcon from '@mui/icons-material/CalendarTodayRounded';
import NotesRoundedIcon from '@mui/icons-material/NotesRounded';
import AddCircleOutlineRoundedIcon from '@mui/icons-material/AddCircleOutlineRounded';
import EditRoundedIcon from '@mui/icons-material/EditRounded';
import LabelRoundedIcon from '@mui/icons-material/LabelRounded';

type Props = {
  investmentForm: { name: string; amount: string; type: string; date: string; description: string };
  onChange: (name: string, value: string) => void;
  onSubmit: (event: FormEvent) => void;
  onCancel: () => void;
  editingInvestmentId: string | null;
};

const InvestmentForm = ({ investmentForm, onChange, onSubmit, onCancel, editingInvestmentId }: Props) => {
  return (
    <Box sx={{ maxWidth: 560, mx: 'auto' }}>
      <Card>
        <CardContent sx={{ p: 3.5 }}>
          {/* Header */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: '10px',
                background: editingInvestmentId ? 'rgba(100,150,255,0.15)' : 'rgba(57,255,20,0.12)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {editingInvestmentId ? (
                <EditRoundedIcon sx={{ color: '#6496ff', fontSize: 20 }} />
              ) : (
                <AddCircleOutlineRoundedIcon sx={{ color: '#39FF14', fontSize: 20 }} />
              )}
            </Box>
            <Box>
              <Typography variant="h6" sx={{ color: '#E8F5E2' }}>
                {editingInvestmentId ? 'Edit Investment' : 'Add New Investment'}
              </Typography>
              <Typography variant="body2" sx={{ fontSize: '0.72rem' }}>
                {editingInvestmentId ? 'Update existing investment record' : 'Track stocks, bonds, crypto, and more'}
              </Typography>
            </Box>
          </Box>

          <Box component="form" onSubmit={onSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            <TextField
              label="Investment Name"
              fullWidth
              value={investmentForm.name}
              onChange={(e) => onChange('name', e.target.value)}
              placeholder="e.g. Apple Stock, Bitcoin, Index Fund"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <ShowChartRoundedIcon sx={{ color: '#7A9B6E', fontSize: 18 }} />
                  </InputAdornment>
                ),
              }}
            />

            <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
              <TextField
                label="Amount (₹)"
                type="number"
                fullWidth
                value={investmentForm.amount}
                onChange={(e) => onChange('amount', e.target.value)}
                placeholder="0.00"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <AttachMoneyRoundedIcon sx={{ color: '#7A9B6E', fontSize: 18 }} />
                    </InputAdornment>
                  ),
                }}
              />

              <TextField
                label="Type"
                fullWidth
                value={investmentForm.type}
                onChange={(e) => onChange('type', e.target.value)}
                placeholder="e.g. Stocks, Crypto"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LabelRoundedIcon sx={{ color: '#7A9B6E', fontSize: 18 }} />
                    </InputAdornment>
                  ),
                }}
              />
            </Box>

            <TextField
              type="date"
              label="Purchase Date"
              fullWidth
              InputLabelProps={{ shrink: true }}
              value={investmentForm.date}
              onChange={(e) => onChange('date', e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <CalendarTodayRoundedIcon sx={{ color: '#7A9B6E', fontSize: 18 }} />
                  </InputAdornment>
                ),
              }}
            />

            <TextField
              label="Description"
              multiline
              minRows={3}
              fullWidth
              value={investmentForm.description}
              onChange={(e) => onChange('description', e.target.value)}
              placeholder="Notes about this investment..."
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start" sx={{ alignSelf: 'flex-start', mt: 1.5 }}>
                    <NotesRoundedIcon sx={{ color: '#7A9B6E', fontSize: 18 }} />
                  </InputAdornment>
                ),
              }}
            />

            <Box sx={{ display: 'flex', gap: 2, mt: 1 }}>
              <Button type="submit" variant="contained" fullWidth size="large">
                {editingInvestmentId ? 'Update Investment' : 'Add Investment'}
              </Button>
              {editingInvestmentId && (
                <Button type="button" variant="outlined" fullWidth size="large" onClick={onCancel}>
                  Cancel
                </Button>
              )}
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default InvestmentForm;
