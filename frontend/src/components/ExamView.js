import React, { useRef } from 'react';
import {
  Box,
  Typography,
  Paper,
  Chip,
  Divider,
  Button,
  Radio,
  RadioGroup,
  FormControlLabel,
} from '@mui/material';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import { TOPIC_COLORS } from '../theme';

const DIFFICULTY_LABELS = { easy: 'Dễ', medium: 'Trung bình', hard: 'Khó' };
const TYPE_LABELS = { mcq: 'Trắc nghiệm', true_false: 'Đúng/Sai', essay: 'Tự luận' };

export default function ExamView({ questions, topics, onExportPdf }) {
  const examRef = useRef(null);

  const getTopicName = (topicId) => {
    const t = topics.find((tp) => tp.id === topicId);
    return t ? t.name : '';
  };

  const getTopicColor = (topicId) => {
    const idx = topics.findIndex((tp) => tp.id === topicId);
    return idx >= 0 ? TOPIC_COLORS[idx % TOPIC_COLORS.length] : TOPIC_COLORS[0];
  };

  const handleExport = () => {
    if (onExportPdf && examRef.current) {
      onExportPdf(examRef.current);
    }
  };

  return (
    <Box>
      {/* Export button */}
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
        <Button
          variant="contained"
          startIcon={<PictureAsPdfIcon />}
          onClick={handleExport}
          sx={{
            bgcolor: '#E85B6B',
            '&:hover': { bgcolor: '#D04A5A' },
            fontWeight: 600,
          }}
        >
          Xuất PDF
        </Button>
      </Box>

      {/* Printable exam content */}
      <Box ref={examRef}>
        {/* Exam header */}
        <Paper
          elevation={0}
          sx={{
            p: 3,
            mb: 3,
            borderRadius: 3,
            border: '1px solid rgba(0,0,0,0.08)',
            bgcolor: 'white',
            textAlign: 'center',
          }}
        >
          <Typography variant="h5" fontWeight={700} sx={{ color: '#1A1A2E', mb: 0.5 }}>
            ĐỀ KIỂM TRA TOÁN HỌC
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Hàm số bậc hai & Bất phương trình bậc hai
          </Typography>
          <Divider sx={{ my: 2 }} />
          <Box sx={{ display: 'flex', justifyContent: 'center', gap: 3 }}>
            <Typography variant="body2" color="text.secondary">
              Số câu: <strong>{questions.length}</strong>
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Họ và tên: ___________________________
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Lớp: __________
            </Typography>
          </Box>
        </Paper>

        {/* Questions */}
        {questions.map((q, idx) => {
          const tc = getTopicColor(q.topic_id);
          return (
            <Paper
              key={q.id || idx}
              elevation={0}
              sx={{
                mb: 2,
                borderRadius: 2,
                border: '1px solid rgba(0,0,0,0.08)',
                bgcolor: 'white',
                overflow: 'hidden',
              }}
            >
              {/* Question header */}
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  px: 2.5,
                  py: 1.5,
                  bgcolor: '#F8F9FC',
                  borderBottom: '1px solid rgba(0,0,0,0.06)',
                }}
              >
                <Chip
                  label={`Câu ${idx + 1}`}
                  size="small"
                  sx={{
                    fontWeight: 700,
                    bgcolor: tc.dark,
                    color: 'white',
                    height: 26,
                  }}
                />
                <Chip
                  label={TYPE_LABELS[q.question_type] || q.question_type}
                  size="small"
                  variant="outlined"
                  sx={{ height: 24, fontSize: '0.72rem' }}
                />
                <Chip
                  label={DIFFICULTY_LABELS[q.difficulty] || q.difficulty}
                  size="small"
                  sx={{
                    height: 24,
                    fontSize: '0.72rem',
                    bgcolor:
                      q.difficulty === 'easy' ? '#D5EAE3' :
                      q.difficulty === 'medium' ? '#FFF4D6' : '#F9DCDE',
                    color:
                      q.difficulty === 'easy' ? '#1D5C4A' :
                      q.difficulty === 'medium' ? '#7A5311' : '#8B2D3A',
                    fontWeight: 600,
                  }}
                />
                <Box sx={{ flex: 1 }} />
                <Typography variant="caption" sx={{ color: '#9CA3AF' }}>
                  {getTopicName(q.topic_id)}
                </Typography>
              </Box>

              {/* Question content */}
              <Box sx={{ px: 2.5, py: 2 }}>
                <Typography
                  variant="body1"
                  sx={{
                    lineHeight: 1.9,
                    whiteSpace: 'pre-wrap',
                    fontSize: '0.95rem',
                  }}
                >
                  {q.content}
                </Typography>

                {/* Question image */}
                {q.image_url && (
                  <Box sx={{ mt: 2, mb: 1, textAlign: 'center' }}>
                    <Box
                      component="img"
                      src={q.image_url}
                      alt="Hình minh họa"
                      sx={{
                        maxWidth: '100%',
                        maxHeight: 350,
                        borderRadius: 2,
                        border: '1px solid rgba(0,0,0,0.08)',
                      }}
                    />
                  </Box>
                )}

                {/* MCQ options (display only, not interactive) */}
                {q.question_type === 'mcq' && q.options && (
                  <Box sx={{ mt: 2, display: 'flex', flexDirection: 'column', gap: 0.8 }}>
                    {q.options.map((opt) => (
                      <Box
                        key={opt.label}
                        sx={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: 1.5,
                          py: 0.8,
                          px: 1.5,
                          borderRadius: 1.5,
                          bgcolor: 'rgba(0,0,0,0.02)',
                        }}
                      >
                        <Box
                          sx={{
                            width: 26,
                            height: 26,
                            borderRadius: '50%',
                            border: '2px solid rgba(0,0,0,0.15)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: 700,
                            fontSize: '0.78rem',
                            color: '#555',
                            flexShrink: 0,
                            mt: 0.2,
                          }}
                        >
                          {opt.label}
                        </Box>
                        <Typography variant="body2" sx={{ lineHeight: 1.7 }}>
                          {opt.text}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                )}

                {/* True/False statements (display only) */}
                {q.question_type === 'true_false' && q.options && (
                  <Box sx={{ mt: 2, display: 'flex', flexDirection: 'column', gap: 1 }}>
                    {q.options.map((opt) => (
                      <Box
                        key={opt.label}
                        sx={{
                          p: 1.5,
                          borderRadius: 1.5,
                          bgcolor: 'rgba(0,0,0,0.02)',
                        }}
                      >
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                          <Chip
                            label={opt.label.toUpperCase()}
                            size="small"
                            sx={{
                              fontWeight: 700,
                              height: 22,
                              minWidth: 28,
                              bgcolor: '#D8E3FF',
                              color: '#4A6CF7',
                            }}
                          />
                          <Typography variant="body2" sx={{ lineHeight: 1.6 }}>
                            {opt.statement}
                          </Typography>
                        </Box>
                        <Box sx={{ ml: 4.5, display: 'flex', gap: 3 }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                            <Box sx={{ width: 16, height: 16, border: '2px solid #ccc', borderRadius: '50%' }} />
                            <Typography variant="caption" color="text.secondary">Đúng</Typography>
                          </Box>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                            <Box sx={{ width: 16, height: 16, border: '2px solid #ccc', borderRadius: '50%' }} />
                            <Typography variant="caption" color="text.secondary">Sai</Typography>
                          </Box>
                        </Box>
                      </Box>
                    ))}
                  </Box>
                )}

                {/* Essay - blank answer area */}
                {q.question_type === 'essay' && (
                  <Box
                    sx={{
                      mt: 2,
                      p: 2,
                      minHeight: 80,
                      border: '1px dashed rgba(0,0,0,0.15)',
                      borderRadius: 2,
                      bgcolor: 'rgba(0,0,0,0.01)',
                    }}
                  >
                    <Typography variant="caption" color="text.secondary" sx={{ fontStyle: 'italic' }}>
                      Trình bày lời giải:
                    </Typography>
                  </Box>
                )}
              </Box>
            </Paper>
          );
        })}
      </Box>
    </Box>
  );
}
