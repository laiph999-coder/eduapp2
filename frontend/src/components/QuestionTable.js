import React, { useState } from 'react';
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Typography,
  IconButton,
  Collapse,
  Radio,
  RadioGroup,
  FormControlLabel,
  Button,
  Alert,
  Divider,
} from '@mui/material';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import LightbulbIcon from '@mui/icons-material/Lightbulb';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { TOPIC_COLORS } from '../theme';

const DIFFICULTY_CONFIG = {
  easy: { label: 'Dễ', color: '#3BA68C', bg: '#D5EAE3' },
  medium: { label: 'TB', color: '#F5A623', bg: '#FFF4D6' },
  hard: { label: 'Khó', color: '#E85B6B', bg: '#F9DCDE' },
};

const TYPE_LABELS = {
  mcq: 'Trắc nghiệm',
  true_false: 'Đúng/Sai',
  essay: 'Tự luận',
};

function QuestionRow({ question, index, topicName, topicColorIdx }) {
  const [open, setOpen] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [tfAnswers, setTfAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);

  const diff = DIFFICULTY_CONFIG[question.difficulty] || DIFFICULTY_CONFIG.easy;
  const topicColor = TOPIC_COLORS[topicColorIdx % TOPIC_COLORS.length];

  const handleSubmit = () => {
    setSubmitted(true);
    setShowAnswer(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setShowAnswer(false);
    setSelectedAnswer(null);
    setTfAnswers({});
  };

  const isCorrectMCQ = (opt) => question.correct_answer === opt;

  return (
    <>
      <TableRow
        hover
        onClick={() => setOpen(!open)}
        sx={{
          cursor: 'pointer',
          '&:hover': { bgcolor: 'rgba(74,108,247,0.03)' },
          '& td': { borderBottom: open ? 'none' : undefined },
        }}
      >
        <TableCell sx={{ width: 50 }}>
          <Typography variant="body2" fontWeight={600} color="text.secondary">
            {index + 1}
          </Typography>
        </TableCell>
        <TableCell>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box
              sx={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                bgcolor: topicColor.dark,
                flexShrink: 0,
              }}
            />
            <Typography
              variant="body2"
              sx={{
                maxWidth: 400,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {question.content}
            </Typography>
          </Box>
        </TableCell>
        <TableCell>
          <Chip
            label={topicName}
            size="small"
            sx={{
              fontSize: '0.72rem',
              height: 24,
              bgcolor: topicColor.main,
              color: topicColor.text,
              fontWeight: 600,
              maxWidth: 150,
            }}
          />
        </TableCell>
        <TableCell>
          <Chip
            label={TYPE_LABELS[question.question_type]}
            size="small"
            variant="outlined"
            sx={{ fontSize: '0.72rem', height: 24 }}
          />
        </TableCell>
        <TableCell>
          <Chip
            label={diff.label}
            size="small"
            sx={{
              fontSize: '0.72rem',
              height: 24,
              bgcolor: diff.bg,
              color: diff.color,
              fontWeight: 600,
            }}
          />
        </TableCell>
        <TableCell align="right" sx={{ width: 50 }}>
          <IconButton size="small">
            {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
          </IconButton>
        </TableCell>
      </TableRow>

      {/* Expanded row */}
      <TableRow>
        <TableCell colSpan={6} sx={{ py: 0, px: 0 }}>
          <Collapse in={open} timeout="auto" unmountOnExit>
            <Box sx={{ px: 4, py: 3, bgcolor: '#FAFBFF' }}>
              {/* Full question */}
              <Typography variant="body1" sx={{ mb: 2, lineHeight: 1.8, whiteSpace: 'pre-wrap' }}>
                {question.content}
              </Typography>

              {/* MCQ options */}
              {question.question_type === 'mcq' && question.options && (
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 2 }}>
                  {question.options.map((opt) => {
                    let borderColor = 'transparent';
                    let bgColor = 'white';
                    if (submitted && isCorrectMCQ(opt.label)) {
                      borderColor = '#3BA68C';
                      bgColor = '#D5EAE340';
                    } else if (submitted && selectedAnswer === opt.label) {
                      borderColor = '#E85B6B';
                      bgColor = '#F9DCDE40';
                    } else if (selectedAnswer === opt.label) {
                      borderColor = '#4A6CF7';
                      bgColor = '#D8E3FF40';
                    }
                    return (
                      <Box
                        key={opt.label}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (!submitted) setSelectedAnswer(opt.label);
                        }}
                        sx={{
                          p: 1.5,
                          px: 2,
                          borderRadius: 2,
                          border: `2px solid ${borderColor}`,
                          bgcolor: bgColor,
                          cursor: submitted ? 'default' : 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 1.5,
                          transition: 'all 0.2s',
                          '&:hover': !submitted ? { bgcolor: '#D8E3FF30' } : {},
                        }}
                      >
                        <Box
                          sx={{
                            width: 28,
                            height: 28,
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: 700,
                            fontSize: '0.8rem',
                            bgcolor:
                              submitted && isCorrectMCQ(opt.label) ? '#3BA68C' :
                              submitted && selectedAnswer === opt.label ? '#E85B6B' :
                              selectedAnswer === opt.label ? '#4A6CF7' : 'rgba(0,0,0,0.06)',
                            color:
                              (selectedAnswer === opt.label || (submitted && isCorrectMCQ(opt.label)))
                                ? 'white' : 'text.primary',
                          }}
                        >
                          {opt.label}
                        </Box>
                        <Typography variant="body2" sx={{ flex: 1 }}>{opt.text}</Typography>
                        {submitted && isCorrectMCQ(opt.label) && <CheckCircleIcon sx={{ color: '#3BA68C', fontSize: 18 }} />}
                        {submitted && selectedAnswer === opt.label && !isCorrectMCQ(opt.label) && <CancelIcon sx={{ color: '#E85B6B', fontSize: 18 }} />}
                      </Box>
                    );
                  })}
                </Box>
              )}

              {/* True/False */}
              {question.question_type === 'true_false' && question.options && (
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 2 }}>
                  {question.options.map((opt) => {
                    const correctVal = question.correct_answer?.[opt.label];
                    const userVal = tfAnswers[opt.label];
                    const isCorrect = submitted && userVal === correctVal;
                    const isWrong = submitted && userVal !== undefined && userVal !== correctVal;
                    return (
                      <Box key={opt.label} sx={{
                        p: 1.5, borderRadius: 2, bgcolor: 'white',
                        border: `2px solid ${isCorrect ? '#3BA68C' : isWrong ? '#E85B6B' : 'transparent'}`,
                      }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                          <Chip label={opt.label.toUpperCase()} size="small" sx={{ fontWeight: 700, minWidth: 28, bgcolor: '#D8E3FF', color: '#4A6CF7', height: 22 }} />
                          <Typography variant="body2">{opt.statement}</Typography>
                        </Box>
                        <RadioGroup
                          row
                          value={tfAnswers[opt.label] !== undefined ? String(tfAnswers[opt.label]) : ''}
                          onChange={(e) => {
                            e.stopPropagation();
                            if (!submitted) setTfAnswers(prev => ({ ...prev, [opt.label]: e.target.value === 'true' }));
                          }}
                          sx={{ ml: 4 }}
                        >
                          <FormControlLabel value="true" control={<Radio size="small" />} label="Đúng" disabled={submitted} />
                          <FormControlLabel value="false" control={<Radio size="small" />} label="Sai" disabled={submitted} />
                        </RadioGroup>
                        {submitted && (
                          <Typography variant="caption" sx={{ ml: 4, color: isCorrect ? '#3BA68C' : '#E85B6B', fontWeight: 600 }}>
                            {isCorrect ? '✓ Chính xác' : `✗ Đáp án: ${correctVal ? 'Đúng' : 'Sai'}`}
                          </Typography>
                        )}
                      </Box>
                    );
                  })}
                </Box>
              )}

              {/* Essay */}
              {question.question_type === 'essay' && (
                <Box sx={{ p: 2, bgcolor: '#D8E3FF30', borderRadius: 2, border: '1px dashed #4A6CF740', mb: 2 }}>
                  <Typography variant="body2" color="text.secondary" sx={{ fontStyle: 'italic' }}>
                    Câu hỏi tự luận — Hãy suy nghĩ trước khi xem đáp án.
                  </Typography>
                </Box>
              )}

              {/* Action buttons */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                {question.question_type !== 'essay' && !submitted && (
                  <Button
                    variant="contained"
                    size="small"
                    onClick={(e) => { e.stopPropagation(); handleSubmit(); }}
                    disabled={question.question_type === 'mcq' ? !selectedAnswer : Object.keys(tfAnswers).length === 0}
                    sx={{ bgcolor: '#4A6CF7', '&:hover': { bgcolor: '#3A5CE7' } }}
                  >
                    Kiểm tra
                  </Button>
                )}
                {submitted && (
                  <Button variant="outlined" size="small" onClick={(e) => { e.stopPropagation(); handleReset(); }}>
                    Làm lại
                  </Button>
                )}
                <Button
                  variant="text"
                  size="small"
                  startIcon={<VisibilityIcon />}
                  onClick={(e) => { e.stopPropagation(); setShowAnswer(!showAnswer); }}
                  sx={{ ml: 'auto', color: '#6B7280' }}
                >
                  {showAnswer ? 'Ẩn đáp án' : 'Xem đáp án'}
                </Button>
              </Box>

              {/* Answer / Explanation */}
              <Collapse in={showAnswer}>
                <Divider sx={{ my: 2 }} />
                <Alert
                  icon={<LightbulbIcon />}
                  severity="info"
                  sx={{
                    borderRadius: 2,
                    bgcolor: '#D8E3FF40',
                    border: '1px solid #D8E3FF',
                    '& .MuiAlert-icon': { color: '#4A6CF7' },
                  }}
                >
                  {question.question_type === 'mcq' && (
                    <Typography variant="body2"><strong>Đáp án:</strong> {question.correct_answer}</Typography>
                  )}
                  {question.question_type === 'true_false' && question.correct_answer && (
                    <Box>
                      <Typography variant="body2" fontWeight={600}>Đáp án:</Typography>
                      {Object.entries(question.correct_answer).map(([k, v]) => (
                        <Typography key={k} variant="body2">{k.toUpperCase()}: {v ? '✓ Đúng' : '✗ Sai'}</Typography>
                      ))}
                    </Box>
                  )}
                  {question.question_type === 'essay' && question.correct_answer && (
                    <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap' }}><strong>Lời giải:</strong> {question.correct_answer}</Typography>
                  )}
                  {question.explanation && (
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 1, whiteSpace: 'pre-wrap' }}>
                      <strong>Giải thích:</strong> {question.explanation}
                    </Typography>
                  )}
                </Alert>
              </Collapse>
            </Box>
          </Collapse>
        </TableCell>
      </TableRow>
    </>
  );
}

