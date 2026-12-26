// VNPT Lá Chắn Số — Core Application Logic (Clean UI & Realistic Scenarios)

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

const SCAM_RADAR_FEED = [
  {
    id: 'scam-biometric-link',
    tag: 'elderly',
    categoryLabel: 'Ngân hàng · Dịch vụ công',
    severityLabel: 'Mức cảnh báo cao · 2.840 ghi nhận từ vnSocial',
    title: 'Tin nhắn giả mạo Ngân hàng & Cổng Dịch vụ công yêu cầu bấm link cập nhật sinh trắc học',
    method: 'Phát tán SMS/Zalo gắn tên thương hiệu giả, thông báo tài khoản sắp bị khóa và đính kèm đường dẫn giả mạo (.vn-login, .xyz) hoặc tệp cài đặt .apk.',
    redFlag: 'Đường dẫn lạ ngoài ứng dụng chính thức; yêu cầu cấp quyền trợ năng (Accessibility) và đọc mã OTP.',
    goldenRule: 'Ngân hàng và Cơ quan Nhà nước không bao giờ gửi đường link qua tin nhắn cá nhân để yêu cầu cập nhật sinh trắc học.',
    voiceScript: 'Bản tin cảnh báo từ VNPT Lá Chắn Số: Hiện đang xuất hiện tin nhắn giả mạo ngân hàng và cổng dịch vụ công yêu cầu bấm vào đường dẫn lạ để cập nhật sinh trắc học. Quý khách tuyệt đối không bấm vào đường dẫn trong tin nhắn và chỉ thao tác trực tiếp trên ứng dụng chính thức.'
  },
  {
    id: 'scam-authority-call',
    tag: 'elderly',
    categoryLabel: 'Giả mạo Cơ quan chức năng',
    severityLabel: 'Mức cảnh báo cao · 3.120 ghi nhận từ vnSocial',
    title: 'Cuộc gọi mạo danh Cơ quan điều tra yêu cầu giữ bí mật và chuyển tiền xác minh',
    method: 'Gọi điện hoặc gọi video thông báo công dân liên quan hồ sơ vi phạm, yêu cầu không trao đổi với gia đình và chuyển tiền sang tài khoản chỉ định.',
    redFlag: 'Làm việc qua cuộc gọi mạng xã hội, gửi văn bản đóng dấu qua tin nhắn và thúc ép chuyển tiền gấp.',
    goldenRule: 'Cơ quan Công an, Viện kiểm sát chỉ làm việc trực tiếp bằng giấy mời hợp lệ, tuyệt đối không yêu cầu chuyển tiền qua điện thoại.',
    voiceScript: 'Lưu ý an toàn quan trọng: Cơ quan chức năng không bao giờ làm việc qua Zalo và không yêu cầu công dân chuyển tiền để phục vụ điều tra. Khi nhận cuộc gọi có dấu hiệu gây sức ép, hãy bấm ngay nút SOS trên ứng dụng để thông báo cho người thân.'
  },
  {
    id: 'scam-deepfake-relative',
    tag: 'family',
    categoryLabel: 'Deepfake Giọng nói & Video',
    severityLabel: 'Xu hướng mới · 1.640 ghi nhận từ vnSocial',
    title: 'Sử dụng AI giả giọng nói, hình ảnh người thân báo tin cấp cứu để mượn tiền gấp',
    method: 'Chiếm quyền tài khoản mạng xã hội hoặc dùng cuộc gọi video ngắn mờ nhòe giả khuôn mặt người thân, yêu cầu chuyển tiền viện phí khẩn cấp sang tài khoản tên lạ.',
    redFlag: 'Cuộc gọi video chỉ kéo dài vài giây, âm thanh ngắt quãng và số tài khoản nhận tiền không trùng tên người thân.',
    goldenRule: 'Luôn tắt máy và chủ động gọi điện thoại di động trực tiếp lại cho người thân trước khi thực hiện mọi giao dịch chuyển tiền.',
    voiceScript: 'Cảnh báo thủ đoạn giả mạo hình ảnh và giọng nói người thân bằng AI: Trước mọi yêu cầu chuyển tiền gấp, hãy giữ bình tĩnh và gọi điện thoại di động trực tiếp lại cho người thân để kiểm chứng.'
  },
  {
    id: 'scam-delivery-fee',
    tag: 'cod',
    categoryLabel: 'Giao nhận thương mại điện tử',
    severityLabel: 'Cảnh báo phổ biến · 1.920 ghi nhận từ vnSocial',
    title: 'Mạo danh nhân viên giao hàng báo chuyển nhầm phí gói hội viên tự động trừ tiền',
    method: 'Yêu cầu chuyển khoản tiền đơn hàng nhỏ khi vắng nhà, sau đó thông báo khách chuyển nhầm vào tài khoản đăng ký hội viên và gửi link hướng dẫn hủy để chiếm quyền tài khoản.',
    redFlag: 'Hù dọa tài khoản sẽ bị trừ nhiều triệu đồng mỗi tháng nếu không truy cập đường link hủy dịch vụ ngay lập tức.',
    goldenRule: 'Chỉ thanh toán khi nhận hàng trực tiếp; không tồn tại dịch vụ thẻ hội viên giao hàng tự động trừ tiền ngân hàng.',
    voiceScript: 'Cảnh báo lừa đảo giao nhận hàng hóa: Tuyệt đối không truy cập các đường link hủy gói cước hội viên do người lạ gửi sau khi chuyển tiền đơn hàng.'
  }
];

