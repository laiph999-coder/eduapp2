import React from 'react';
import { Box, Typography, ToggleButton, ToggleButtonGroup, Chip } from '@mui/material';
import CheckBoxIcon from '@mui/icons-material/CheckBox';
import RuleIcon from '@mui/icons-material/Rule';
import EditNoteIcon from '@mui/icons-material/EditNote';

const TYPE_CONFIG = {
  mcq: { icon: <CheckBoxIcon />, color: '#6C63FF', bg: 'rgba(108,99,255,0.1)' },
  true_false: { icon: <RuleIcon />, color: '#FF6584', bg: 'rgba(255,101,132,0.1)' },
  essay: { icon: <EditNoteIcon />, color: '#4CAF50', bg: 'rgba(76,175,80,0.1)' },
};

export default function TypeSelector({ types, selected, onSelect }) {
  return (
    <Box>
      <Typography variant="h6" gutterBottom sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
        📝 Loại câu hỏi
      </Typography>
      <ToggleButtonGroup
        value={selected}
        exclusive
        onChange={(e, val) => onSelect(val)}
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 1.5,
          '& .MuiToggleButtonGroup-grouped': {
            border: 'none !important',
            borderRadius: '14px !important',
            m: 0,
          },
        }}
      >
        {types.map((t) => {
          const cfg = TYPE_CONFIG[t.value] || TYPE_CONFIG.mcq;
          const isSelected = selected === t.value;
          return (
            <ToggleButton
              key={t.value}
              value={t.value}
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
                {t.label}
              </Typography>
            </ToggleButton>
          );
        })}
      </ToggleButtonGroup>
    </Box>
  );
}
