import React from 'react';
import {
  Box,
  Typography,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Chip,
  Divider,
  Button,
} from '@mui/material';
import AutoStoriesIcon from '@mui/icons-material/AutoStories';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import CalculateIcon from '@mui/icons-material/Calculate';
import FunctionsIcon from '@mui/icons-material/Functions';
import HomeIcon from '@mui/icons-material/Home';
import QuizIcon from '@mui/icons-material/Quiz';
import SettingsIcon from '@mui/icons-material/Settings';
import SchoolIcon from '@mui/icons-material/School';
import { TOPIC_COLORS } from '../theme';

const TOPIC_ICONS = [
  <AutoStoriesIcon fontSize="small" />,
  <TrendingUpIcon fontSize="small" />,
  <CalculateIcon fontSize="small" />,
  <FunctionsIcon fontSize="small" />,
];

const SIDEBAR_WIDTH = 280;

export default function Sidebar({
  topics,
  selectedTopic,
  onSelectTopic,
  questionCounts,
  stats,
}) {
  return (
    <Box
      sx={{
        width: SIDEBAR_WIDTH,
        minWidth: SIDEBAR_WIDTH,
        height: '100vh',
        bgcolor: '#FFFFFF',
        borderRight: '1px solid rgba(0,0,0,0.08)',
        display: 'flex',
        flexDirection: 'column',
        position: 'fixed',
        left: 0,
        top: 0,
        zIndex: 1200,
        overflow: 'auto',
      }}
    >
      {/* Logo / App Title */}
      <Box sx={{ px: 2.5, py: 2.5, display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Box
          sx={{
            width: 40,
            height: 40,
            borderRadius: 2,
            bgcolor: '#4A6CF7',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <SchoolIcon sx={{ color: 'white', fontSize: 24 }} />
        </Box>
        <Box>
          <Typography variant="subtitle1" sx={{ fontWeight: 700, lineHeight: 1.2, color: '#1A1A2E' }}>
            Math Exam
          </Typography>
          <Typography variant="caption" sx={{ color: '#6B7280' }}>
            Generator
          </Typography>
        </Box>
      </Box>

      <Divider />

      {/* Overview */}
      <List sx={{ px: 1, py: 1 }}>
        <ListItemButton
          selected={!selectedTopic}
          onClick={() => onSelectTopic(null)}
          sx={{
            borderRadius: 2,
            mb: 0.5,
            '&.Mui-selected': {
              bgcolor: 'rgba(74,108,247,0.08)',
              color: '#4A6CF7',
              '& .MuiListItemIcon-root': { color: '#4A6CF7' },
            },
            '&:hover': { bgcolor: 'rgba(74,108,247,0.04)' },
          }}
        >
          <ListItemIcon sx={{ minWidth: 36 }}>
            <HomeIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText
            primary="Tất cả chủ đề"
            primaryTypographyProps={{ fontSize: '0.9rem', fontWeight: 500 }}
          />
          {stats && (
            <Chip
              label={stats.total_questions}
              size="small"
              sx={{
                height: 22,
                fontSize: '0.75rem',
                fontWeight: 600,
                bgcolor: 'rgba(0,0,0,0.06)',
              }}
            />
          )}
        </ListItemButton>
      </List>

      {/* Topics */}
      <Box sx={{ px: 2.5, py: 1 }}>
        <Typography
          variant="caption"
          sx={{ color: '#9CA3AF', fontWeight: 600, letterSpacing: '0.5px', textTransform: 'uppercase' }}
        >
          Chủ đề
        </Typography>
      </Box>

      <List sx={{ px: 1, flex: 1 }}>
        {topics.map((topic, idx) => {
          const isSelected = selectedTopic === topic.id;
          const color = TOPIC_COLORS[idx % TOPIC_COLORS.length];
          const count = questionCounts?.[topic.id] || 0;

          return (
            <ListItemButton
              key={topic.id}
              selected={isSelected}
              onClick={() => onSelectTopic(isSelected ? null : topic.id)}
              sx={{
                borderRadius: 2,
                mb: 0.5,
                '&.Mui-selected': {
                  bgcolor: `${color.main}80`,
                  '& .MuiListItemIcon-root': { color: color.dark },
                  '& .MuiListItemText-primary': { color: color.text, fontWeight: 600 },
                },
                '&:hover': { bgcolor: `${color.main}40` },
              }}
            >
              <ListItemIcon sx={{ minWidth: 36 }}>
                <Box
                  sx={{
                    width: 28,
                    height: 28,
                    borderRadius: 1.5,
                    bgcolor: isSelected ? color.dark : color.main,
                    color: isSelected ? 'white' : color.dark,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {TOPIC_ICONS[idx % TOPIC_ICONS.length]}
                </Box>
              </ListItemIcon>
              <ListItemText
                primary={topic.name}
                primaryTypographyProps={{
                  fontSize: '0.85rem',
                  fontWeight: isSelected ? 600 : 400,
                  noWrap: true,
                }}
              />
              <Chip
                label={count}
                size="small"
                sx={{
                  height: 22,
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  bgcolor: isSelected ? `${color.dark}20` : 'rgba(0,0,0,0.06)',
                  color: isSelected ? color.dark : '#6B7280',
                }}
              />
            </ListItemButton>
          );
        })}
      </List>

      <Divider />

      {/* Stats summary */}
      {stats && (
        <Box sx={{ px: 2.5, py: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography variant="caption" color="text.secondary">Trắc nghiệm</Typography>
            <Typography variant="caption" fontWeight={600}>{stats.by_type?.mcq || 0}</Typography>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography variant="caption" color="text.secondary">Đúng/Sai</Typography>
            <Typography variant="caption" fontWeight={600}>{stats.by_type?.true_false || 0}</Typography>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography variant="caption" color="text.secondary">Tự luận</Typography>
            <Typography variant="caption" fontWeight={600}>{stats.by_type?.essay || 0}</Typography>
          </Box>
        </Box>
      )}
    </Box>
  );
}

export { SIDEBAR_WIDTH };
