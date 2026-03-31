/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useMemo } from "react";
import { Chart } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  LineElement,
  PointElement,
  BarElement,
  Title,
  Tooltip,
  Filler,
  LineController,
  BarController,
} from "chart.js";
import type { TooltipItem, Chart as ChartType } from "chart.js";
import type { Income } from "../api";
import { IconButton, Menu, MenuItem, Box, Tooltip as MuiTooltip } from "@mui/material";
import BarChartRoundedIcon from "@mui/icons-material/BarChartRounded";
import './IncomeChart.css';

// PRECISION.IO Colors
const PRIMARY = "#5bff49";
const ERROR = "#ff7351";
const GRID = "rgba(70, 72, 75, 0.2)";
const TEXT_MUTED = "#aaabaf";

const verticalLinePlugin = {
  id: 'verticalLine',
  afterDraw: (chart: ChartType<any>) => {
    const active = chart.tooltip?.active;
    if (active && Array.isArray(active) && active.length > 0) {
      const { ctx } = chart;
      const activePoint = active[0];
      const x = activePoint.element.x;
      const topY = chart.scales.y.top;
      const bottomY = chart.scales.y.bottom;

      ctx.save();
      ctx.beginPath();
      ctx.setLineDash([5, 5]);
      ctx.moveTo(x, topY);
      ctx.lineTo(x, bottomY);
      ctx.lineWidth = 1;
      ctx.strokeStyle = '#46484b'; // Outline color from theme
      ctx.stroke();
      ctx.restore();
    }
  }
};

ChartJS.register(
  CategoryScale,
  LinearScale,
  LineElement,
  PointElement,
  BarElement,
  LineController,
  BarController,
  Title,
  Tooltip,
  Filler,
  verticalLinePlugin
);

interface Props {
  incomes: Income[];
}

type Period = '1week' | 'monthly' | '3months' | '6months' | '1year' | 'all';
type ChartView = 'line' | 'area' | 'bar' | 'hollow' | 'candles' | 'baseline';

