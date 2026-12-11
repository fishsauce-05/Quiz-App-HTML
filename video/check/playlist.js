/**
 * Stickman Wrong-Answer Video Playlist Coordinator
 * Điều phối tự động các video MP4 chữa bài (mỗi câu 1 file q01.mp4..q70.mp4)
 * theo đúng danh sách các câu làm sai.
 */
(function (global) {
  const RELEASE_DOWNLOAD_ROOT = 'https://github.com/fishsauce-05/Quiz-App-HTML/releases/download/';
  const IS_LOCAL_HOST =
    typeof global !== 'undefined' &&
    global.location &&
    (global.location.protocol === 'file:' ||
      global.location.hostname === 'localhost' ||
      global.location.hostname === '127.0.0.1');

  const TTHCM_CHAPTERS = {
    tthcmChapter1: {
      localBase: 'video/check/tthcm/chapter1/',
      releaseBase: RELEASE_DOWNLOAD_ROOT + 'tthcm-check-ch1/',
      getBank: function () {
        return typeof tthcmChapter1 !== 'undefined' ? tthcmChapter1 : null;
      }
    },
    tthcmChapter2: {
      localBase: 'video/check/tthcm/chapter2/',
      releaseBase: RELEASE_DOWNLOAD_ROOT + 'tthcm-check-ch2/',
      getBank: function () {
        return typeof tthcmChapter2 !== 'undefined' ? tthcmChapter2 : null;
      }
    },
    tthcmChapter3: {
      localBase: 'video/check/tthcm/chapter3/',
      releaseBase: RELEASE_DOWNLOAD_ROOT + 'tthcm-check-ch3/',
      getBank: function () {
        return typeof tthcmChapter3 !== 'undefined' ? tthcmChapter3 : null;
      }
    },
    tthcmChapter4: {
      localBase: 'video/check/tthcm/chapter4/',
      releaseBase: RELEASE_DOWNLOAD_ROOT + 'tthcm-check-ch4/',
      getBank: function () {
        return typeof tthcmChapter4 !== 'undefined' ? tthcmChapter4 : null;
      }
    },
    tthcmChapter5: {
      localBase: 'video/check/tthcm/chapter5/',
      releaseBase: RELEASE_DOWNLOAD_ROOT + 'tthcm-check-ch5/',
      getBank: function () {
        return typeof tthcmChapter5 !== 'undefined' ? tthcmChapter5 : null;
      }
    },
    tthcmChapter6: {
      localBase: 'video/check/tthcm/chapter6/',
      releaseBase: RELEASE_DOWNLOAD_ROOT + 'tthcm-check-ch6/',
      getBank: function () {
        return typeof tthcmChapter6 !== 'undefined' ? tthcmChapter6 : null;
      }
    }
  };

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function formatLetter(idx) {
    return String.fromCharCode(65 + idx);
  }

  /**
   * Tìm file MP4 tương ứng cho một câu hỏi dựa theo bộ câu hỏi gốc.
   */
  function resolveQuestionVideo(subjectId, questionText) {
    if (!subjectId || subjectId.indexOf('tthcm') !== 0) return null;

    const direct = TTHCM_CHAPTERS[subjectId];
    const candidates = direct
      ? [direct]
      : Object.keys(TTHCM_CHAPTERS).map(function (k) { return TTHCM_CHAPTERS[k]; });

    for (let i = 0; i < candidates.length; i++) {
      const cfg = candidates[i];
      const bank = cfg && cfg.getBank();
      if (!Array.isArray(bank)) continue;
      const idx = bank.findIndex(function (q) {
        return q.question === questionText;
      });
      if (idx >= 0) {
        const filename = 'q' + pad2(idx + 1) + '.mp4';
        return {
          src: (IS_LOCAL_HOST ? cfg.localBase : cfg.releaseBase) + filename,
          fallbackSrc: IS_LOCAL_HOST ? cfg.releaseBase + filename : null,
          questionIndex: idx + 1
        };
      }
    }
    return null;
  }

  /**
   * Xây dựng danh sách phát gồm các video câu sai nối tiếp nhau (không chèn transition).
   * Ví dụ 3 câu sai -> [qA, qB, qC]
   */
  function buildPlaylist(subjectId, wrongRecords) {
    const queue = [];
    const matchedWrongs = [];

    wrongRecords.forEach(function (rec) {
      const resolved = resolveQuestionVideo(subjectId, rec.question);
      if (resolved) {
        matchedWrongs.push({ record: rec, video: resolved });
      }
    });

    matchedWrongs.forEach(function (item, idx) {
      queue.push({
        type: 'question',
        wrongNumber: idx + 1,
        totalWrongs: matchedWrongs.length,
        questionIndex: item.video.questionIndex,
        src: item.video.src,
        fallbackSrc: item.video.fallbackSrc,
        record: item.record
      });
    });

    return {
      queue: queue,
      matchedCount: matchedWrongs.length,
      totalWrongCount: wrongRecords.length
    };
  }

  /**
   * Khởi tạo bộ điều khiển trình phát video Stickman trong modal.
   */
  function createController(els) {
    let queue = [];
    let currentIndex = 0;

    function renderChips() {
      if (!els.chips) return;
      els.chips.replaceChildren();
      queue.forEach(function (item, idx) {
        if (item.type !== 'question') return;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'playlist-chip' + (idx === currentIndex ? ' active' : '');
        btn.textContent = 'Câu sai ' + item.wrongNumber + ' (Câu ' + item.questionIndex + ')';
        btn.addEventListener('click', function () {
          playAt(idx);
        });
        els.chips.appendChild(btn);
      });
    }

    function updateMeta(item) {
      if (!item) return;
      if (item.type === 'transition') {
        if (els.badge) els.badge.textContent = 'CHUYỂN CẢNH';
        if (els.status) els.status.textContent = 'Đang chuyển sang câu sai ' + item.toWrong + '...';
        if (els.detail) els.detail.style.display = 'none';
      } else {
        if (els.badge) {
          els.badge.textContent = 'CÂU SAI ' + item.wrongNumber + ' / ' + item.totalWrongs + ' (CÂU ' + item.questionIndex + ')';
        }
        if (els.status) {
          els.status.textContent = item.record.question;
        }
        if (els.detail && els.selectedText && els.correctText) {
          els.detail.style.display = 'grid';
          const sel = item.record.selected;
          const cor = item.record.correct;
          els.selectedText.textContent = formatLetter(sel) + '. ' + (item.record.answers[sel] || '');
          els.correctText.textContent = formatLetter(cor) + '. ' + (item.record.answers[cor] || '');
        }
      }

      if (els.prevBtn) {
        els.prevBtn.disabled = findAdjacentQuestion(-1) === -1;
      }
      if (els.nextBtn) {
        els.nextBtn.disabled = findAdjacentQuestion(1) === -1;
      }
      if (els.downloadLink) {
        els.downloadLink.href = item.src;
      }
      renderChips();
    }

    function findAdjacentQuestion(dir) {
      let i = currentIndex + dir;
      while (i >= 0 && i < queue.length) {
        if (queue[i].type === 'question') return i;
        i += dir;
      }
      return -1;
    }

    function playAt(index) {
      if (index < 0 || index >= queue.length) return;
      currentIndex = index;
      const item = queue[currentIndex];
      item.triedFallback = false;
      if (els.errorBox) els.errorBox.style.display = 'none';
      if (els.videoWrap) els.videoWrap.style.display = 'block';
      updateMeta(item);

      els.video.src = item.src;
      els.video.load();
      els.video.play().catch(function () {});
    }

    els.video.addEventListener('ended', function () {
      if (currentIndex + 1 < queue.length) {
        playAt(currentIndex + 1);
      } else if (els.status) {
        els.status.textContent = 'Đã phát hết toàn bộ video chữa câu sai!';
      }
    });

    els.video.addEventListener('error', function () {
      const item = queue[currentIndex];
      if (!item) return;
      if (item.fallbackSrc && !item.triedFallback) {
        item.triedFallback = true;
        if (els.downloadLink) els.downloadLink.href = item.fallbackSrc;
        els.video.src = item.fallbackSrc;
        els.video.load();
        els.video.play().catch(function () {});
        return;
      }
      if (els.errorBox) {
        els.errorBox.style.display = 'block';
        els.errorBox.textContent =
          'Không phát được file video ' + item.src + '. Hãy kiểm tra kết nối mạng hoặc GitHub Releases.';
      }
    });

    if (els.prevBtn) {
      els.prevBtn.addEventListener('click', function () {
        const prev = findAdjacentQuestion(-1);
        if (prev !== -1) playAt(prev);
      });
    }
    if (els.nextBtn) {
      els.nextBtn.addEventListener('click', function () {
        const next = findAdjacentQuestion(1);
        if (next !== -1) playAt(next);
      });
    }

    return {
      start: function (subjectId, subjectName, wrongRecords) {
        const built = buildPlaylist(subjectId, wrongRecords);
        queue = built.queue;
        currentIndex = 0;

        if (els.title) {
          els.title.textContent = 'Video Stickman chữa ' + wrongRecords.length + ' câu sai — ' + subjectName;
        }
        if (els.modal) {
          els.modal.classList.add('open');
          els.modal.setAttribute('aria-hidden', 'false');
        }

        if (!queue.length) {
          if (els.videoWrap) els.videoWrap.style.display = 'none';
          if (els.errorBox) {
            els.errorBox.style.display = 'block';
            els.errorBox.textContent = 'Môn này chưa có bộ video Stickman chữa bài riêng.';
          }
          return;
        }
        playAt(0);
      },
      close: function () {
        els.video.pause();
        els.video.removeAttribute('src');
        els.video.load();
        if (els.modal) {
          els.modal.classList.remove('open');
          els.modal.setAttribute('aria-hidden', 'true');
        }
      }
    };
  }

  global.StickmanPlaylist = {
    buildPlaylist: buildPlaylist,
    createController: createController,
    resolveQuestionVideo: resolveQuestionVideo
  };
})(window);