export default function QuestionTable({ questions, topics }) {
  const getTopicName = (topicId) => {
    const t = topics.find((tp) => tp.id === topicId);
    return t ? t.name : '';
  };

  const getTopicIndex = (topicId) => {
    const idx = topics.findIndex((tp) => tp.id === topicId);
    return idx >= 0 ? idx : 0;
  };

  return (
    <TableContainer
      component={Paper}
      elevation={0}
      sx={{
        borderRadius: 3,
        border: '1px solid rgba(0,0,0,0.08)',
        overflow: 'hidden',
      }}
    >
      <Table size="small">
        <TableHead>
          <TableRow sx={{ bgcolor: '#F8F9FC' }}>
            <TableCell sx={{ width: 50 }}>#</TableCell>
            <TableCell>Câu hỏi</TableCell>
            <TableCell sx={{ width: 160 }}>Chủ đề</TableCell>
            <TableCell sx={{ width: 120 }}>Loại</TableCell>
            <TableCell sx={{ width: 80 }}>Độ khó</TableCell>
            <TableCell sx={{ width: 50 }} />
          </TableRow>
        </TableHead>
        <TableBody>
          {questions.map((q, idx) => (
            <QuestionRow
              key={q.id}
              question={q}
              index={idx}
              topicName={getTopicName(q.topic_id)}
              topicColorIdx={getTopicIndex(q.topic_id)}
            />
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
