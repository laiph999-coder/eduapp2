import React from 'react';
import { Box, Typography, Slider, Paper } from '@mui/material';
import QuizIcon from '@mui/icons-material/Quiz';

export default function CountSelector({ value, onChange, max }) {
  return (
    <Box>
      <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        🔢 Số lượng câu hỏi
      </Typography>
      <Paper
        elevation={0}
        sx={{
          p: 2.5,
          borderRadius: 3,
          background: 'rgba(108,99,255,0.04)',
          border: '1px solid rgba(108,99,255,0.1)',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <QuizIcon sx={{ color: '#6C63FF' }} />
          <Slider
            value={value}
            onChange={(e, val) => onChange(val)}
            min={1}
            max={max || 20}
            step={1}
            valueLabelDisplay="on"
            sx={{
              flex: 1,
              color: '#6C63FF',
              '& .MuiSlider-valueLabel': {
                background: '#6C63FF',
                borderRadius: 2,
              },
            }}
          />
          <Typography
            variant="h6"
            sx={{
              minWidth: 50,
              textAlign: 'center',
              color: '#6C63FF',
              fontWeight: 700,
            }}
          >
            {value}
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
}
