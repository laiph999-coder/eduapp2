import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Chip,
  Radio,
  RadioGroup,
  FormControlLabel,
  Button,
  Collapse,
  Divider,
  Alert,
  Paper,
  IconButton,
} from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import LightbulbIcon from '@mui/icons-material/Lightbulb';

const DIFFICULTY_COLORS = {
  easy: { bg: '#E8F5E9', color: '#2E7D32', label: 'Dễ' },
  medium: { bg: '#FFF3E0', color: '#E65100', label: 'Trung bình' },
  hard: { bg: '#FFEBEE', color: '#C62828', label: 'Khó' },
};

const TYPE_LABELS = {
  mcq: 'Trắc nghiệm',
  true_false: 'Đúng/Sai',
  essay: 'Tự luận',
};

export default function QuestionCard({ question, index, topicName }) {
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [tfAnswers, setTfAnswers] = useState({});
  const [showAnswer, setShowAnswer] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const diff = DIFFICULTY_COLORS[question.difficulty] || DIFFICULTY_COLORS.easy;

  const handleMCQSelect = (value) => {
    if (!submitted) setSelectedAnswer(value);
  };

  const handleTFSelect = (label, value) => {
    if (!submitted) {
      setTfAnswers((prev) => ({ ...prev, [label]: value === 'true' }));
    }
  };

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

  const isCorrectMCQ = (opt) => {
    return question.correct_answer === opt;
  };

  const getOptionStyle = (optLabel) => {
    if (!submitted) {
      return {
        border: selectedAnswer === optLabel ? '2px solid #6C63FF' : '2px solid transparent',
        background: selectedAnswer === optLabel ? 'rgba(108,99,255,0.08)' : 'rgba(0,0,0,0.02)',
      };
    }
    if (isCorrectMCQ(optLabel)) {
      return {
        border: '2px solid #4CAF50',
        background: 'rgba(76,175,80,0.1)',
      };
    }
    if (selectedAnswer === optLabel && !isCorrectMCQ(optLabel)) {
      return {
        border: '2px solid #F44336',
        background: 'rgba(244,67,54,0.1)',
      };
    }
    return {
      border: '2px solid transparent',
      background: 'rgba(0,0,0,0.02)',
    };
  };

  return (
    <Card
      sx={{
        mb: 3,
        overflow: 'visible',
        position: 'relative',
        transition: 'all 0.3s ease',
        '&:hover': { boxShadow: '0 8px 40px rgba(0,0,0,0.1)' },
      }}
    >
      {/* Header bar */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          px: 3,
          py: 1.5,
          background: 'linear-gradient(135deg, #f8f9ff 0%, #f0f2ff 100%)',
          borderBottom: '1px solid rgba(0,0,0,0.06)',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Chip
            label={`Câu ${index + 1}`}
            size="small"
            sx={{
              fontWeight: 700,
              background: 'linear-gradient(135deg, #6C63FF, #8B85FF)',
              color: 'white',
            }}
          />
          <Chip label={TYPE_LABELS[question.question_type]} size="small" variant="outlined" />
          {topicName && (
            <Chip
              label={topicName}
              size="small"
              sx={{ fontSize: '0.7rem', maxWidth: 200 }}
              variant="outlined"
            />
          )}
        </Box>
        <Chip
          label={diff.label}
          size="small"
          sx={{
            background: diff.bg,
            color: diff.color,
            fontWeight: 600,
          }}
        />
      </Box>

      <CardContent sx={{ px: 3, py: 2.5 }}>
        {/* Question text */}
        <Typography
          variant="body1"
          sx={{
            mb: 2.5,
            fontSize: '1.05rem',
            lineHeight: 1.8,
            whiteSpace: 'pre-wrap',
          }}
        >
          {question.content}
        </Typography>

        {/* Question image */}
        {question.image_url && (
          <Box sx={{ mb: 2, textAlign: 'center' }}>
            <Box
              component="img"
              src={question.image_url}
              alt="Hình minh họa"
              sx={{
                maxWidth: '100%',
                maxHeight: 400,
                borderRadius: 2,
                border: '1px solid rgba(0,0,0,0.1)',
              }}
            />
          </Box>
        )}

        {/* MCQ options */}
        {question.question_type === 'mcq' && question.options && (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            {question.options.map((opt) => (
              <Paper
                key={opt.label}
                onClick={() => handleMCQSelect(opt.label)}
                sx={{
                  p: 1.5,
                  px: 2,
                  cursor: submitted ? 'default' : 'pointer',
                  borderRadius: 3,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1.5,
                  transition: 'all 0.2s ease',
                  ...getOptionStyle(opt.label),
                  '&:hover': !submitted
                    ? {
                        background: 'rgba(108,99,255,0.06)',
                        transform: 'translateX(4px)',
                      }
                    : {},
                }}
                elevation={0}
              >
                <Box
                  sx={{
                    width: 32,
                    height: 32,
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 700,
                    fontSize: '0.85rem',
                    background:
                      submitted && isCorrectMCQ(opt.label)
                        ? '#4CAF50'
                        : submitted && selectedAnswer === opt.label
                        ? '#F44336'
                        : selectedAnswer === opt.label
                        ? '#6C63FF'
                        : 'rgba(0,0,0,0.08)',
                    color:
                      selectedAnswer === opt.label || (submitted && isCorrectMCQ(opt.label))
                        ? 'white'
                        : 'text.primary',
                    transition: 'all 0.25s ease',
                  }}
                >
                  {opt.label}
                </Box>
                <Typography variant="body2" sx={{ flex: 1 }}>
                  {opt.text}
                </Typography>
                {submitted && isCorrectMCQ(opt.label) && (
                  <CheckCircleIcon sx={{ color: '#4CAF50', fontSize: 20 }} />
                )}
                {submitted && selectedAnswer === opt.label && !isCorrectMCQ(opt.label) && (
                  <CancelIcon sx={{ color: '#F44336', fontSize: 20 }} />
                )}
              </Paper>
            ))}
          </Box>
        )}

        {/* True/False options */}
        {question.question_type === 'true_false' && question.options && (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
            {question.options.map((opt) => {
              const correctVal = question.correct_answer?.[opt.label];
              const userVal = tfAnswers[opt.label];
              const isCorrect = submitted && userVal === correctVal;
              const isWrong = submitted && userVal !== undefined && userVal !== correctVal;

              return (
                <Paper
                  key={opt.label}
                  sx={{
                    p: 2,
                    borderRadius: 3,
                    border: submitted
                      ? isCorrect
                        ? '2px solid #4CAF50'
                        : isWrong
                        ? '2px solid #F44336'
                        : '2px solid transparent'
                      : '2px solid transparent',
                    background: submitted
                      ? isCorrect
                        ? 'rgba(76,175,80,0.05)'
                        : isWrong
                        ? 'rgba(244,67,54,0.05)'
                        : 'rgba(0,0,0,0.02)'
                      : 'rgba(0,0,0,0.02)',
                  }}
                  elevation={0}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                    <Chip
                      label={opt.label.toUpperCase()}
                      size="small"
                      sx={{
                        fontWeight: 700,
                        minWidth: 32,
                        background: 'rgba(108,99,255,0.1)',
                        color: '#6C63FF',
                      }}
                    />
                    <Typography variant="body2" sx={{ flex: 1, lineHeight: 1.6 }}>
                      {opt.statement}
                    </Typography>
                  </Box>
                  <RadioGroup
                    row
                    value={tfAnswers[opt.label] !== undefined ? String(tfAnswers[opt.label]) : ''}
                    onChange={(e) => handleTFSelect(opt.label, e.target.value)}
                    sx={{ ml: 5 }}
                  >
                    <FormControlLabel
                      value="true"
                      control={<Radio size="small" color="success" />}
                      label={<Typography variant="body2">Đúng</Typography>}
                      disabled={submitted}
                    />
                    <FormControlLabel
                      value="false"
                      control={<Radio size="small" color="error" />}
                      label={<Typography variant="body2">Sai</Typography>}
                      disabled={submitted}
                    />
                  </RadioGroup>
                  {submitted && (
                    <Typography
                      variant="caption"
                      sx={{
                        ml: 5,
                        color: isCorrect ? '#4CAF50' : '#F44336',
                        fontWeight: 600,
                      }}
                    >
                      {isCorrect ? '✓ Chính xác' : `✗ Đáp án đúng: ${correctVal ? 'Đúng' : 'Sai'}`}
                    </Typography>
                  )}
                </Paper>
              );
            })}
          </Box>
        )}

        {/* Essay (just show question, no interaction) */}
        {question.question_type === 'essay' && (
          <Box
            sx={{
              p: 2,
              background: 'rgba(108,99,255,0.04)',
              borderRadius: 3,
              border: '1px dashed rgba(108,99,255,0.3)',
            }}
          >
            <Typography variant="body2" color="text.secondary" sx={{ fontStyle: 'italic' }}>
              💡 Đây là câu hỏi tự luận. Hãy suy nghĩ và trình bày lời giải trước khi xem đáp án.
            </Typography>
          </Box>
        )}

        {/* Actions */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mt: 2.5 }}>
          {question.question_type !== 'essay' && !submitted && (
            <Button
              variant="contained"
              onClick={handleSubmit}
              disabled={
                question.question_type === 'mcq'
                  ? !selectedAnswer
                  : Object.keys(tfAnswers).length === 0
              }
              sx={{
                background: 'linear-gradient(135deg, #6C63FF, #8B85FF)',
                '&:hover': { background: 'linear-gradient(135deg, #5B54E6, #7A74FF)' },
              }}
            >
              Kiểm tra
            </Button>
          )}
          {submitted && (
            <Button variant="outlined" onClick={handleReset} size="small">
              Làm lại
            </Button>
          )}
          <IconButton
            onClick={() => setShowAnswer(!showAnswer)}
            size="small"
            sx={{ ml: 'auto' }}
          >
            {showAnswer ? <VisibilityOffIcon /> : <VisibilityIcon />}
          </IconButton>
          <Typography variant="caption" color="text.secondary">
            {showAnswer ? 'Ẩn đáp án' : 'Xem đáp án'}
          </Typography>
        </Box>

        {/* Answer / Explanation */}
        <Collapse in={showAnswer}>
          <Divider sx={{ my: 2 }} />
          <Alert
            icon={<LightbulbIcon />}
            severity="info"
            sx={{ borderRadius: 3, '& .MuiAlert-message': { width: '100%' } }}
          >
            {question.question_type === 'mcq' && (
              <Typography variant="body2" sx={{ mb: 1 }}>
                <strong>Đáp án:</strong> {question.correct_answer}
              </Typography>
            )}
            {question.question_type === 'true_false' && question.correct_answer && (
              <Box sx={{ mb: 1 }}>
                <Typography variant="body2" fontWeight={600} sx={{ mb: 0.5 }}>
                  Đáp án:
                </Typography>
                {Object.entries(question.correct_answer).map(([k, v]) => (
                  <Typography key={k} variant="body2">
                    {k.toUpperCase()}: {v ? '✓ Đúng' : '✗ Sai'}
                  </Typography>
                ))}
              </Box>
            )}
            {question.question_type === 'essay' && question.correct_answer && (
              <Typography variant="body2" sx={{ mb: 1, whiteSpace: 'pre-wrap' }}>
                <strong>Lời giải:</strong> {question.correct_answer}
              </Typography>
            )}
            {question.explanation && (
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1, whiteSpace: 'pre-wrap' }}>
                <strong>Giải thích:</strong> {question.explanation}
              </Typography>
            )}
          </Alert>
        </Collapse>
      </CardContent>
    </Card>
  );
}
