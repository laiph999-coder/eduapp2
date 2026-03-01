import React, { useState, useEffect, useCallback } from 'react';
import {
  ThemeProvider,
  CssBaseline,
  Box,
  Typography,
  Fade,
  CircularProgress,
  Alert,
} from '@mui/material';

import theme from './theme';
import { TOPIC_COLORS } from './theme';
import Sidebar, { SIDEBAR_WIDTH } from './components/Sidebar';
import Header from './components/Header';
import ProblemConfigurator from './components/ProblemConfigurator';
import ExamView from './components/ExamView';
import {
  getTopics,
  getQuestionTypes,
  getDifficulties,
  getStats,
  generateExamCustom,
} from './services/api';

const DEFAULT_SPEC = { topic_id: null, question_type: null, difficulty: null };
const MIN_PROBLEMS = 1;
const MAX_PROBLEMS = 22;

function App() {
  // Data
  const [topics, setTopics] = useState([]);
  const [questionTypes, setQuestionTypes] = useState([]);
  const [difficulties, setDifficulties] = useState([]);
  const [stats, setStats] = useState(null);
  const [questionCounts, setQuestionCounts] = useState({});

  // Problem configuration
  const [problemCount, setProblemCount] = useState(5);
  const [problemSpecs, setProblemSpecs] = useState(
    Array.from({ length: 5 }, () => ({ ...DEFAULT_SPEC }))
  );

  // Results
  const [examQuestions, setExamQuestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [examGenerated, setExamGenerated] = useState(false);

  // Sidebar
  const [selectedTopic, setSelectedTopic] = useState(null);

  // Load initial data
  useEffect(() => {
    Promise.all([getTopics(), getQuestionTypes(), getDifficulties(), getStats()])
      .then(([topicsRes, typesRes, diffsRes, statsRes]) => {
        setTopics(topicsRes.data);
        setQuestionTypes(typesRes.data);
        setDifficulties(diffsRes.data);
        setStats(statsRes.data);

        const counts = {};
        if (statsRes.data?.by_topic) {
          Object.entries(statsRes.data.by_topic).forEach(([tid, cnt]) => {
            counts[parseInt(tid)] = cnt;
          });
        }
        setQuestionCounts(counts);
      })
      .catch(() => setError('Không thể kết nối đến server. Vui lòng kiểm tra backend.'));
  }, []);

  // Sync problemSpecs array when count changes
  const adjustSpecs = useCallback((newCount) => {
    setProblemSpecs((prev) => {
      if (newCount > prev.length) {
        // Add specs with same config as last item (or default)
        const lastSpec = prev.length > 0 ? prev[prev.length - 1] : DEFAULT_SPEC;
        return [
          ...prev,
          ...Array.from({ length: newCount - prev.length }, () => ({ ...lastSpec })),
        ];
      }
      return prev.slice(0, newCount);
    });
  }, []);

  const handleIncrement = () => {
    if (problemCount < MAX_PROBLEMS) {
      const next = problemCount + 1;
      setProblemCount(next);
      adjustSpecs(next);
    }
  };

  const handleDecrement = () => {
    if (problemCount > MIN_PROBLEMS) {
      const next = problemCount - 1;
      setProblemCount(next);
      adjustSpecs(next);
    }
  };

  const handleUpdateSpec = (index, specOrField, value) => {
    setProblemSpecs((prev) => {
      const updated = [...prev];
      if (typeof specOrField === 'object' && specOrField !== null) {
        // Called with full spec object: onUpdateSpec(idx, { ...spec, field: val })
        updated[index] = specOrField;
      } else {
        // Called with field name: onUpdateSpec(idx, 'field', val)
        updated[index] = { ...updated[index], [specOrField]: value };
      }
      return updated;
    });
  };

  // When clicking a topic in sidebar, apply to all "random" specs
  const handleSidebarTopicClick = (topicId) => {
    setSelectedTopic(topicId);
    if (!examGenerated) {
      setProblemSpecs((prev) =>
        prev.map((spec) =>
          spec.topic_id === null ? { ...spec, topic_id: topicId } : spec
        )
      );
    }
  };

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    try {
      const payload = {
        problems: problemSpecs.map((s) => ({
          topic_id: s.topic_id || null,
          question_type: s.question_type || null,
          difficulty: s.difficulty || null,
        })),
      };
      const res = await generateExamCustom(payload);
      setExamQuestions(res.data.questions);
      setExamGenerated(true);
    } catch (err) {
      setError('Có lỗi khi tạo đề thi. Vui lòng thử lại.');
    }
    setLoading(false);
  };

  const handleBack = () => {
    setExamGenerated(false);
    setExamQuestions([]);
    setError(null);
  };

  const handleExportPdf = (element) => {
    import('html2pdf.js').then((html2pdfModule) => {
      const html2pdf = html2pdfModule.default;
      const opt = {
        margin: [10, 10, 10, 10],
        filename: 'de-kiem-tra-toan.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
        pagebreak: { mode: ['avoid-all', 'css', 'legacy'] },
      };
      html2pdf().set(opt).from(element).save();
    });
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#FAFAFA' }}>
        {/* Left Sidebar */}
        <Sidebar
          topics={topics}
          selectedTopic={selectedTopic}
          onSelectTopic={handleSidebarTopicClick}
          questionCounts={questionCounts}
          stats={stats}
        />

        {/* Main Content */}
        <Box
          sx={{
            flex: 1,
            ml: `${SIDEBAR_WIDTH}px`,
            display: 'flex',
            flexDirection: 'column',
            minHeight: '100vh',
          }}
        >
          {/* Top Header */}
          <Header
            problemCount={problemCount}
            onIncrement={handleIncrement}
            onDecrement={handleDecrement}
            onGenerate={handleGenerate}
            onBack={handleBack}
            loading={loading}
            examGenerated={examGenerated}
          />

          {/* Content area */}
          <Box sx={{ flex: 1, p: 3, overflow: 'auto' }}>
            {/* Error */}
            {error && (
              <Alert
                severity="error"
                sx={{ mb: 2, borderRadius: 2 }}
                onClose={() => setError(null)}
              >
                {error}
              </Alert>
            )}

            {/* Topic color indicator bar */}
            <Box
              sx={{
                display: 'flex',
                gap: 0,
                mb: 3,
                borderRadius: 2,
                overflow: 'hidden',
                height: 6,
              }}
            >
              {TOPIC_COLORS.map((tc, idx) => (
                <Box
                  key={idx}
                  sx={{
                    flex: 1,
                    bgcolor: tc.main,
                    transition: 'opacity 0.3s',
                  }}
                />
              ))}
            </Box>

            {/* Loading */}
            {loading && (
              <Box sx={{ textAlign: 'center', py: 8 }}>
                <CircularProgress size={40} sx={{ color: '#4A6CF7' }} />
                <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
                  Đang tạo đề thi...
                </Typography>
              </Box>
            )}

            {/* Configuration view (before generation) */}
            {!examGenerated && !loading && (
              <Fade in>
                <Box>
                  <Typography variant="h6" fontWeight={700} sx={{ mb: 2, color: '#1A1A2E' }}>
                    Cấu hình đề thi — {problemCount} câu
                  </Typography>
                  <ProblemConfigurator
                    problemSpecs={problemSpecs}
                    onUpdateSpec={handleUpdateSpec}
                    topics={topics}
                    questionTypes={questionTypes}
                    difficulties={difficulties}
                  />
                </Box>
              </Fade>
            )}

            {/* Exam result view (after generation) */}
            {examGenerated && !loading && (
              <Fade in>
                <Box>
                  {examQuestions.length === 0 ? (
                    <Alert severity="warning" sx={{ borderRadius: 2 }}>
                      Không tìm thấy câu hỏi phù hợp. Vui lòng quay lại và thay đổi cấu hình.
                    </Alert>
                  ) : (
                    <ExamView
                      questions={examQuestions}
                      topics={topics}
                      onExportPdf={handleExportPdf}
                    />
                  )}
                </Box>
              </Fade>
            )}
          </Box>

          {/* Footer */}
          <Box sx={{ textAlign: 'center', py: 2, borderTop: '1px solid rgba(0,0,0,0.06)' }}>
            <Typography variant="caption" color="text.secondary">
              Math Exam Generator • Hàm số bậc hai & Bất phương trình bậc hai
            </Typography>
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App;