const SOS_SCENARIOS = {
  authority: {
    label: 'Cuộc gọi mạo danh Cơ quan điều tra / Ngân hàng yêu cầu chuyển tiền xác minh',
    riskScore: 97,
    aiClassification: 'Phân loại VNPT LLM: Kịch bản thao túng tâm lý mạo danh Cơ quan chức năng (Độ tin cậy: 97%)',
    parentVoice: 'Xin hãy giữ bình tĩnh và ngắt cuộc gọi ngay lập tức. Tuyệt đối không chuyển tiền và không cung cấp mã OTP. Hệ thống vừa gửi tín hiệu khẩn cấp để người thân gọi lại hỗ trợ ngay bây giờ.',
    guardianAdvice: 'Phụ huynh vừa báo cáo nhận cuộc gọi mạo danh cơ quan chức năng gây áp lực chuyển tiền. Vui lòng gọi điện xác minh ngay và kiểm tra thiết bị chưa cài đặt tệp lạ.'
  },
  phishing: {
    label: 'Tin nhắn kèm đường dẫn lạ yêu cầu cập nhật sinh trắc học / hủy phí dịch vụ',
    riskScore: 93,
    aiClassification: 'Phân loại VNPT LLM: Tin nhắn giả mạo thương hiệu chứa đường dẫn Phishing (Độ tin cậy: 93%)',
    parentVoice: 'Xin dừng thao tác và tuyệt đối không bấm vào đường dẫn trong tin nhắn. Tín hiệu hỗ trợ đã được gửi tới người thân trong vòng tròn gia đình.',
    guardianAdvice: 'Phụ huynh vừa nhận tin nhắn chứa đường dẫn yêu cầu cập nhật tài khoản khả nghi. Hãy hướng dẫn xóa tin nhắn và không nhập mật khẩu ngân hàng.'
  },
  deepfake: {
    label: 'Cuộc gọi / Tin nhắn báo người thân gặp sự cố khẩn cấp cần chuyển khoản gấp',
    riskScore: 95,
    aiClassification: 'Phân loại VNPT LLM: Nghi vấn mạo danh tài khoản hoặc Deepfake giọng nói (Độ tin cậy: 95%)',
    parentVoice: 'Xin hãy tạm dừng giao dịch chuyển tiền. Hệ thống đã gửi cảnh báo tức thì tới người thân trong gia đình để gọi lại xác nhận trực tiếp.',
    guardianAdvice: 'Có đối tượng đang mạo danh người quen gặp sự cố để yêu cầu phụ huynh chuyển tiền gấp. Hãy gọi điện trực tiếp về ngay để phụ huynh an tâm.'
  }
};

