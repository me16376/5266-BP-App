'use client';

import React from 'react';
import { toBengaliNumber } from '../lib/searchUtils';

export default function PracticeProgressPill({
  totalCount = 0,
  answeredCount = 0,
  rangeCount = 0
}) {
  const answeredSafe = (answeredCount !== undefined && answeredCount !== null && !isNaN(Number(answeredCount))) ? Number(answeredCount) : 0;
  const totalSafe = (totalCount !== undefined && totalCount !== null && !isNaN(Number(totalCount))) ? Number(totalCount) : 0;
  const remaining = Math.max(0, totalSafe - answeredSafe);

  const displayTotal = toBengaliNumber(totalSafe) || '০';
  const displayDone = toBengaliNumber(answeredSafe) || '০';
  const displayLeft = toBengaliNumber(remaining) || '০';
  const displayRange = toBengaliNumber(rangeCount) || '০';

  return (
    <div className="quiz-floating-progress-left" id="floatingProgressLeft" style={{ display: 'block' }}>
      <div className="quiz-progress-pill-badge" title="মোট প্রশ্ন, সম্পন্ন ও বাকি প্রশ্নের লাইভ হিসাব">
        {totalSafe > 200 ? (
          <>
            <span>মোট: <strong id="progressTotalQ">{displayTotal}</strong></span>
            {rangeCount > 0 && (
              <>
                <span className="quiz-pill-divider">|</span>
                <span>রেঞ্জ: <strong>{displayRange}</strong></span>
              </>
            )}
            <span className="quiz-pill-divider">|</span>
            <span>সম্পন্ন: <strong id="progressDoneQ">{displayDone || '০'}</strong></span>
            <span className="quiz-pill-divider">|</span>
            <span>বাকি: <strong id="progressLeftQ">{displayLeft || '০'}</strong></span>
          </>
        ) : (
          <>
            <span>মোট প্রশ্ন: <strong id="progressTotalQ">{displayTotal}</strong></span>
            <span className="quiz-pill-divider">|</span>
            <span>সম্পন্ন: <strong id="progressDoneQ">{displayDone || '০'}</strong></span>
            <span className="quiz-pill-divider">|</span>
            <span>বাকি: <strong id="progressLeftQ">{displayLeft || '০'}</strong></span>
          </>
        )}
      </div>
    </div>
  );
}
