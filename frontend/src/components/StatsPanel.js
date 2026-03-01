import React from 'react';
import { Box, Paper, Typography, Grid, Chip } from '@mui/material';
import QuizIcon from '@mui/icons-material/Quiz';
import CategoryIcon from '@mui/icons-material/Category';
import BarChartIcon from '@mui/icons-material/BarChart';

export default function StatsPanel({ stats }) {
  if (!stats) return null;

  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        borderRadius: 4,
        background: 'linear-gradient(135deg, #f8f9ff 0%, #f0f2ff 100%)',
        border: '1px solid rgba(108,99,255,0.1)',
      }}
    >
      <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
        <BarChartIcon sx={{ color: '#6C63FF' }} /> Thống kê ngân hàng câu hỏi
      </Typography>
      <Grid container spacing={2}>
        <Grid item xs={4}>
          <Box sx={{ textAlign: 'center' }}>
            <QuizIcon sx={{ color: '#6C63FF', fontSize: 28, mb: 0.5 }} />
            <Typography variant="h5" fontWeight={700} color="primary">
              {stats.total_questions}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Tổng câu hỏi
            </Typography>
          </Box>
        </Grid>
        <Grid item xs={4}>
          <Box sx={{ textAlign: 'center' }}>
            <CategoryIcon sx={{ color: '#FF6584', fontSize: 28, mb: 0.5 }} />
            <Typography variant="h5" fontWeight={700} sx={{ color: '#FF6584' }}>
              {Object.keys(stats.by_topic || {}).length}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Chủ đề
            </Typography>
          </Box>
        </Grid>
        <Grid item xs={4}>
          <Box sx={{ textAlign: 'center' }}>
            <BarChartIcon sx={{ color: '#4CAF50', fontSize: 28, mb: 0.5 }} />
            <Typography variant="h5" fontWeight={700} sx={{ color: '#4CAF50' }}>
              {Object.keys(stats.by_type || {}).length}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Loại câu hỏi
            </Typography>
          </Box>
        </Grid>
      </Grid>
      <Box sx={{ mt: 2, display: 'flex', gap: 1, flexWrap: 'wrap', justifyContent: 'center' }}>
        {Object.entries(stats.by_type || {}).map(([type, count]) => (
          <Chip
            key={type}
            label={`${type === 'mcq' ? 'Trắc nghiệm' : type === 'true_false' ? 'Đúng/Sai' : 'Tự luận'}: ${count}`}
            size="small"
            variant="outlined"
            sx={{ fontWeight: 500 }}
          />
        ))}
      </Box>
    </Paper>
  );
}
