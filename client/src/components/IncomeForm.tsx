import { Box, Button, Card, CardContent, MenuItem, TextField, Typography, InputAdornment } from '@mui/material';
import { type FormEvent } from 'react';
import AttachMoneyRoundedIcon from '@mui/icons-material/AttachMoneyRounded';
import TitleRoundedIcon from '@mui/icons-material/TitleRounded';
import CategoryRoundedIcon from '@mui/icons-material/CategoryRounded';
import CalendarTodayRoundedIcon from '@mui/icons-material/CalendarTodayRounded';
import AddCircleOutlineRoundedIcon from '@mui/icons-material/AddCircleOutlineRounded';
import EditRoundedIcon from '@mui/icons-material/EditRounded';

type Props = {
  incomeForm: { title: string; amount: string; category: string; date: string };
  onChange: (name: string, value: string) => void;
  onSubmit: (event: FormEvent) => void;
  onCancel: () => void;
  editingIncomeId: string | null;
};

const categories = ['salary', 'freelance', 'business', 'investment', 'other'];

const IncomeForm = ({ incomeForm, onChange, onSubmit, onCancel, editingIncomeId }: Props) => {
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
                background: editingIncomeId ? 'rgba(100,150,255,0.15)' : 'rgba(57,255,20,0.12)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {editingIncomeId ? (
                <EditRoundedIcon sx={{ color: '#6496ff', fontSize: 20 }} />
              ) : (
                <AddCircleOutlineRoundedIcon sx={{ color: '#39FF14', fontSize: 20 }} />
              )}
            </Box>
            <Box>
              <Typography variant="h6" sx={{ color: '#E8F5E2' }}>
                {editingIncomeId ? 'Edit Income' : 'Add New Income'}
              </Typography>
              <Typography variant="body2" sx={{ fontSize: '0.72rem' }}>
                {editingIncomeId ? 'Update existing income record' : 'Track a new salary or income source'}
              </Typography>
            </Box>
          </Box>

          <Box component="form" onSubmit={onSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            <TextField
              label="Income Title"
              fullWidth
              value={incomeForm.title}
              onChange={(e) => onChange('title', e.target.value)}
              placeholder="e.g. Monthly Salary, Freelance Project"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <TitleRoundedIcon sx={{ color: '#7A9B6E', fontSize: 18 }} />
                  </InputAdornment>
                ),
              }}
            />

            <TextField
              label="Amount (₹)"
              type="number"
              fullWidth
              value={incomeForm.amount}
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

            <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
              <TextField
                label="Category"
                select
                fullWidth
                value={incomeForm.category}
                onChange={(e) => onChange('category', e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <CategoryRoundedIcon sx={{ color: '#7A9B6E', fontSize: 18 }} />
                    </InputAdornment>
                  ),
                }}
              >
                {categories.map((item) => (
                  <MenuItem key={item} value={item} sx={{ fontSize: '0.85rem' }}>
                    {item.charAt(0).toUpperCase() + item.slice(1)}
                  </MenuItem>
                ))}
              </TextField>

              <TextField
                type="date"
                label="Date"
                fullWidth
                InputLabelProps={{ shrink: true }}
                value={incomeForm.date}
                onChange={(e) => onChange('date', e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <CalendarTodayRoundedIcon sx={{ color: '#7A9B6E', fontSize: 18 }} />
                    </InputAdornment>
                  ),
                }}
              />
            </Box>

            <Box sx={{ display: 'flex', gap: 2, mt: 1 }}>
              <Button type="submit" variant="contained" fullWidth size="large">
                {editingIncomeId ? 'Update Income' : 'Add Income'}
              </Button>
              {editingIncomeId && (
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

export default IncomeForm;