const IncomeChart = ({ incomes }: Props) => {
  const [selectedPeriod, setSelectedPeriod] = useState<Period>('monthly');
  const [chartView, setChartView] = useState<ChartView>('area');
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const filterIncomes = (incomes: Income[], period: Period): Income[] => {
    const now = new Date();
    let startDate: Date;

    switch (period) {
      case '1week':
        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        break;
      case 'monthly':
        startDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        break;
      case '3months':
        startDate = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
        break;
      case '6months':
        startDate = new Date(now.getTime() - 180 * 24 * 60 * 60 * 1000);
        break;
      case '1year':
        startDate = new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000);
        break;
      case 'all':
      default:
        return incomes;
    }

    const filtered = incomes.filter(income => new Date(income.date) >= startDate);
    return filtered.length > 0 ? filtered : incomes;
  };

  const groupData = (incomes: Income[], period: Period): Array<{ label: string; value: number; sortKey: string }> => {
    const grouped: { [key: string]: { value: number; sortKey: string } } = {};

    incomes.forEach((income) => {
      let key: string;
      let sortKey: string;
      const date = new Date(income.date);

      switch (period) {
        case '1week':
          key = date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
          sortKey = date.toISOString();
          break;
        case 'monthly':
          key = date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
          sortKey = date.toISOString();
          break;
        case '3months':
        case '6months': {
          const weekStart = new Date(date);
          weekStart.setDate(date.getDate() - date.getDay());
          key = `Week of ${weekStart.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}`;
          sortKey = weekStart.toISOString();
          break;
        }
        case '1year':
          key = date.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
          sortKey = date.toISOString();
          break;
        case 'all':
          key = date.getFullYear().toString();
          sortKey = date.getFullYear().toString();
          break;
        default:
          key = date.toLocaleString("default", { month: "short" });
          sortKey = date.toISOString();
      }

      if (!grouped[key]) {
        grouped[key] = { value: 0, sortKey };
      }
      grouped[key].value += income.amount;
    });

    return Object.entries(grouped)
      .map(([label, { value, sortKey }]) => ({ label, value, sortKey }))
      .sort((a, b) => a.sortKey.localeCompare(b.sortKey));
  };

  const chartData = useMemo(() => {
    const periods: Period[] = ['1week', 'monthly', '3months', '6months', '1year', 'all'];
    const data: Record<Period, { labels: string[], data: number[] }> = {} as any;

    periods.forEach(p => {
      const filtered = filterIncomes(incomes, p);
      const grouped = groupData(filtered, p);

      data[p] = {
        labels: grouped.map(item => item.label),
        data: grouped.map(item => item.value),
      };
    });

    return data;
  }, [incomes]);

  const currentLabels = chartData[selectedPeriod]?.labels || [];
  const currentData = chartData[selectedPeriod]?.data || [];

  const avgValue = useMemo(() => {
    if (currentData.length === 0) return 0;
    return currentData.reduce((s, v) => s + v, 0) / currentData.length;
  }, [currentData]);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: 'index' as const,
      intersect: false,
    },
    plugins: {
      tooltip: {
        enabled: true,
        backgroundColor: '#171a1d',
        titleColor: '#aaabaf',
        titleFont: { family: 'Manrope', size: 12, weight: 'bold' as any },
        bodyColor: '#f9f9fd',
        bodyFont: { family: 'Inter', size: 13 },
        borderColor: 'rgba(70, 72, 75, 0.4)',
        borderWidth: 1,
        padding: 12,
        cornerRadius: 8,
        displayColors: false,
        callbacks: {
          label: (context: TooltipItem<any>) => {
            const val = context.parsed.y;
            const prev = context.dataset.data[context.dataIndex - 1] as number | undefined;
            const prefix = (prev !== undefined && val !== null && val !== undefined && val < prev) ? '▼' : '▲';
            return `${prefix} ₹${val?.toLocaleString('en-IN') || '0'}`;
          }
        }
      },
      legend: { display: false }
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: TEXT_MUTED, font: { family: 'Inter', size: 10 } }
      },
      y: {
        position: 'right' as const,
        grid: { color: GRID },
        ticks: {
          color: TEXT_MUTED,
          font: { family: 'Inter', size: 10 },
          callback: (value: any) => typeof value === 'number' ? '₹' + (value / 1000).toFixed(0) + 'k' : value
        }
      }
    },
    elements: {
      point: {
        radius: chartView === 'candles' || chartView === 'hollow' ? 0 : 0,
        hoverRadius: 6,
        hoverBackgroundColor: '#fff',
        hoverBorderColor: PRIMARY,
        hoverBorderWidth: 3
      },
      line: { 
        tension: chartView === 'candles' ? 0 : 0.4,
        stepped: chartView === 'candles'
      }
    }
  };

  const data = {
    labels: currentLabels,
    datasets: [
      {
        label: "Income Trend",
        data: currentData,
        fill: chartView === 'area' || chartView === 'candles' || chartView === 'baseline',
        borderWidth: chartView === 'hollow' ? 2 : (chartView === 'candles' ? 1.5 : 2),
        tension: chartView === 'candles' ? 0 : 0.4,
        pointRadius: 0,
        // For Bar/Hollow
        borderRadius: 4,
        borderColor: (ctx: any) => {
          if (chartView === 'baseline') {
            const val = ctx.dataset?.data[ctx.index];
            return val >= avgValue ? PRIMARY : ERROR;
          }
          if (['area', 'line', 'candles'].includes(chartView)) {
            const p0 = ctx.p0?.parsed?.y ?? 0;
            const p1 = ctx.p1?.parsed?.y ?? 0;
            return (p1 >= p0) ? PRIMARY : ERROR;
          }
          return PRIMARY;
        },
        backgroundColor: (context: any) => {
          if (chartView === 'hollow') return 'transparent';
          if (chartView === 'bar') return PRIMARY + '40';
          const chart = context.chart;
          const { ctx, chartArea } = chart;
          if (!chartArea) return null;
          const gradient = ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
          
          if (chartView === 'baseline') {
            gradient.addColorStop(0, PRIMARY + '40');
            gradient.addColorStop(0.5, 'rgba(0,0,0,0)');
            gradient.addColorStop(1, ERROR + '40');
          } else {
            gradient.addColorStop(0, 'rgba(91, 255, 73, 0.15)');
            gradient.addColorStop(1, 'rgba(12, 14, 17, 0)');
          }
          return gradient;
        },
      },
    ],
  };

  const handleMenuClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = (view?: ChartView) => {
    if (view) setChartView(view);
    setAnchorEl(null);
  };

  return (
    <div className="finance-card">
      <div className="chart-header">
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <MuiTooltip title="Chart Type">
            <IconButton 
              onClick={handleMenuClick}
              size="small"
              sx={{ 
                color: '#aaabaf', 
                backgroundColor: 'rgba(17, 20, 23, 0.5)',
                border: '1px solid rgba(70, 72, 75, 0.2)',
                borderRadius: '8px',
                '&:hover': { color: PRIMARY, backgroundColor: 'rgba(91, 255, 73, 0.05)' }
              }}
            >
              <BarChartRoundedIcon fontSize="small" />
            </IconButton>
          </MuiTooltip>
          
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={() => handleMenuClose()}
            PaperProps={{
              sx: {
                backgroundColor: '#171a1d',
                border: '1px solid rgba(70, 72, 75, 0.2)',
                color: '#f9f9fd',
                minWidth: '150px',
                boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
              }
            }}
          >
            {[
              { id: 'area', label: 'Area' },
              { id: 'line', label: 'Line' },
              { id: 'bar', label: 'Bars' },
              { id: 'hollow', label: 'Hollow' },
              { id: 'candles', label: 'Candles' },
              { id: 'baseline', label: 'Baseline' },
            ].map((v) => (
              <MenuItem 
                key={v.id} 
                onClick={() => handleMenuClose(v.id as ChartView)}
                sx={{
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  color: chartView === v.id ? PRIMARY : '#aaabaf',
                  '&:hover': { backgroundColor: 'rgba(255,255,255,0.03)', color: PRIMARY }
                }}
              >
                {v.label}
              </MenuItem>
            ))}
          </Menu>
        </Box>

        <div className="time-tabs">
          {['1week', 'monthly', '3months', '6months', '1year', 'all'].map((p) => (
            <button
              key={p}
              className={selectedPeriod === p ? 'tab active' : 'tab'}
              onClick={() => setSelectedPeriod(p as Period)}
            >
              {p.replace('1week', '1W').replace('monthly', '1M').replace('3months', '3M').replace('6months', '6M').replace('1year', '1Y').toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <div className="chart-wrapper">
        <Chart 
          type={(chartView === 'bar' || chartView === 'hollow') ? 'bar' : 'line'} 
          data={data} 
          options={options as any} 
        />
      </div>
    </div>
  );
};

export default IncomeChart;
