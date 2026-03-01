import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Chip,
  Grid,
  Tooltip,
  Badge,
} from '@mui/material';
import AutoStoriesIcon from '@mui/icons-material/AutoStories';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import CalculateIcon from '@mui/icons-material/Calculate';
import FunctionsIcon from '@mui/icons-material/Functions';

const TOPIC_ICONS = [
  <AutoStoriesIcon sx={{ fontSize: 32 }} />,
  <TrendingUpIcon sx={{ fontSize: 32 }} />,
  <CalculateIcon sx={{ fontSize: 32 }} />,
  <FunctionsIcon sx={{ fontSize: 32 }} />,
];

const TOPIC_GRADIENTS = [
  'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
  'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
  'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
];

export default function TopicSelector({ topics, selected, onSelect, questionCounts }) {
  return (
    <Box>
      <Typography variant="h6" gutterBottom sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
        📚 Chọn chủ đề
      </Typography>
      <Grid container spacing={2}>
        {topics.map((topic, idx) => {
          const isSelected = selected === topic.id;
          const count = questionCounts?.[topic.id] || 0;
          return (
            <Grid item xs={12} sm={6} key={topic.id}>
              <Tooltip title={topic.description || ''} arrow placement="top">
                <Card
                  onClick={() => onSelect(isSelected ? null : topic.id)}
                  sx={{
                    cursor: 'pointer',
                    position: 'relative',
                    overflow: 'hidden',
                    transition: 'all 0.3s ease',
                    border: isSelected ? '3px solid #6C63FF' : '3px solid transparent',
                    transform: isSelected ? 'scale(1.02)' : 'scale(1)',
                    '&:hover': {
                      transform: 'scale(1.03)',
                      boxShadow: '0 8px 32px rgba(108,99,255,0.2)',
                    },
                  }}
                >
                  <Box
                    sx={{
                      position: 'absolute',
                      top: 0,
                      right: 0,
                      width: 80,
                      height: 80,
                      background: TOPIC_GRADIENTS[idx % 4],
                      borderBottomLeftRadius: '100%',
                      opacity: 0.15,
                    }}
                  />
                  <CardContent sx={{ py: 2.5, px: 2.5 }}>
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                      <Box
                        sx={{
                          p: 1,
                          borderRadius: 2,
                          background: TOPIC_GRADIENTS[idx % 4],
                          color: 'white',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          minWidth: 48,
                          minHeight: 48,
                        }}
                      >
                        {TOPIC_ICONS[idx % 4]}
                      </Box>
                      <Box sx={{ flex: 1 }}>
                        <Typography
                          variant="subtitle1"
                          fontWeight={600}
                          sx={{ lineHeight: 1.3, mb: 0.5 }}
                        >
                          {topic.name}
                        </Typography>
                        <Chip
                          label={`${count} câu hỏi`}
                          size="small"
                          sx={{
                            fontSize: '0.75rem',
                            height: 24,
                            background: isSelected
                              ? 'rgba(108,99,255,0.15)'
                              : 'rgba(0,0,0,0.06)',
                            color: isSelected ? '#6C63FF' : 'text.secondary',
                            fontWeight: 600,
                          }}
                        />
                      </Box>
                    </Box>
                  </CardContent>
                  {isSelected && (
                    <Box
                      sx={{
                        height: 4,
                        background: TOPIC_GRADIENTS[idx % 4],
                      }}
                    />
                  )}
                </Card>
              </Tooltip>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
}
