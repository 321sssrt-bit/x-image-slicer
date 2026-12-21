(() => {
  'use strict';

  const XSlicer = (globalThis.XSlicer = globalThis.XSlicer || {});

  function getLocale() {
    const raw = (
      (typeof document !== 'undefined' && document.documentElement && document.documentElement.lang) ||
      (typeof navigator !== 'undefined' && navigator.language) ||
      'en'
    )
      .trim()
      .toLowerCase();
    if (raw.startsWith('zh')) return 'zh';
    if (raw.startsWith('ja')) return 'ja';
    return 'en';
  }

  const MESSAGES = {
    zh: {
      // Toolbar entry
      entryAriaLabel: '切图（默认 8 张，可调 2～20 张）',
      entryTitle: '切图（左右等分 2～20 张，默认 8 张）',

      // Modal chrome & controls
      modalTitle: '切图',
      closeModalAria: '关闭切图窗口',
      sliceBadgeEqual: ({ count }) => `左右等分 1×${count}`,
      sliceBadgeMerged: ({ count, outputCount }) => `${count} 等分 · 合并后 ${outputCount} 张`,
      sliceBadgeInvalid: '切片数量无效',
      sliceBadgeExceedsWidth: '超出原图宽度',
      sliceBadgeZeroDim: '缩放后零尺寸',
      sourceBanner: ({ name, dimText }) => `发帖框原图 · ${name}${dimText}`,
      previewStripAria: '切片预览列表',
      fileInputAria: '选择单张静态原图',
      dropTitle: '选择或拖入图片',
      changeFile: '更换图片',
      decreaseCountAria: '减少切片数量',
      sliceCountAria: '切片数量',
      increaseCountAria: '增加切片数量',
      presetGroupAria: '推荐切片数量',
      presetAria: ({ count }) => `推荐切片数量 ${count} 张`,
      clearMerges: '清除合并',
      downloadRetainedSource: '下载保留的来源原图',
      cancel: '取消',
      close: '关闭',
      submitInsert: '填入发帖框',
      submitReplace: '确认替换并填入发帖框',
      submitInserted: '已填入，等待发布',
      submitReplaced: '已替换，等待发布',
      submitTargetInvalid: '目标已失效',
      submitUnconfirmed: '暂无法确认',
      submitFailed: '本次未完成',
      fixCarouselCrop: '调整为不裁边',

      // Dividers & crop hints
      mergeDividerTitle: '合并相邻两张切片',
      mergeDividerMinTitle: ({ min }) => `至少保留 ${min} 张切片，无法继续合并`,
      mergeDividerAria: ({ left, right }) => `合并第 ${left} 张与第 ${right} 张切片`,
      unmergeDividerTitle: '沿原有分割线拆回两张切片',
      unmergeDividerAria: ({ lineIndex, sliceIndex }) => `沿第 ${lineIndex} 条原有分割线拆回第 ${sliceIndex} 张切片`,
      cropLessThan1: '左右裁掉不足 1%',
      cropApproxPct: ({ pct }) => `左右约裁掉 ${pct}%`,
      cropCardNote: ({ desc }) => `按 X 网页端，\n${desc}`,
      cropSummary: ({ numbers }) => `按 X 网页端多图轮播，第 ${numbers.join('、')} 张切片会被居中裁掉左右边缘。`,
      cropUnfixableMerged:
        '保留当前合并时找不到不裁边的切法：被裁的合并切片太宽，或旁边没有可再合并的等分区域。可拆窄被裁的切片，或增加等分张数后重新合并；也可以直接填入。',
      cropUnfixableMax: ({ max }) => `即使切成 ${max} 张，X 网页端仍会裁边（原图太宽）；仍可直接填入。`,

      // Summary line
      scaleScaled: ({ pct }) => `已等比缩小（缩放比例 ${pct}）`,
      scaleUnscaled: '未缩小（保留原切片尺寸）',
      encodeJpeg: ({ quality }) => `JPEG 有损编码（编码质量参数 ${quality}）`,
      encodePng: 'PNG 无损编码',
      layoutMerged: ({ count, outputCount }) => `${count} 等分 · 合并后 ${outputCount} 张`,
      layoutEqual: ({ count }) => `1×${count}`,
      widthRange: ({ min, max }) => `${min}～${max}`,
      summaryLine: ({ w, h, count, format, layout, dims, scale, encode }) =>
        `${w} × ${h} px · ${count} 张 ${format} 切片（${layout}，${dims}） · ${scale} · ${encode}`,

      // Progress & modal statuses
      genEqual: ({ count }) => `正在本地解码并从原图左右等分为 ${count} 张切片（可随时取消）...`,
      genMerged: ({ count, outputCount }) =>
        `正在本地解码并从原图重新生成 ${outputCount} 张切片（${count} 等分 · 合并后 ${outputCount} 张，可随时取消）...`,
      progressDecoding: '正在本地解码原图，请稍候（可随时取消或关闭）...',
      progressAnalyzing: '正在检测原图透明通道（透明图将保留 PNG 透明背景）...',
      progressJpegLabel: ({ quality }) => `JPEG 质量参数 ${quality}`,
      progressScaleLabel: ({ pct }) => `缩放 ${pct}`,
      progressScaleOriginal: '原切片尺寸',
      progressEncoding: ({ total, round, scale, format, index }) =>
        `正在本地优化生成 ${total} 张切片（第 ${round} 轮 · ${scale} · ${format} · 第 ${index}/${total} 片）...`,
      targetInvalidatedMsg: ({ reason }) => `${reason} 请关闭窗口并从有效的新建帖子发帖框重新打开切图。`,
      singleFileOnly: '一次只能选择 1 张原图。',
      previewMismatch: '切片数量与当前预览不一致，请等待重新生成后再提交。',
      replaceUnsupported: '发帖框内图片不支持切分，请关闭后改用本地原图。',
      replaceErrorSuffix:
        '已保留发帖框原附件与文案（未移除也未替换）。请关闭窗口并在发帖框中手动移除原附件后，改用本地原文件切图。',
      replaceCountErrorSuffix: '已保留发帖框原附件与文案（未移除也未替换），请调整切片数量后重试。',
      unknownError: '处理图片时发生未知错误',
      unknownErrorRetry: '处理图片时发生未知错误，请更换图片后重试。',
      countUnavailableFallback: '当前切片数量无法生成。',
      submittingReplace: ({ count }) => `正在移除发帖框内原附件并替换为 ${count} 张切片，请勿重复操作...`,
      submittingInsert: ({ count }) => `正在向绑定的发帖框填入 ${count} 张切片，请勿重复操作...`,
      progressRemoving: ({ total }) => `正在移除原附件，准备填入 ${total} 张切片，请勿重复操作...`,
      progressUploading: ({ ready, total }) => `上传中：已就绪 ${ready} / ${total} 张切片，等待全部上传完成...`,
      progressPartial: ({ ready, total }) => `正在等待发帖框确认附件（当前 ${ready} / ${total} 张）...`,
      progressConfirming: ({ total }) => `正在确认 ${total} 张切片的上传就绪状态...`,
      replaceNote: '（已替换原附件）',
      draftNote: '（已保留原有文案）',
      uploadDoneCheckOrder: ({ count, replaceNote, draftNote }) =>
        `上传完成，共 ${count} 张${replaceNote}，请检查顺序后再发布${draftNote}。`,
      retainedGuide:
        '本次来源原图仅保存在当前窗口会话内存中（关闭窗口即释放，不做持久化存储），您可点击下方“下载保留的来源原图”保存后再到发帖框手动补传或调整。',
      manualCheckGuide: '原有文案与现存附件均已保留，请到发帖框手动核对处理。',
      postRemoveConfirmed: ({ count }) => `原附件已从发帖框移除，但后续切片提交或上传未完成（当前发帖框内共有 ${count} 张附件）。`,
      postRemoveUncertain: ({ count }) =>
        `已触发移除原附件，但无法确认原附件是否已安全移除（当前发帖框内可见 ${count} 张附件，平台可能仍在延迟处理或状态已变化）。`,
      postRemoveFull: ({ prefix, message, guide }) =>
        `${prefix}${message} 扩展不会自动重新上传原图、不会清空现有附件或部分成功的切片，也不会整组重传；原有文案已保留。${guide}`,

      // Composer feedback banner
      badgeSuccess: '已就绪',
      badgeWarning: '请核对',
      badgeError: '注意',
      badgeDefault: '切图状态',
      feedbackCloseAria: '关闭切图结果提示',
      feedbackSuccess: ({ count, replaceLabel, draftLabel }) =>
        `已填入 ${count} 张切片${replaceLabel}，等待发布${draftLabel}`,
      feedbackAttachmentsChanged: ({ count }) =>
        `检测到发帖框附件已变化（当前 ${count} 项），原切图填入结果不再适用，请手动核对后再发布。`,
      feedbackFileInputChanged: '检测到发帖框有新的文件变动，原切图填入结果已失效，请手动核对后再发布。',

      // Composer adapter validation & errors
      targetLost: '目标发帖框已关闭、被移除或已失效，已停止操作（不会转投其他发帖框）。',
      targetHidden: '目标发帖框已关闭、被隐藏或已失效，已停止操作（不会转投其他发帖框）。',
      targetIdentityChanged: '目标发帖框标识发生变化，无法确认唯一目标，已停止操作以防误投。',
      targetStructureChanged: '目标发帖框结构变化或无法唯一识别，已停止操作以防误投。',
      targetNotNewPost: '当前目标已不再是新建帖子发帖框，已停止操作。',
      conflictPoll: '当前发帖框已添加投票（与图片互斥），请先手动移除投票后再使用切图。',
      conflictMedia: '当前发帖框已有媒体附件（图片、视频或 GIF），请先手动清空现有附件后再试（不会自动覆盖或混入）。',
      noSlicesToInject: '未生成有效的切片文件，无法填入发帖框。',
      fileInputAssignFailed: ({ count }) =>
        `浏览器未能将全部 ${count} 张切片写入目标文件输入框，请重试或手动导入。`,
      fileInputDispatchFailed: ({ err }) => `触发目标发帖框上传失败：${err || '未知错误'}`,
      uploadErrorInComposer: ({ errText, ready, total }) =>
        `未完成：发帖框或页面出现上传错误${errText ? `（${errText}）` : ''}，当前仅就绪 ${ready} / ${total} 张。请检查并手动处理发帖框。`,
      timeoutUnconfirmed: ({ total, expected }) =>
        `暂无法确认上传状态（等待超时：已检测到 ${total} / ${expected} 张图片，但发帖框未给出可确认的上传就绪状态）。扩展未自动重传、清空附件或发布，请手动检查发帖框。`,
      timeoutNotReady: ({ ready, expected }) =>
        `等待超时：目标发帖框附件状态仍未确认就绪（当前就绪 ${ready} / ${expected} 张）。未自动重传或删除已有附件，请手动检查发帖框。`,
      noMediaAccepted: '未完成：目标发帖框未接收任何切片附件，可能已被平台拒绝或页面状态变化，请手动检查发帖框。',
      partialAccepted: ({ ready, expected }) =>
        `未完成：目标发帖框仅就绪 ${ready} / ${expected} 张切片（可能受账号单帖图数上限或平台拒传影响）。扩展未自动重传或删除已有附件，请自行处理后决定是否继续。`,
      orderTimeout: '顺序核验等待超时，请手动确认发帖框中附件是否按从左到右排列。',
      orderUnconfirmedSummary: ({ ready, draftPart, detail }) =>
        `上传完成，共 ${ready} 张，请检查顺序后再发布${draftPart}。${detail}`,
      orderMismatchSummary: ({ ready, draftPart, isContent, detail }) =>
        `上传已完成（共 ${ready} 张${draftPart}），但${isContent ? '检测到切片内容或顺序异常' : '检测到切片顺序错误'}：${detail} ${
          isContent
            ? '请在发帖框中手动核对切片画面与顺序后再发布（扩展未自动重传或删除已有附件）。'
            : '请在发帖框中手动检查并调整附件顺序后再发布（扩展未自动重传或删除已有附件）。'
        }`,
      draftPartComma: '，已保留原有文案',
      draftChangedStage: ({ hasDraft, stage }) =>
        hasDraft
          ? `未完成：检测到目标发帖框中的原有文案在${stage}发生变化或丢失，无法确认草稿完整保留。扩展已立即停止确认并保留页面现状（未覆盖内容，也未自动重传或删除附件），请手动核对发帖框。`
          : `未完成：检测到目标发帖框中的正文内容在${stage}发生意外变化，已立即停止确认并保留页面现状，请手动核对发帖框。`,
      stageChecking: '校验期间',
      stageFilling: '填入过程中',

      // Image processor validation
      countEmpty: ({ min, max }) => `切片数量不能为空：请输入 ${min}～${max} 之间的整数。`,
      countInvalid: ({ val, min, max }) =>
        `切片数量无效（“${val}”）：请输入 ${min}～${max} 之间的整数，不支持小数、科学计数法或非数字字符。`,
      countOutOfRange: ({ val, min, max }) => `切片数量超出范围（${val}）：请输入 ${min}～${max} 之间的整数。`,
      countInvalidGeneric: ({ min, max }) => `切片数量无效：请输入 ${min}～${max} 之间的整数。`,
      errEmptyFile: '未读取到有效图片文件或文件为空。',
      errSvgUnsupported: '不支持 SVG 矢量图，请选择单张静态位图（如 PNG、JPEG、WebP）。',
      errCorruptSmall: '文件过小或已损坏，无法作为静态位图读取。',
      errCorruptPng: 'PNG 文件头不完整或已损坏。',
      errCorruptPngIhdr: 'PNG 缺少 IHDR 头，文件可能已损坏。',
      errCorruptWebp: 'WebP 文件头不完整或已损坏。',
      errCorruptGif: 'GIF 文件头不完整或已损坏。',
      errVideoAvi: '不支持视频文件（AVI），请选择单张静态位图。',
      errVideoWebm: '不支持视频文件（WebM），请选择单张静态位图。',
      errAnimatedAvif: '不支持动态图片（AVIF 动画），请选择单张静态位图。',
      errHeicUnsupported: '不支持 HEIC/HEIF 格式，请先转换为 PNG、JPEG 或 WebP 静态位图。',
      errContainerUnsupported:
        '不支持视频或该容器格式，请选择单张静态位图（PNG、JPEG、WebP、BMP、静态 GIF、静态 AVIF）。',
      errFormatUnsupported:
        '不支持的文件格式或文件已损坏，请选择单张静态位图（PNG、JPEG、WebP、BMP、静态 GIF、静态 AVIF）。',
      errAnimatedGeneric: '不支持动态图片（APNG / 动态 WebP），请选择单张静态位图。',
      errAnimatedFormat: ({ format }) => `不支持动态图片（${format} 动画），请选择单张静态位图。`,
      errAnimatedGif: '不支持动态 GIF，请选择单张静态位图。',
      errGifNoFrames: 'GIF 文件未包含有效图像帧或已损坏。',
      errDecodeFailed: '图片文件已损坏或浏览器无法解码，请更换有效的静态位图。',
      errInvalidHeaderDims: '图片头声明尺寸无效，无法处理。',
      errInvalidDecodedDims: '图片解码后尺寸无效，无法处理。',
      errPixelsExceeded: ({ w, h, pixels, max }) => `原图总像素（${w}×${h} = ${pixels}）超过 ${max} 上限。`,
      errWidthTooSmall: ({ w, count }) => `原图有效宽度为 ${w} 像素，小于 ${count} 像素，无法等分为 ${count} 张。`,
      errZeroDim: '计算切片时出现零尺寸区域。',
      errScaledZeroHeight: '按比例缩小后输出高度将变为 0 px，无法生成有效切片，请减少切片数量或更换原图。',
      errScaledZeroWidth: ({ count, index, origW }) =>
        `当前切片数量（${count}）在缩放后会导致第 ${index} 片宽度变为 0 px（原区域宽度 ${origW} px），请减少切片数量或更换原图。`,
      errCanvasUnavailable: '浏览器无法创建图像处理画布。',
      errEncodeFailed: ({ mime }) => `切片编码失败（${mime}）。`,
      errMergeInvalid: ({ k, count }) => `合并的分割线无效（${k}）：${count} 等分只有第 1～${count - 1} 条分割线。`,
      errMergeMin: ({ min }) => `合并后至少保留 ${min} 张切片。`
    },

    en: {
      // Toolbar entry
      entryAriaLabel: 'Slice image (8 by default, 2–20 slices)',
      entryTitle: 'Slice image (2–20 slices, default 8)',

      // Modal chrome & controls
      modalTitle: 'Slice image',
      closeModalAria: 'Close image slicer',
      sliceBadgeEqual: ({ count }) => `Equal 1×${count}`,
      sliceBadgeMerged: ({ count, outputCount }) => `${count} splits · ${outputCount} merged`,
      sliceBadgeInvalid: 'Invalid count',
      sliceBadgeExceedsWidth: 'Exceeds image width',
      sliceBadgeZeroDim: 'Zero width after scale',
      sourceBanner: ({ name, dimText }) => `Composer image · ${name}${dimText}`,
      previewStripAria: 'Slice preview list',
      fileInputAria: 'Choose a single static image',
      dropTitle: 'Choose or drop an image',
      changeFile: 'Change image',
      decreaseCountAria: 'Decrease slice count',
      sliceCountAria: 'Slice count',
      increaseCountAria: 'Increase slice count',
      presetGroupAria: 'Recommended slice counts',
      presetAria: ({ count }) => `Recommended ${count} slices`,
      clearMerges: 'Reset',
      downloadRetainedSource: 'Download original',
      cancel: 'Cancel',
      close: 'Close',
      submitInsert: 'Insert',
      submitReplace: 'Replace',
      submitInserted: 'Inserted, ready to post',
      submitReplaced: 'Replaced, ready to post',
      submitTargetInvalid: 'Composer unavailable',
      submitUnconfirmed: 'Unconfirmed',
      submitFailed: 'Not completed',
      fixCarouselCrop: 'Fix crop',

      // Dividers & crop hints
      mergeDividerTitle: 'Merge adjacent slices',
      mergeDividerMinTitle: ({ min }) => `Keep at least ${min} slices`,
      mergeDividerAria: ({ left, right }) => `Merge slice ${left} and slice ${right}`,
      unmergeDividerTitle: 'Split back along original divider',
      unmergeDividerAria: ({ lineIndex, sliceIndex }) => `Split slice ${sliceIndex} along divider ${lineIndex}`,
      cropLessThan1: '<1% side-cropped',
      cropApproxPct: ({ pct }) => `~${pct}% side-cropped`,
      cropCardNote: ({ desc }) => `X web:\n${desc}`,
      cropSummary: ({ numbers }) => `In X's web carousel, slice(s) ${numbers.join(', ')} will be side-cropped.`,
      cropUnfixableMerged:
        'Cannot eliminate cropping while keeping current merges. Try unmerging wide slices, increasing split count, or insert as-is.',
      cropUnfixableMax: ({ max }) =>
        `Even at ${max} slices, X web will still side-crop this ultra-wide image. You can still insert as-is.`,

      // Summary line
      scaleScaled: ({ pct }) => `Scaled (${pct})`,
      scaleUnscaled: 'Original size',
      encodeJpeg: ({ quality }) => `JPEG (q=${quality})`,
      encodePng: 'Lossless PNG',
      layoutMerged: ({ count, outputCount }) => `${count} splits → ${outputCount}`,
      layoutEqual: ({ count }) => `1×${count}`,
      widthRange: ({ min, max }) => `${min}–${max}`,
      summaryLine: ({ w, h, count, format, layout, dims, scale, encode }) =>
        `${w} × ${h} px · ${count} ${format} slices (${layout}, ${dims}) · ${scale} · ${encode}`,

      // Progress & modal statuses
      genEqual: ({ count }) => `Slicing locally into ${count} equal pieces...`,
      genMerged: ({ count, outputCount }) => `Re-slicing from original into ${outputCount} pieces (${count} splits)...`,
      progressDecoding: 'Decoding image locally...',
      progressAnalyzing: 'Checking transparency (alpha images keep lossless PNG)...',
      progressJpegLabel: ({ quality }) => `JPEG q=${quality}`,
      progressScaleLabel: ({ pct }) => `scale ${pct}`,
      progressScaleOriginal: 'original size',
      progressEncoding: ({ total, round, scale, format, index }) =>
        `Optimizing ${total} slices (pass ${round} · ${scale} · ${format} · ${index}/${total})...`,
      targetInvalidatedMsg: ({ reason }) => `${reason} Close this window and reopen from a valid new-post composer.`,
      singleFileOnly: 'Please select only 1 image at a time.',
      previewMismatch: 'Slice count does not match the current preview. Wait for regeneration.',
      replaceUnsupported: 'This composer image cannot be sliced in-place. Close and select the local file instead.',
      replaceErrorSuffix:
        'Original attachment and draft were kept untouched. Remove it manually and select the local file instead.',
      replaceCountErrorSuffix: 'Original attachment and draft were kept untouched. Adjust slice count and try again.',
      unknownError: 'Failed to process image',
      unknownErrorRetry: 'Failed to process image. Please try another image.',
      countUnavailableFallback: 'Cannot generate slices with this count.',
      submittingReplace: ({ count }) => `Replacing composer image with ${count} slices...`,
      submittingInsert: ({ count }) => `Inserting ${count} slices into the post composer...`,
      progressRemoving: ({ total }) => `Removing original attachment before inserting ${total} slices...`,
      progressUploading: ({ ready, total }) => `Uploading: ${ready} / ${total} slices ready...`,
      progressPartial: ({ ready, total }) => `Waiting for composer to confirm attachments (${ready} / ${total})...`,
      progressConfirming: ({ total }) => `Confirming upload status for ${total} slices...`,
      replaceNote: ' (replaced original)',
      draftNote: ' (draft kept)',
      uploadDoneCheckOrder: ({ count, replaceNote, draftNote }) =>
        `Uploaded ${count} slices${replaceNote}. Please check order before posting${draftNote}.`,
      retainedGuide:
        'The original image is held in memory for this session only. Use "Download original image" below if you need to re-upload manually.',
      manualCheckGuide: 'Your draft text and existing attachments were kept. Please check the composer.',
      postRemoveConfirmed: ({ count }) =>
        `Original attachment was removed, but slice upload did not complete (${count} attachment(s) currently in composer).`,
      postRemoveUncertain: ({ count }) =>
        `Removal was triggered, but could not confirm completion (${count} attachment(s) visible in composer).`,
      postRemoveFull: ({ prefix, message, guide }) =>
        `${prefix} ${message} Draft text is preserved and no automatic retry was performed. ${guide}`,

      // Composer feedback banner
      badgeSuccess: 'Ready',
      badgeWarning: 'Check',
      badgeError: 'Error',
      badgeDefault: 'Slicer',
      feedbackCloseAria: 'Dismiss slice status notice',
      feedbackSuccess: ({ count, replaceLabel, draftLabel }) =>
        `Inserted ${count} slices${replaceLabel}, ready to post${draftLabel}`,
      feedbackAttachmentsChanged: ({ count }) =>
        `Composer attachments changed (${count} item(s) now). Please review before posting.`,
      feedbackFileInputChanged: 'New file changes detected in composer. Previous slice notice is no longer valid.',

      // Composer adapter validation & errors
      targetLost: 'Target post composer was closed or removed. Operation stopped.',
      targetHidden: 'Target post composer is no longer visible. Operation stopped.',
      targetIdentityChanged: 'Target post composer changed unexpectedly. Operation stopped.',
      targetStructureChanged: 'Target post composer structure changed. Operation stopped.',
      targetNotNewPost: 'Target is no longer a new-post composer. Operation stopped.',
      conflictPoll: 'A poll is attached (mutually exclusive with images). Remove the poll first.',
      conflictMedia: 'Composer already has media attached. Clear existing media first.',
      noSlicesToInject: 'No valid slice files were generated.',
      fileInputAssignFailed: ({ count }) => `Browser could not assign all ${count} slices to the composer file input.`,
      fileInputDispatchFailed: ({ err }) => `Failed to trigger composer upload: ${err || 'Unknown error'}`,
      uploadErrorInComposer: ({ errText, ready, total }) =>
        `Upload error detected${errText ? ` (${errText})` : ''}: ${ready} / ${total} slices ready. Please check the composer.`,
      timeoutUnconfirmed: ({ total, expected }) =>
        `Upload status unconfirmed (timed out with ${total} / ${expected} images visible). Please check the composer.`,
      timeoutNotReady: ({ ready, expected }) =>
        `Timed out waiting for upload confirmation (${ready} / ${expected} ready). Please check the composer.`,
      noMediaAccepted: 'Composer did not accept any sliced images. Please check the page and retry.',
      partialAccepted: ({ ready, expected }) =>
        `Only ${ready} / ${expected} slices became ready (possibly due to account limit or upload rejection). Please check the composer.`,
      orderTimeout: 'Timed out verifying slice order. Please confirm left-to-right order manually.',
      orderUnconfirmedSummary: ({ ready, draftPart, detail }) =>
        `Uploaded ${ready} slices${draftPart}. Please verify order manually. ${detail}`,
      orderMismatchSummary: ({ ready, draftPart, isContent, detail }) =>
        `Uploaded ${ready} slices${draftPart}, but ${isContent ? 'slice content/order mismatch detected' : 'slice order mismatch detected'}: ${detail}`,
      draftPartComma: ', draft kept',
      draftChangedStage: ({ hasDraft, stage }) =>
        hasDraft
          ? `Draft text changed unexpectedly during ${stage}. Operation stopped without altering your composer.`
          : `Composer text changed unexpectedly during ${stage}. Operation stopped.`,
      stageChecking: 'verification',
      stageFilling: 'upload',

      // Image processor validation
      countEmpty: ({ min, max }) => `Slice count cannot be empty. Enter an integer from ${min} to ${max}.`,
      countInvalid: ({ val, min, max }) => `Invalid slice count ("${val}"). Enter an integer from ${min} to ${max}.`,
      countOutOfRange: ({ val, min, max }) => `Slice count out of range (${val}). Enter an integer from ${min} to ${max}.`,
      countInvalidGeneric: ({ min, max }) => `Invalid slice count. Enter an integer from ${min} to ${max}.`,
      errEmptyFile: 'No valid image file was read or the file is empty.',
      errSvgUnsupported: 'SVG vector images are not supported. Choose a static raster image (PNG, JPEG, WebP).',
      errCorruptSmall: 'File is too small or corrupted to read as a static image.',
      errCorruptPng: 'PNG header is incomplete or corrupted.',
      errCorruptPngIhdr: 'PNG is missing an IHDR header and may be corrupted.',
      errCorruptWebp: 'WebP header is incomplete or corrupted.',
      errCorruptGif: 'GIF header is incomplete or corrupted.',
      errVideoAvi: 'AVI video files are not supported. Choose a single static image.',
      errVideoWebm: 'WebM video files are not supported. Choose a single static image.',
      errAnimatedAvif: 'Animated AVIF images are not supported. Choose a single static image.',
      errHeicUnsupported: 'HEIC/HEIF is not supported. Convert to PNG, JPEG, or WebP first.',
      errContainerUnsupported: 'Unsupported video or container format. Choose PNG, JPEG, WebP, BMP, static GIF, or static AVIF.',
      errFormatUnsupported: 'Unsupported or corrupted file format. Choose PNG, JPEG, WebP, BMP, static GIF, or static AVIF.',
      errAnimatedGeneric: 'Animated images (APNG / animated WebP) are not supported. Choose a static image.',
      errAnimatedFormat: ({ format }) => `Animated ${format} is not supported. Choose a single static image.`,
      errAnimatedGif: 'Animated GIF is not supported. Choose a single static image.',
      errGifNoFrames: 'GIF contains no valid image frames or is corrupted.',
      errDecodeFailed: 'Image is corrupted or could not be decoded by the browser.',
      errInvalidHeaderDims: 'Invalid image dimensions in file header.',
      errInvalidDecodedDims: 'Invalid decoded image dimensions.',
      errPixelsExceeded: ({ w, h, pixels, max }) => `Image pixels (${w}×${h} = ${pixels}) exceed the ${max} limit.`,
      errWidthTooSmall: ({ w, count }) => `Image width (${w} px) is smaller than ${count} slices.`,
      errZeroDim: 'Calculated slice has zero width or height.',
      errScaledZeroHeight: 'Scaled slice height would become 0 px. Reduce slice count or use another image.',
      errScaledZeroWidth: ({ count, index, origW }) =>
        `At ${count} slices, slice #${index} scales to 0 px wide (original ${origW} px). Reduce slice count or use another image.`,
      errCanvasUnavailable: 'Browser could not create an image processing canvas.',
      errEncodeFailed: ({ mime }) => `Failed to encode slice (${mime}).`,
      errMergeInvalid: ({ k, count }) => `Invalid divider (${k}): ${count} splits only have dividers 1–${count - 1}.`,
      errMergeMin: ({ min }) => `At least ${min} slices must remain after merging.`
    },

    ja: {
      // Toolbar entry
      entryAriaLabel: '画像を分割（初期 8 枚・2〜20 枚）',
      entryTitle: '画像を分割（2〜20 枚・初期 8 枚）',

      // Modal chrome & controls
      modalTitle: '画像を分割',
      closeModalAria: '画像分割ウィンドウを閉じる',
      sliceBadgeEqual: ({ count }) => `等分 1×${count}`,
      sliceBadgeMerged: ({ count, outputCount }) => `${count} 分割 · 結合後 ${outputCount} 枚`,
      sliceBadgeInvalid: '分割数が無効です',
      sliceBadgeExceedsWidth: '元の幅を超えています',
      sliceBadgeZeroDim: '縮小後の幅が 0 です',
      sourceBanner: ({ name, dimText }) => `投稿欄の元画像 · ${name}${dimText}`,
      previewStripAria: '分割プレビュー一覧',
      fileInputAria: '静止画を 1 枚選択',
      dropTitle: '画像を選択またはドロップ',
      changeFile: '画像を変更',
      decreaseCountAria: '分割数を減らす',
      sliceCountAria: '分割数',
      increaseCountAria: '分割数を増やす',
      presetGroupAria: 'おすすめの分割数',
      presetAria: ({ count }) => `おすすめ ${count} 分割`,
      clearMerges: '結合を解除',
      downloadRetainedSource: '元画像をダウンロード',
      cancel: 'キャンセル',
      close: '閉じる',
      submitInsert: '投稿に挿入',
      submitReplace: '投稿画像を置換',
      submitInserted: '挿入済み・投稿待ち',
      submitReplaced: '置換済み・投稿待ち',
      submitTargetInvalid: '投稿欄が無効です',
      submitUnconfirmed: '確認できません',
      submitFailed: '完了しませんでした',
      fixCarouselCrop: '切り抜きを解消',

      // Dividers & crop hints
      mergeDividerTitle: '隣り合う画像を結合',
      mergeDividerMinTitle: ({ min }) => `最小 ${min} 枚のためこれ以上結合できません`,
      mergeDividerAria: ({ left, right }) => `${left} 枚目と ${right} 枚目を結合`,
      unmergeDividerTitle: '元の分割線で再分割',
      unmergeDividerAria: ({ lineIndex, sliceIndex }) => `${sliceIndex} 枚目を元の分割線 ${lineIndex} で再分割`,
      cropLessThan1: '左右 1% 未満切り抜き',
      cropApproxPct: ({ pct }) => `左右約 ${pct}% 切り抜き`,
      cropCardNote: ({ desc }) => `X Web版:\n${desc}`,
      cropSummary: ({ numbers }) => `X Web版のカルーセル表示では、${numbers.join('・')} 枚目の左右がトリミングされます。`,
      cropUnfixableMerged:
        '現在の結合を保ったままでは切り抜きを解消できません。幅の広い結合を解除するか分割数を増やすか、そのまま挿入してください。',
      cropUnfixableMax: ({ max }) =>
        `${max} 枚に分割しても X Web版では左右が切り抜かれます（元画像が横長すぎます）。そのまま挿入することもできます。`,

      // Summary line
      scaleScaled: ({ pct }) => `等比縮小 (${pct})`,
      scaleUnscaled: '原寸のまま',
      encodeJpeg: ({ quality }) => `JPEG (品質 ${quality})`,
      encodePng: '可逆 PNG',
      layoutMerged: ({ count, outputCount }) => `${count} 分割→結合後 ${outputCount} 枚`,
      layoutEqual: ({ count }) => `1×${count}`,
      widthRange: ({ min, max }) => `${min}〜${max}`,
      summaryLine: ({ w, h, count, format, layout, dims, scale, encode }) =>
        `${w} × ${h} px · ${format} ${count} 枚（${layout}・${dims}） · ${scale} · ${encode}`,

      // Progress & modal statuses
      genEqual: ({ count }) => `ローカルで ${count} 枚に等分しています...`,
      genMerged: ({ count, outputCount }) => `元画像から ${outputCount} 枚を再生成しています（${count} 分割ベース）...`,
      progressDecoding: '元画像をローカルでデコード中...',
      progressAnalyzing: '透過チャンネルを確認中（透過画像は PNG を維持します）...',
      progressJpegLabel: ({ quality }) => `JPEG 品質 ${quality}`,
      progressScaleLabel: ({ pct }) => `縮小 ${pct}`,
      progressScaleOriginal: '原寸',
      progressEncoding: ({ total, round, scale, format, index }) =>
        `${total} 枚を最適化中（第 ${round} 回 · ${scale} · ${format} · ${index}/${total}）...`,
      targetInvalidatedMsg: ({ reason }) => `${reason} ウィンドウを閉じ、有効な新規投稿欄から開き直してください。`,
      singleFileOnly: '選択できる画像は 1 枚のみです。',
      previewMismatch: '分割数がプレビューと一致していません。再生成完了をお待ちください。',
      replaceUnsupported: '投稿欄の画像はそのまま分割できません。閉じてローカル画像を選択してください。',
      replaceErrorSuffix: '元の画像と本文はそのまま保持されています。手動で削除してからローカル画像を選択してください。',
      replaceCountErrorSuffix: '元の画像と本文は保持されています。分割数を調整して再試行してください。',
      unknownError: '画像の処理中にエラーが発生しました',
      unknownErrorRetry: '画像の処理に失敗しました。別の画像でお試しください。',
      countUnavailableFallback: 'この分割数では生成できません。',
      submittingReplace: ({ count }) => `元の画像を削除して ${count} 枚の分割画像に置き換えています...`,
      submittingInsert: ({ count }) => `${count} 枚の分割画像を投稿欄に挿入しています...`,
      progressRemoving: ({ total }) => `元の画像を削除し、${total} 枚の挿入を準備中...`,
      progressUploading: ({ ready, total }) => `アップロード中：${ready} / ${total} 枚完了...`,
      progressPartial: ({ ready, total }) => `投稿欄での反映を確認中（${ready} / ${total} 枚）...`,
      progressConfirming: ({ total }) => `${total} 枚のアップロード完了を確認中...`,
      replaceNote: '（元画像を置換）',
      draftNote: '（本文保持）',
      uploadDoneCheckOrder: ({ count, replaceNote, draftNote }) =>
        `${count} 枚のアップロードが完了しました${replaceNote}。順番を確認して投稿してください${draftNote}。`,
      retainedGuide:
        '元画像はこのウィンドウのメモリ内にのみ保持されています。必要に応じて下の「元画像をダウンロード」から保存してください。',
      manualCheckGuide: '本文と既存の添付はそのまま保持されています。投稿欄をご確認ください。',
      postRemoveConfirmed: ({ count }) =>
        `元の画像は削除されましたが、分割画像の挿入が完了しませんでした（現在 ${count} 件）。`,
      postRemoveUncertain: ({ count }) =>
        `元画像の削除を実行しましたが完了を確認できませんでした（現在 ${count} 件表示中）。`,
      postRemoveFull: ({ prefix, message, guide }) =>
        `${prefix}${message} 本文は保持されており、自動再送信は行っていません。${guide}`,

      // Composer feedback banner
      badgeSuccess: '準備完了',
      badgeWarning: '要確認',
      badgeError: '注意',
      badgeDefault: '分割状態',
      feedbackCloseAria: '通知を閉じる',
      feedbackSuccess: ({ count, replaceLabel, draftLabel }) =>
        `${count} 枚の分割画像を挿入しました${replaceLabel}（投稿待ち${draftLabel}）`,
      feedbackAttachmentsChanged: ({ count }) =>
        `投稿欄の添付が変更されました（現在 ${count} 件）。投稿前に手動でご確認ください。`,
      feedbackFileInputChanged: '投稿欄で新しいファイル変更を検出しました。前回の通知は無効です。',

      // Composer adapter validation & errors
      targetLost: '対象の投稿欄が閉じられたか無効になったため中止しました。',
      targetHidden: '対象の投稿欄が非表示になったため中止しました。',
      targetIdentityChanged: '対象の投稿欄が切り替わったため誤挿入防止のため中止しました。',
      targetStructureChanged: '対象の投稿欄構造が変化したため中止しました。',
      targetNotNewPost: '対象が新規投稿欄ではなくなったため中止しました。',
      conflictPoll: 'アンケートが追加されています（画像と併用不可）。先にアンケートを削除してください。',
      conflictMedia: '投稿欄に既にメディアが添付されています。先に削除してからお試しください。',
      noSlicesToInject: '有効な分割画像が生成されていません。',
      fileInputAssignFailed: ({ count }) => `全 ${count} 枚を投稿欄のファイル入力に反映できませんでした。`,
      fileInputDispatchFailed: ({ err }) => `投稿欄のアップロード起動に失敗しました：${err || '不明なエラー'}`,
      uploadErrorInComposer: ({ errText, ready, total }) =>
        `アップロードエラーを検出しました${errText ? `（${errText}）` : ''}（${ready} / ${total} 枚完了）。投稿欄をご確認ください。`,
      timeoutUnconfirmed: ({ total, expected }) =>
        `アップロード状態を確認できませんでした（タイムアウト：${total} / ${expected} 枚検出）。投稿欄をご確認ください。`,
      timeoutNotReady: ({ ready, expected }) =>
        `アップロード完了の確認がタイムアウトしました（${ready} / ${expected} 枚完了）。投稿欄をご確認ください。`,
      noMediaAccepted: '投稿欄に分割画像が反映されませんでした。ページ状態を確認して再試行してください。',
      partialAccepted: ({ ready, expected }) =>
        `${ready} / ${expected} 枚のみ反映されました（上限または拒否の可能性があります）。投稿欄をご確認ください。`,
      orderTimeout: '順番の確認がタイムアウトしました。左から右の順になっているか手動でご確認ください。',
      orderUnconfirmedSummary: ({ ready, draftPart, detail }) =>
        `${ready} 枚をアップロードしました${draftPart}。順番を手動でご確認ください。${detail}`,
      orderMismatchSummary: ({ ready, draftPart, isContent, detail }) =>
        `${ready} 枚をアップロードしました${draftPart}が、${isContent ? '内容または順番の不一致を検出しました' : '順番の不一致を検出しました'}：${detail}`,
      draftPartComma: '・本文保持',
      draftChangedStage: ({ hasDraft, stage }) =>
        hasDraft
          ? `${stage}に本文の変化を検出したため処理を中止しました（現在の内容をそのまま保持しています）。`
          : `${stage}に投稿欄テキストの予期しない変化を検出したため中止しました。`,
      stageChecking: '確認中',
      stageFilling: '挿入中',

      // Image processor validation
      countEmpty: ({ min, max }) => `分割数を入力してください（${min}〜${max} の整数）。`,
      countInvalid: ({ val, min, max }) => `分割数が無効です（"${val}"）。${min}〜${max} の整数を入力してください。`,
      countOutOfRange: ({ val, min, max }) => `分割数が範囲外です（${val}）。${min}〜${max} の整数を入力してください。`,
      countInvalidGeneric: ({ min, max }) => `分割数が無効です。${min}〜${max} の整数を入力してください。`,
      errEmptyFile: '有効な画像ファイルが読み込めないか空です。',
      errSvgUnsupported: 'SVG には対応していません。静止画（PNG / JPEG / WebP）を選択してください。',
      errCorruptSmall: 'ファイルが小さすぎるか破損しているため読み込めません。',
      errCorruptPng: 'PNG ヘッダーが不完全または破損しています。',
      errCorruptPngIhdr: 'PNG の IHDR ヘッダーが見つかりません。',
      errCorruptWebp: 'WebP ヘッダーが不完全または破損しています。',
      errCorruptGif: 'GIF ヘッダーが不完全または破損しています。',
      errVideoAvi: '動画ファイル（AVI）には対応していません。静止画を選択してください。',
      errVideoWebm: '動画ファイル（WebM）には対応していません。静止画を選択してください。',
      errAnimatedAvif: 'アニメーション AVIF には対応していません。静止画を選択してください。',
      errHeicUnsupported: 'HEIC/HEIF には対応していません。PNG / JPEG / WebP に変換してからお試しください。',
      errContainerUnsupported: '非対応の動画またはコンテナ形式です。PNG / JPEG / WebP / BMP / 静止 GIF / 静止 AVIF を選択してください。',
      errFormatUnsupported: '非対応の形式または破損ファイルです。PNG / JPEG / WebP / BMP / 静止 GIF / 静止 AVIF を選択してください。',
      errAnimatedGeneric: 'アニメーション画像（APNG / アニメーション WebP）には対応していません。静止画を選択してください。',
      errAnimatedFormat: ({ format }) => `アニメーション ${format} には対応していません。静止画を選択してください。`,
      errAnimatedGif: 'アニメーション GIF には対応していません。静止画を選択してください。',
      errGifNoFrames: 'GIF に有効なフレームが含まれていないか破損しています。',
      errDecodeFailed: '画像が破損しているかブラウザでデコードできませんでした。',
      errInvalidHeaderDims: '画像ヘッダーのサイズ情報が無効です。',
      errInvalidDecodedDims: 'デコード後の画像サイズが無効です。',
      errPixelsExceeded: ({ w, h, pixels, max }) => `元画像の総ピクセル数（${w}×${h} = ${pixels}）が上限 ${max} を超えています。`,
      errWidthTooSmall: ({ w, count }) => `元画像の幅（${w} px）が ${count} 分割より小さいため等分できません。`,
      errZeroDim: '分割計算でサイズ 0 の領域が発生しました。',
      errScaledZeroHeight: '縮小後の高さが 0 px になります。分割数を減らすか別の画像をお試しください。',
      errScaledZeroWidth: ({ count, index, origW }) =>
        `${count} 分割では縮小後に ${index} 枚目の幅が 0 px になります（元幅 ${origW} px）。分割数を減らすか別の画像をお試しください。`,
      errCanvasUnavailable: '画像処理用キャンバスを作成できませんでした。',
      errEncodeFailed: ({ mime }) => `分割画像のエンコードに失敗しました（${mime}）。`,
      errMergeInvalid: ({ k, count }) => `無効な分割線（${k}）です。${count} 分割の分割線は 1〜${count - 1} です。`,
      errMergeMin: ({ min }) => `結合後は最低 ${min} 枚残す必要があります。`
    }
  };

  function t(key, vars = {}, localeOverride) {
    const locale = localeOverride || getLocale();
    const table = MESSAGES[locale] || MESSAGES.en;
    const entry = table[key] !== undefined ? table[key] : MESSAGES.en[key] !== undefined ? MESSAGES.en[key] : MESSAGES.zh[key];
    if (typeof entry === 'function') {
      return entry(vars || {});
    }
    if (typeof entry === 'string') {
      return entry;
    }
    return key;
  }

  XSlicer.i18n = {
    getLocale,
    t
  };
})();
