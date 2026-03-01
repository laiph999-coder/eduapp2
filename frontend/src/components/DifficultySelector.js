import React from 'react';
import { Box, Typography, ToggleButton, ToggleButtonGroup } from '@mui/material';
import SignalCellularAlt1BarIcon from '@mui/icons-material/SignalCellularAlt1Bar';
import SignalCellularAlt2BarIcon from '@mui/icons-material/SignalCellularAlt2Bar';
import SignalCellularAltIcon from '@mui/icons-material/SignalCellularAlt';

const DIFF_CONFIG = {
  easy: {
    icon: <SignalCellularAlt1BarIcon />,
    color: '#4CAF50',
    bg: 'rgba(76,175,80,0.1)',
    label: '🟢 Dễ',
  },
  medium: {
    icon: <SignalCellularAlt2BarIcon />,
    color: '#FF9800',
    bg: 'rgba(255,152,0,0.1)',
    label: '🟡 Trung bình',
  },
  hard: {
    icon: <SignalCellularAltIcon />,
    color: '#F44336',
    bg: 'rgba(244,67,54,0.1)',
    label: '🔴 Khó',
  },
};

export default function DifficultySelector({ difficulties, selected, onSelect }) {
  return (
    <Box>
      <Typography variant="h6" gutterBottom sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
        ⚡ Độ khó
      </Typography>
      <ToggleButtonGroup
        value={selected}
        exclusive
        onChange={(e, val) => onSelect(val)}
        sx={{
          display: 'flex',
          gap: 1.5,
          '& .MuiToggleButtonGroup-grouped': {
            border: 'none !important',
            borderRadius: '14px !important',
            m: 0,
          },
        }}
      >
        {difficulties.map((d) => {
          const cfg = DIFF_CONFIG[d.value] || DIFF_CONFIG.easy;
          const isSelected = selected === d.value;
          return (
            <ToggleButton
              key={d.value}
              value={d.value}
              sx={{
                px: 3,
                py: 1.5,
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                background: isSelected ? cfg.bg : 'rgba(0,0,0,0.03)',
                border: isSelected ? `2px solid ${cfg.color} !important` : '2px solid transparent !important',
                color: isSelected ? cfg.color : 'text.secondary',
                fontWeight: 600,
                transition: 'all 0.25s ease',
                '&:hover': {
                  background: cfg.bg,
                },
                '&.Mui-selected': {
                  background: cfg.bg,
                  color: cfg.color,
                },
                '&.Mui-selected:hover': {
                  background: cfg.bg,
                },
              }}
            >
              {cfg.icon}
              <Typography variant="body2" fontWeight={600}>
                {cfg.label}
              </Typography>
            </ToggleButton>
          );
        })}
      </ToggleButtonGroup>
    </Box>
  );
}
