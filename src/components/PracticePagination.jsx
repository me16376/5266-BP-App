'use client';

import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { toBengaliNumber } from '../lib/searchUtils';

export default function PracticePagination({
  currentPage = 0, // 0-based
  totalPages = 1,
  totalQuestions = 0,
  pageSize = 200,
  onPageChange
}) {
  if (totalPages <= 1) return null;

  const start = currentPage * pageSize + 1;
  const end = Math.min((currentPage + 1) * pageSize, totalQuestions);

  const handlePrev = () => {
    if (currentPage > 0) {
      if (onPageChange) onPageChange(currentPage - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages - 1) {
      if (onPageChange) onPageChange(currentPage + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '12px',
        marginTop: '32px',
        marginBottom: '20px',
        padding: '16px 20px',
        background: '#ffffff',
        borderRadius: '14px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)'
      }}
    >
      <button
        type="button"
        disabled={currentPage === 0}
        onClick={handlePrev}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          padding: '9px 18px',
          borderRadius: '9px',
          border: '1px solid #cbd5e1',
          background: currentPage === 0 ? '#f1f5f9' : '#ffffff',
          color: currentPage === 0 ? '#94a3b8' : '#0f172a',
          cursor: currentPage === 0 ? 'not-allowed' : 'pointer',
          fontWeight: 600,
          fontSize: '13.5px',
          transition: 'all 0.2s ease'
        }}
      >
        <ChevronLeft size={16} /> পূর্ববর্তী প্রশ্নসমূহ
      </button>

      <div style={{ textAlign: 'center', fontSize: '13.5px', color: '#475569', fontWeight: 600 }}>
        <span>বর্তমান রেঞ্জ: <strong style={{ color: 'var(--emerald-600, #059669)' }}>{toBengaliNumber(start)} - {toBengaliNumber(end)}</strong></span>
        <span style={{ margin: '0 8px', color: '#cbd5e1' }}>|</span>
        <span>মোট প্রশ্ন: <strong>{toBengaliNumber(totalQuestions)}</strong> টি</span>
        <span style={{ margin: '0 8px', color: '#cbd5e1' }}>|</span>
        <span>পৃষ্ঠা: <strong>{toBengaliNumber(currentPage + 1)} / {toBengaliNumber(totalPages)}</strong></span>
      </div>

      <button
        type="button"
        disabled={currentPage >= totalPages - 1}
        onClick={handleNext}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          padding: '9px 18px',
          borderRadius: '9px',
          border: '1px solid var(--emerald-600, #059669)',
          background: currentPage >= totalPages - 1 ? '#f1f5f9' : 'var(--emerald-600, #059669)',
          color: currentPage >= totalPages - 1 ? '#94a3b8' : '#ffffff',
          cursor: currentPage >= totalPages - 1 ? 'not-allowed' : 'pointer',
          fontWeight: 600,
          fontSize: '13.5px',
          transition: 'all 0.2s ease',
          boxShadow: currentPage >= totalPages - 1 ? 'none' : '0 2px 6px rgba(5, 150, 105, 0.2)'
        }}
      >
        পরবর্তী প্রশ্নসমূহ <ChevronRight size={16} />
      </button>
    </div>
  );
}