const appState = {
  currentRole: 'guardian',
  guardianTab: 'radar',
  activeFilter: 'all',
  pinnedCardForParents: SCAM_RADAR_FEED[0],
  activeSOS: null,
  sosHistory: [
    {
      time: 'Hôm qua · 15:20',
      member: 'Thành viên: Phụ huynh (Thuê bao 0913 482 ***)',
      summary: 'Đã xác minh và chặn tin nhắn giả mạo cổng dịch vụ công · Đã đồng bộ báo cáo lên hệ thống',
      status: 'Đã xử lý an toàn'
    }
  ]
};

function switchDeviceRole(role) {
  appState.currentRole = role;
  const btnGuardian = document.getElementById('roleBtnGuardian');
  const btnSenior = document.getElementById('roleBtnSenior');
  const guardianView = document.getElementById('guardianDeviceView');
  const seniorView = document.getElementById('seniorDeviceView');

  if (role === 'guardian') {
    btnGuardian.className = 'relative flex-1 rounded-xl bg-[#0066B3] py-2 text-xs font-bold text-white shadow-xs transition';
    btnSenior.className = 'relative flex-1 rounded-xl py-2 text-xs font-semibold text-slate-600 transition hover:text-slate-900';
    guardianView.classList.remove('hidden');
    seniorView.classList.add('hidden');
  } else {
    btnSenior.className = 'relative flex-1 rounded-xl bg-[#0066B3] py-2 text-xs font-bold text-white shadow-xs transition';
    btnGuardian.className = 'relative flex-1 rounded-xl py-2 text-xs font-semibold text-slate-600 transition hover:text-slate-900';
    seniorView.classList.remove('hidden');
    guardianView.classList.add('hidden');
  }
  renderSeniorPinnedReminder();
}

function switchGuardianTab(tab) {
  appState.guardianTab = tab;
  document.getElementById('gTabRadar').classList.toggle('hidden', tab !== 'radar');
  document.getElementById('gTabFamily').classList.toggle('hidden', tab !== 'family');

  document.getElementById('navBtnRadar').className = tab === 'radar'
    ? 'flex flex-col items-center justify-center py-2.5 text-[#0066B3] font-bold border-t-2 border-[#0066B3]'
    : 'flex flex-col items-center justify-center py-2.5 text-slate-500 font-medium border-t-2 border-transparent';

  document.getElementById('navBtnFamily').className = tab === 'family'
    ? 'relative flex flex-col items-center justify-center py-2.5 text-[#0066B3] font-bold border-t-2 border-[#0066B3]'
    : 'relative flex flex-col items-center justify-center py-2.5 text-slate-500 font-medium border-t-2 border-transparent';
}

function filterRadar(tag) {
  appState.activeFilter = tag;
  ['all', 'elderly', 'family', 'cod'].forEach((k) => {
    const chip = document.getElementById('chip-' + k);
    if (!chip) return;
    if (k === tag) {
      chip.className = 'shrink-0 rounded-full bg-[#0066B3] px-3 py-1.5 text-[11px] font-bold text-white';
    } else {
      chip.className = 'shrink-0 rounded-full border border-blue-200 bg-white px-3 py-1.5 text-[11px] font-semibold text-slate-600';
    }
  });
  renderRadarCards();
}

