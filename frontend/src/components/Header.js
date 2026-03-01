import React from 'react';
import {
  Box,
  Typography,
  Button,
  IconButton,
} from '@mui/material';
import AutoFixHighIcon from '@mui/icons-material/AutoFixHigh';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CircularProgress from '@mui/material/CircularProgress';

export default function Header({
  problemCount,
  onIncrement,
  onDecrement,
  onGenerate,
  onBack,
  loading,
  examGenerated,
}) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        px: 3,
        py: 2,
        bgcolor: 'white',
        borderBottom: '1px solid rgba(0,0,0,0.08)',
        flexWrap: 'wrap',
      }}
    >
      {/* Back button when exam is generated */}
      {examGenerated && (
        <IconButton onClick={onBack} size="small" sx={{ mr: 0.5 }}>
          <ArrowBackIcon />
        </IconButton>
      )}

      {/* Title area */}
      <Box sx={{ mr: 2 }}>
        <Typography variant="h6" sx={{ fontWeight: 700, color: '#1A1A2E' }}>
          {examGenerated ? 'Kết quả đề thi' : 'Tạo đề thi'}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          Hàm số bậc hai & Bất phương trình
        </Typography>
      </Box>

      {/* Count +/- control */}
      {!examGenerated && (
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 0,
            bgcolor: '#F8F9FC',
            borderRadius: 2,
            border: '1px solid rgba(0,0,0,0.1)',
            overflow: 'hidden',
          }}
        >
          <IconButton
            size="small"
            onClick={onDecrement}
            disabled={problemCount <= 1}
            sx={{
              borderRadius: 0,
              width: 36,
              height: 36,
              '&:hover': { bgcolor: '#EBEEF5' },
            }}
          >
            <RemoveIcon fontSize="small" />
          </IconButton>
          <Box
            sx={{
              width: 60,
              textAlign: 'center',
              fontWeight: 700,
              fontSize: '0.95rem',
              color: '#1A1A2E',
              userSelect: 'none',
              borderLeft: '1px solid rgba(0,0,0,0.08)',
              borderRight: '1px solid rgba(0,0,0,0.08)',
              lineHeight: '36px',
            }}
          >
            {problemCount} câu
          </Box>
          <IconButton
            size="small"
            onClick={onIncrement}
            disabled={problemCount >= 22}
            sx={{
              borderRadius: 0,
              width: 36,
              height: 36,
              '&:hover': { bgcolor: '#EBEEF5' },
            }}
          >
            <AddIcon fontSize="small" />
          </IconButton>
        </Box>
      )}

      <Box sx={{ flex: 1 }} />

      {/* Generate button */}
      {!examGenerated && (
        <Button
          variant="contained"
          startIcon={loading ? <CircularProgress size={18} color="inherit" /> : <AutoFixHighIcon />}
          onClick={onGenerate}
          disabled={loading}
          sx={{
            bgcolor: '#4A6CF7',
            '&:hover': { bgcolor: '#3A5CE7' },
            '&:disabled': { bgcolor: 'rgba(0,0,0,0.12)' },
            fontWeight: 600,
            px: 3,
          }}
        >
          {loading ? 'Đang tạo...' : 'Tạo đề thi'}
        </Button>
      )}
    </Box>
  );
}
