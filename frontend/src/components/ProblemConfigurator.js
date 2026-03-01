import React from 'react';
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Select,
  MenuItem,
  FormControl,
  IconButton,
  Typography,
  Tooltip,
  Chip,
} from '@mui/material';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { TOPIC_COLORS } from '../theme';

export default function ProblemConfigurator({
  problemSpecs,
  onUpdateSpec,
  topics,
  questionTypes,
  difficulties,
}) {
  const handleCopyDown = (idx) => {
    const spec = problemSpecs[idx];
    const updated = problemSpecs.map((s, i) =>
      i > idx ? { ...spec } : s
    );
    // Update all rows below
    for (let i = idx + 1; i < updated.length; i++) {
      onUpdateSpec(i, updated[i]);
    }
  };

  return (
    <TableContainer
      component={Paper}
      elevation={0}
      sx={{
        borderRadius: 3,
        border: '1px solid rgba(0,0,0,0.08)',
        overflow: 'visible',
      }}
    >
      <Table size="small">
        <TableHead>
          <TableRow sx={{ bgcolor: '#F8F9FC' }}>
            <TableCell sx={{ width: 60, fontWeight: 600, fontSize: '0.8rem' }}>Câu</TableCell>
            <TableCell sx={{ fontWeight: 600, fontSize: '0.8rem' }}>Chủ đề</TableCell>
            <TableCell sx={{ fontWeight: 600, fontSize: '0.8rem' }}>Loại</TableCell>
            <TableCell sx={{ fontWeight: 600, fontSize: '0.8rem' }}>Độ khó</TableCell>
            <TableCell sx={{ width: 50 }} />
          </TableRow>
        </TableHead>
        <TableBody>
          {problemSpecs.map((spec, idx) => {
            const topicIdx = spec.topic_id
              ? topics.findIndex((t) => t.id === spec.topic_id)
              : -1;
            const tc = topicIdx >= 0 ? TOPIC_COLORS[topicIdx % TOPIC_COLORS.length] : null;

            return (
              <TableRow
                key={idx}
                sx={{
                  '&:hover': { bgcolor: 'rgba(74,108,247,0.02)' },
                  '& td': { py: 1 },
                }}
              >
                {/* Row number */}
                <TableCell>
                  <Chip
                    label={idx + 1}
                    size="small"
                    sx={{
                      fontWeight: 700,
                      height: 26,
                      minWidth: 32,
                      bgcolor: tc ? tc.main : '#F0F0F0',
                      color: tc ? tc.text : '#333',
                    }}
                  />
                </TableCell>

                {/* Topic select */}
                <TableCell>
                  <FormControl size="small" fullWidth>
                    <Select
                      value={spec.topic_id || ''}
                      onChange={(e) =>
                        onUpdateSpec(idx, { ...spec, topic_id: e.target.value || null })
                      }
                      displayEmpty
                      sx={{
                        fontSize: '0.82rem',
                        borderRadius: 1.5,
                        bgcolor: tc ? `${tc.main}60` : 'transparent',
                        '& .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(0,0,0,0.1)' },
                      }}
                    >
                      <MenuItem value="">
                        <em>Ngẫu nhiên</em>
                      </MenuItem>
                      {topics.map((t) => (
                        <MenuItem key={t.id} value={t.id}>
                          {t.name}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </TableCell>

                {/* Type select */}
                <TableCell>
                  <FormControl size="small" fullWidth>
                    <Select
                      value={spec.question_type || ''}
                      onChange={(e) =>
                        onUpdateSpec(idx, { ...spec, question_type: e.target.value || null })
                      }
                      displayEmpty
                      sx={{
                        fontSize: '0.82rem',
                        borderRadius: 1.5,
                        '& .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(0,0,0,0.1)' },
                      }}
                    >
                      <MenuItem value="">
                        <em>Ngẫu nhiên</em>
                      </MenuItem>
                      {questionTypes.map((t) => (
                        <MenuItem key={t.value} value={t.value}>
                          {t.label}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </TableCell>

                {/* Difficulty select */}
                <TableCell>
                  <FormControl size="small" fullWidth>
                    <Select
                      value={spec.difficulty || ''}
                      onChange={(e) =>
                        onUpdateSpec(idx, { ...spec, difficulty: e.target.value || null })
                      }
                      displayEmpty
                      sx={{
                        fontSize: '0.82rem',
                        borderRadius: 1.5,
                        '& .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(0,0,0,0.1)' },
                      }}
                    >
                      <MenuItem value="">
                        <em>Ngẫu nhiên</em>
                      </MenuItem>
                      {difficulties.map((d) => (
                        <MenuItem key={d.value} value={d.value}>
                          {d.label}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </TableCell>

                {/* Copy down */}
                <TableCell>
                  {idx < problemSpecs.length - 1 && (
                    <Tooltip title="Áp dụng cho các câu bên dưới">
                      <IconButton size="small" onClick={() => handleCopyDown(idx)}>
                        <ContentCopyIcon fontSize="small" sx={{ color: '#9CA3AF' }} />
                      </IconButton>
                    </Tooltip>
                  )}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