function renderRadarCards() {
  const container = document.getElementById('radarCardsContainer');
  container.innerHTML = '';

  const filtered = SCAM_RADAR_FEED.filter((item) =>
    appState.activeFilter === 'all' ? true : item.tag === appState.activeFilter
  );

  filtered.forEach((item) => {
    const isPinned = appState.pinnedCardForParents && appState.pinnedCardForParents.id === item.id;

    const card = document.createElement('article');
    card.className = 'rounded-2xl border border-blue-200 bg-white p-4 shadow-2xs space-y-2.5';
    card.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-1.5">
        <span class="rounded-md border border-blue-200 bg-[#F0F7FF] px-2.5 py-0.5 text-[10px] font-bold text-[#0066B3]">
          ${item.severityLabel}
        </span>
        <span class="text-[10px] font-medium text-slate-500">${item.categoryLabel}</span>
      </div>

      <h3 class="text-sm font-bold text-slate-900 leading-snug">${item.title}</h3>

      <div class="space-y-1.5 rounded-xl bg-[#F8FBFF] p-3 text-xs border border-blue-100 text-slate-700 leading-relaxed">
        <p><strong class="text-slate-900">Phương thức:</strong> ${item.method}</p>
        <p><strong class="text-slate-900">Dấu hiệu giả mạo:</strong> ${item.redFlag}</p>
        <p><strong class="text-[#0066B3]">Nguyên tắc xử lý:</strong> ${item.goldenRule}</p>
      </div>

      <div class="flex items-center gap-2 pt-1">
        <button type="button" onclick="playScamAudio('${item.id}')" class="flex-1 rounded-xl border border-blue-200 bg-white py-2 text-[11px] font-bold text-[#0066B3] hover:bg-blue-50 active:scale-95">
          Nghe bản tin (25s)
        </button>
        <button type="button" onclick="sendReminderToParents('${item.id}')" class="flex-1 rounded-xl ${isPinned ? 'bg-slate-800 text-white' : 'bg-[#0066B3] text-white'} py-2 text-[11px] font-bold active:scale-95">
          ${isPinned ? 'Đã ghim tới Phụ huynh' : 'Gửi nhắc Phụ huynh'}
        </button>
      </div>
    `;
    container.appendChild(card);
  });
}

function speakVietnamese(text) {
  const wave = document.getElementById('radioWave');
  if (wave) {
    wave.classList.remove('hidden');
    wave.classList.add('flex');
  }

  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'vi-VN';
    utter.rate = 0.96;
    utter.onend = () => {
      if (wave) { wave.classList.add('hidden'); wave.classList.remove('flex'); }
    };
    utter.onerror = () => {
      setTimeout(() => {
        if (wave) { wave.classList.add('hidden'); wave.classList.remove('flex'); }
      }, 2500);
    };
    window.speechSynthesis.speak(utter);
  } else {
    setTimeout(() => {
      if (wave) { wave.classList.add('hidden'); wave.classList.remove('flex'); }
    }, 2800);
  }
}

function playMorningRadioBriefing() {
  const briefing = 'Bản tin an toàn số buổi sáng từ VNPT Lá Chắn Số. Trong 24 giờ qua, hệ thống vnSocial ghi nhận hai phương thức lừa đảo đang gia tăng mạnh: Một là tin nhắn giả mạo ngân hàng và cổng dịch vụ công yêu cầu bấm vào đường dẫn lạ để cập nhật sinh trắc học. Hai là cuộc gọi mạo danh cơ quan điều tra gây sức ép yêu cầu chuyển tiền xác minh. Người dân tuyệt đối không truy cập đường dẫn lạ và sử dụng nút SOS liên kết gia đình ngay khi cần xác minh.';
  speakVietnamese(briefing);
}

function playScamAudio(id) {
  const found = SCAM_RADAR_FEED.find((x) => x.id === id);
  if (found) speakVietnamese(found.voiceScript);
}

function sendReminderToParents(id) {
  const found = SCAM_RADAR_FEED.find((x) => x.id === id);
  if (!found) return;
  appState.pinnedCardForParents = found;
  renderRadarCards();
  renderSeniorPinnedReminder();

  const toast = document.getElementById('appToast');
  toast.textContent = 'Đã đồng bộ bản tin cảnh báo sang màn hình thiết bị Phụ huynh.';
  toast.classList.remove('hidden');
  setTimeout(() => toast.classList.add('hidden'), 3000);
}

function renderSeniorPinnedReminder() {
  const item = appState.pinnedCardForParents;
  if (!item) return;
  document.getElementById('seniorReminderTitle').textContent = item.title;
  document.getElementById('seniorReminderRule').textContent = item.goldenRule;
}

function playSeniorReminderVoice() {
  if (appState.pinnedCardForParents) {
    speakVietnamese(appState.pinnedCardForParents.voiceScript);
  }
}

function openSeniorSosPicker() {
  document.getElementById('seniorSosModal').classList.remove('hidden');
}

function closeSeniorSosPicker() {
  document.getElementById('seniorSosModal').classList.add('hidden');
}

function triggerFamilySOS(scenarioKey) {
  closeSeniorSosPicker();
  const sc = SOS_SCENARIOS[scenarioKey] || SOS_SCENARIOS.authority;
  const now = new Date();
  const timeStr = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');

  appState.activeSOS = {
    memberName: 'Thiết bị Phụ huynh (Thuê bao 0913 482 ***)',
    time: 'Vừa ghi nhận · ' + timeStr,
    ...sc
  };

  document.getElementById('seniorCalmShield').classList.remove('hidden');
  document.getElementById('seniorCalmText').textContent = sc.parentVoice;
  speakVietnamese(sc.parentVoice);

  document.getElementById('sosNavDot').classList.remove('hidden');
  document.getElementById('roleGuardianAlertBadge').classList.remove('hidden');
  renderFamilyCircleState();
}

function resolveActiveSOS() {
  if (!appState.activeSOS) return;
  appState.sosHistory.unshift({
    time: appState.activeSOS.time,
    member: appState.activeSOS.memberName,
    summary: 'Đã hỗ trợ xử lý: ' + appState.activeSOS.label,
    status: 'Đã xác nhận an toàn'
  });
  appState.activeSOS = null;

  document.getElementById('seniorCalmShield').classList.add('hidden');
  document.getElementById('sosNavDot').classList.add('hidden');
  document.getElementById('roleGuardianAlertBadge').classList.add('hidden');
  renderFamilyCircleState();

  const toast = document.getElementById('appToast');
  toast.textContent = 'Đã xác nhận an toàn và lưu nhật ký bảo vệ gia đình.';
  toast.classList.remove('hidden');
  setTimeout(() => toast.classList.add('hidden'), 3000);
}

function renderFamilyCircleState() {
  const alertZone = document.getElementById('guardianLiveSosBox');
  const motherStatusBadge = document.getElementById('motherStatusBadge');

  if (appState.activeSOS) {
    alertZone.classList.remove('hidden');
    document.getElementById('sosAlertMember').textContent = appState.activeSOS.memberName + ' gửi yêu cầu hỗ trợ SOS';
    document.getElementById('sosAlertScenario').textContent = 'Sự việc: ' + appState.activeSOS.label;
    document.getElementById('sosAlertAiNote').textContent = appState.activeSOS.aiClassification;
    document.getElementById('sosAlertAdvice').textContent = appState.activeSOS.guardianAdvice;

    motherStatusBadge.textContent = 'Cần hỗ trợ SOS';
    motherStatusBadge.className = 'rounded-full bg-red-600 px-2.5 py-0.5 text-[10px] font-bold text-white';
  } else {
    alertZone.classList.add('hidden');
    motherStatusBadge.textContent = 'Trạng thái an toàn';
    motherStatusBadge.className = 'rounded-full border border-blue-200 bg-[#F0F7FF] px-2.5 py-0.5 text-[10px] font-bold text-[#0066B3]';
  }

  const histContainer = document.getElementById('sosHistoryContainer');
  histContainer.innerHTML = '';
  appState.sosHistory.forEach((h) => {
    const row = document.createElement('div');
    row.className = 'py-2.5 space-y-0.5';
    row.innerHTML = `
      <div class="flex items-center justify-between">
        <span class="font-bold text-slate-900">${h.member}</span>
        <span class="rounded border border-blue-200 bg-[#F0F7FF] px-2 py-0.5 text-[10px] font-semibold text-[#0066B3]">${h.status}</span>
      </div>
      <p class="text-[11px] text-slate-600">${h.summary}</p>
      <span class="text-[10px] text-slate-400">${h.time}</span>
    `;
    histContainer.appendChild(row);
  });
}

function demoStep1Radar() {
  switchDeviceRole('guardian');
  switchGuardianTab('radar');
  playMorningRadioBriefing();
}

function demoStep2SendToMom() {
  switchDeviceRole('guardian');
  switchGuardianTab('radar');
  sendReminderToParents('scam-biometric-link');
  setTimeout(() => switchDeviceRole('senior'), 850);
}

function demoStep3MomPressesSOS() {
  switchDeviceRole('senior');
  triggerFamilySOS('authority');
}

function demoStep4SonRescuesMom() {
  if (!appState.activeSOS) {
    triggerFamilySOS('authority');
  }
  switchDeviceRole('guardian');
  switchGuardianTab('family');
}

window.addEventListener('DOMContentLoaded', () => {
  renderRadarCards();
  renderSeniorPinnedReminder();
  renderFamilyCircleState();
});
