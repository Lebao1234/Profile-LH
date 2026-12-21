const IMG = {
  "logo": "public/images/logo.png",
  "leader1": "public/images/leader1.webp",
  "leader2": "public/images/leader2.webp",
  "leader3": "public/images/leader3.webp",
  "about": "public/images/about.png",
  "preview": "public/images/preview.png",
  "team": "public/images/team.jpg",
  "hero": "public/images/hero.jpg",
  "clients": "public/images/clients.png",
  "coverFront": "public/images/anhbiamattrc.png",
  "coverBack": "public/images/anhbiamatsau.jpg",
  "ach1": "public/images/ach1.jpg",
  "ach2": "public/images/ach2.jpg",
  "ach3": "public/images/ach3.jpg",
  "ach4": "public/images/ach4.jpg",
  "process": "public/images/process.jpg",
  "connguoi1": "public/images/connguoi1.jpg",
  "connguoi2": "public/images/connguoi2.jpg",
  "connguoi3": "public/images/connguoi3.jpg",
  "thanhtuu1": "public/images/thanhtuu1.jpg",
  "thanhtuu2": "public/images/thanhtuu2.jpg",
  "vanhoa1": "public/images/vanhoa1.jpg",
  "vanhoa2": "public/images/vanhoa2.jpg",
  "leadMinh": "public/images/lead-minh.jpg",
  "leadTram": "public/images/lead-tram.jpg",
  "leadThanh": "public/images/lead-thanh.jpg",
  "thethao": "public/images/thethao.jpg",
  "nttu": "public/images/thanhtuu-nttu.jpg",
  "daotao": "public/images/thanhtuu-daotao.jpg",
  "teambuilding": "public/images/teambuilding.jpg",
  "ngayle": "public/images/ngayle.jpg"
};
const MARK = '<svg class="mark" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="14" fill="none" stroke="#eeb22c" stroke-width="2"/><path d="M10 16l4 4 8-8" fill="none" stroke="#eeb22c" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const svc = (n, t, d) => `<li><span class="num">${n}</span><div><h3>${t}</h3><p>${d}</p></div></li>`;
const toc = [
  ['Giới thiệu công ty', 1],
  ['Năng lực và quy mô', 3],
  ['Giá trị cốt lõi', 4],
  ['Quy trình vận hành', 5],
  ['Đội ngũ ban lãnh đạo', 7],
  ['Con người Light Human', 8],
  ['Thành tựu & Hành trình', 9],
  ['Văn hóa & Đối tác', 10],
  ['Khách hàng tiêu biểu', 11],
  ['Lời cảm ơn', 12]
];
const OLD = [
  `<div class="pg imgpg"><img src="${IMG.coverFront}" alt="Light Human - Hồ sơ năng lực" style="width:100%;height:100%;object-fit:cover;display:block"></div>`,
  `<div class="pg imgpg"><img src="${IMG.coverBack}" alt="Light Human - Cảm ơn" style="width:100%;height:100%;object-fit:cover;display:block"></div>`
];
const I = (w, h) => `<svg viewBox="0 0 ${w} ${h}" fill="none" stroke="#eeb22c" stroke-width="1.5" aria-hidden="true"><circle cx="12" cy="12" r="10"/></svg>`;
const ICON = { link: I('<circle cx="9" cy="12" r="5"/><circle cx="15" cy="12" r="5"/>'), map: I('<circle cx="12" cy="12" r="10"/>'), mail: I('<path d="M4 4h16v12H4z"/><path d="M4 4l8 8 8-8"/>'), phone: I('<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>') };
const NV = '<svg viewBox="0 0 24 24" fill="#04153b" aria-hidden="true"><circle cx="12" cy="12" r="10"/></svg>';
const SH = '<svg viewBox="0 0 24 24" fill="none" stroke="#04153b" stroke-width="1.5" aria-hidden="true"><circle cx="12" cy="12" r="10"/></svg>';
const fig = (k, cap, alt) => `<figure class="ph"><img src="${IMG[k]}" alt="${alt}"><figcaption>${cap}</figcaption></figure>`;
const INTRO_L = `<div class="pg imgpg" style="background:#faf6ed"><img src="${IMG.preview}" alt="Giới thiệu Light Human" style="width:200%;max-width:none;height:100%;object-fit:fill;display:block"></div>`;
const INTRO_R = `<div class="pg imgpg" style="background:#faf6ed"><img src="${IMG.preview}" alt="Giới thiệu Light Human" style="width:200%;max-width:none;height:100%;object-fit:fill;margin-left:-100%;display:block"></div>`;
const ic = d => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="#eeb22c" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const eb = t => `<p class="eyebrow">${t}</p>`;

/* ============ Page 3: Năng lực & Quy mô ============ */
const CAP_SVC = [
  ['01', 'Tuyển dụng cấp cao', 'Mạng lưới 5.000+ hồ sơ Manager đến C-level chuẩn văn hóa doanh nghiệp', '<path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>'],
  ['02', 'Tuyển dụng số lượng lớn', 'Đáp ứng 10 – 1.000+ nhân sự cho nhà máy, BPO và chuỗi bán lẻ.', '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>'],
  ['03', 'Nhân sự tạm thời', 'Cung ứng linh hoạt cho dự án ngắn hạn, mùa cao điểm, tối ưu chi phí.', '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'],
  ['04', 'Đào tạo tuyển dụng', 'Nâng cao năng lực phỏng vấn, tìm kiếm &amp; đánh giá cho HR nội bộ', '<path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/><path d="M12 22V12"/>'],
  ['05', 'Thương hiệu tuyển dụng', 'Tư vấn xây dựng hình ảnh nhà tuyển dụng thu hút nhân tài bền vững', '<path d="M12 2l2.4 5.2 5.6.8-4 3.9.9 5.6L12 14.8 7.1 17.5l.9-5.6-4-3.9 5.6-.8z"/>'],
  ['06', 'Hướng nghiệp 1:1', 'Định hướng phát triển sự nghiệp và kết nối cơ hội nghề nghiệp phù hợp', '<circle cx="12" cy="12" r="9"/><path d="M9 15l6-6"/><path d="M10 9h5v5"/>']
];
const KPI_ITEMS = [
  ['6+', 'Năm kinh nghiệm'],
  ['800+', 'Doanh nghiệp'],
  ['1.200+', 'Dự án hoàn thành'],
  ['98%', 'Khách hài lòng']
];

/* Previous 2-column grid version (kept for easy revert: swap into PAGES) */
const P_CAP_GRID = `<div class="pg cream capability-page">
  ${eb('Năng lực &amp; Quy mô')}
  <h2 class="cap-title">Sáu giải pháp <em>tuyển đúng người</em></h2>
  <div class="kpi-row" role="list" aria-label="Chỉ số hiệu suất">
    ${KPI_ITEMS.map(([num, label]) => `<div class="kpi-col" role="listitem"><b>${num}</b><span>${label}</span></div>`).join('')}
  </div>
  <div class="cap-grid" role="list" aria-label="Giải pháp tuyển dụng">
    ${CAP_SVC.map(([num, t, d, svg]) => `<article class="cap-item" role="listitem"><div class="cap-head"><span class="cap-num">${num}</span><span class="cap-ic">${ic(svg)}</span></div><h3>${t}</h3><p>${d}</p></article>`).join('')}
  </div>
</div>`;

/* Page 3 (Canva layout): KPI column left, six solutions on a straight gold rail with navy nodes. */
const cvPh = (k, cap, alt, cls) => `<figure class="cv-abs cv-ph ${cls}"><div class="cv-img"><img src="${IMG[k]}" alt="${alt}"></div><figcaption>${cap}</figcaption></figure>`;
const CAP_IC = [
  '<path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>',
  '<circle cx="9" cy="8" r="3.2" fill="#eeb22c" stroke="none"/><circle cx="16.5" cy="9" r="2.6" fill="#eeb22c" stroke="none"/><path d="M3.5 18c0-3 2.5-5 5.5-5s5.5 2 5.5 5z" fill="#eeb22c" stroke="none"/><path d="M14.5 13.4c.6-.2 1.3-.4 2-.4 2.5 0 4.5 1.7 4.5 4.5h-5.6" fill="#eeb22c" stroke="none"/>',
  '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1"/><path d="M9 13l2 2 4-4"/>',
  '<path d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5L2.6 9.3l6.5-.9z" fill="#eeb22c"/>',
  '<path d="M3 17l6-6 4 4 7-7"/><path d="M15 8h5v5"/>'
];
const PH1 = `<div class="pg cream cv cv-team">
  ${eb('Con người Light Human')}
  <h2 class="cv-h">Đội ngũ gắn kết</h2>
  ${cvPh('connguoi2', 'Đội ngũ Light Human tại văn phòng.', 'Đội ngũ Light Human tại văn phòng', 'team-hero')}
  ${cvPh('connguoi1', 'Year-End Party', 'Year-End Party Light Human', 'team-l')}
  ${cvPh('thethao', 'Hoạt động thể thao', 'Hoạt động thể thao Light Human', 'team-r')}
</div>`;
const P_CAP = `<div class="pg cream cv cv-cap">
  ${eb('Năng lực &amp; Quy mô')}
  <h2 class="cv-h">Sáu giải pháp<br><em>tuyển đúng người</em></h2>
  <p class="cv-sub">Sáu cách Light Human đồng hành cùng doanh nghiệp trong bài toán nhân sự.</p>
  <div class="cv-abs cap-stats" role="list" aria-label="Chỉ số hiệu suất">
    ${KPI_ITEMS.map(([num, label]) => `<div class="cap-stat" role="listitem"><b>${num}</b><i></i><span>${label}</span></div>`).join('')}
  </div>
  <div class="cv-abs cap-steps" role="list" aria-label="Giải pháp tuyển dụng"><span class="cap-rail" aria-hidden="true"></span>
    ${CAP_SVC.map(([num, t, d], i) => `<article class="cap-step" role="listitem"><span class="cap-node">${ic(CAP_IC[i])}</span><div><span class="cap-n">${num}</span><h3>${t}</h3><p>${d}</p></div></article>`).join('')}
  </div>
</div>`;

/* ============ Page 4: Giá trị cốt lõi ============ */
const VAL = [
  ['Tận tâm', 'Đồng hành tận tụy cùng doanh nghiệp và ứng viên.', 'Bảo hành 60 ngày (mass) &amp; 6 tháng (cấp cao)', '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>'],
  ['Chuyên nghiệp', 'Quy trình 6 bước chuẩn mực, am hiểu thị trường Việt.', 'Chuyên viên phụ trách riêng từng dự án', '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>'],
  ['Đổi mới', 'Ứng dụng dữ liệu, video và công cụ nhân sự thông minh.', 'Công cụ tính lương, thuế &amp; báo giá tức thì', '<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>'],
  ['Bền vững', 'Kiến tạo hợp tác dài lâu, nhân sự gắn bó phát triển.', 'Đồng hành 90 ngày onboarding &amp; cố vấn sau đào tạo', '<path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>']
];

/* Previous 2x2 grid version (kept for easy revert: swap into PAGES) */
const P_WHY_GRID = `<div class="pg dark value-page">
  ${eb('Tại sao chọn Light Human')}
  <h2 class="val-title">Bốn giá trị <em>tạo khác biệt</em></h2>
  <p class="val-lead">"Personnel Love &mdash; Tận tâm với từng doanh nghiệp và từng ứng viên."</p>
  <div class="val-list" role="list" aria-label="Giá trị cốt lõi">
    ${VAL.map(([t, d, proof, svg]) => `<div class="val" role="listitem"><div class="val-inner"><div class="val-ic">${ic(svg)}</div><div><h3>${t}</h3><p>${d}<span class="val-proof">${proof}</span></p></div></div></div>`).join('')}
  </div>
</div>`;
/* Page 4 (Canva layout): header, then four numbered rows (number | icon | text | commitment). */
const P_WHY = `<div class="pg dark cv cv-wave cv-why">
  ${eb('Tại sao chọn Light Human')}
  <h2 class="cv-h">Bốn giá trị<br><em>tạo khác biệt</em></h2>
  <p class="cv-quote">&ldquo; Personnel Love - Tận tâm với từng doanh nghiệp và từng ứng viên&rdquo;</p>
  <div class="cv-abs why-rows" role="list" aria-label="Giá trị cốt lõi">
    ${VAL.map(([t, d, proof, svg], i) => `<div class="why-row" role="listitem"><span class="why-n">0${i + 1}</span><span class="why-ic">${ic(svg)}</span><div class="why-txt"><h3>${t}</h3><p>${d}</p></div><span class="why-proof">${proof}</span></div>`).join('')}
  </div>
</div>`;
const PROC_L = `<div class="pg imgpg dark" style="background:#011c4c;padding:2.8cqw 0 2.8cqw 2.8cqw"><img src="${IMG.process}" alt="Quy trình vận hành 6 bước Light Human" style="width:200%;max-width:none;height:100%;object-fit:contain;object-position:center;display:block"></div>`;
const PROC_R = `<div class="pg imgpg dark" style="background:#011c4c;padding:2.8cqw 2.8cqw 2.8cqw 0"><img src="${IMG.process}" alt="Quy trình vận hành 6 bước Light Human" style="width:200%;max-width:none;height:100%;object-fit:contain;object-position:center;margin-left:-100%;display:block"></div>`;
const LEAD = [
  ['NM', 'NINH QUANG MINH', 'Nhà sáng lập &amp; Chủ tịch HĐQT', 'Thạc sĩ Quản trị Kinh doanh, nhiều năm kinh nghiệm chiến lược &amp; tuyển dụng. Nguyên GĐ Chiến lược Khả Kim, GĐ Phát triển Nam Hương, Giảng viên Doanh nhân ĐH Nguyễn Tất Thành.', 'leader3'],
  ['HT', 'NGUYỄN NGỌC HƯƠNG TRÂM', 'Đồng sáng lập &amp; Tổng giám đốc', 'Thạc sĩ Quản trị Kinh doanh, chuyên gia quản trị nhân sự &amp; tuyển dụng. Đồng sáng lập Hunter Media, nguyên GĐ Nhân sự Khả Kim, Giảng viên Doanh nhân ĐH Nguyễn Tất Thành.', 'leader1'],
  ['NT', 'NGUYỄN HỮU THANH', 'Đồng sáng lập', 'Doanh nhân giàu kinh nghiệm truyền thông &amp; marketing. Đồng sáng lập Hunter Media, Nhà sáng lập Canawan (Singapore) &amp; Khả Kim, Giám đốc Điều hành SID Corp, cố vấn chiến lược tại Light Human.', 'leader2']
];
const LEAD_IMG = ['leadMinh', 'leadTram', 'leadThanh'];
const P_LEAD = `<div class="pg cream cv cv-lead"><span class="cv-abs lead-arc" aria-hidden="true"></span>
  ${eb('Đội ngũ ban lãnh đạo')}
  <h2 class="cv-h">Người <em>dẫn dắt</em></h2>
  <div class="cv-abs lead-rows" role="list">
    ${LEAD.map(([i, n, r, b], j) => `<div class="lead-row" role="listitem"><div class="lead-photo"><img src="${IMG[LEAD_IMG[j]]}" alt="${n}"></div><div><h3>${n}</h3><p class="lead-role">${r}</p><p>${b}</p></div></div>`).join('')}
  </div>
</div>`;
/* ============ Page 9: Thành tựu & Hành trình ============ */
const ACH_KPI = [
  ['6+', 'Năm hoạt động'],
  ['800+', 'Doanh nghiệp'],
  ['1.200+', 'Dự án nhân sự'],
  ['36K+', 'Ứng viên kết nối']
];

const MILESTONES = [
  ['2020', 'Thành lập tại TP.HCM, cấp GPHĐ số 23690/SLĐTBXH-GP.'],
  ['2022', 'Mở rộng cross-border (Canawan Singapore) &amp; hợp tác ĐH lớn.'],
  ['2024–2026', 'Gia hạn GPHĐ 33093/2024/67/SLĐTBXH-VLATLĐ, 800+ đối tác.']
];

const P_ACH1 = `<div class="pg dark cv cv-wave cv-ach">
  ${eb('Thành tựu &amp; Hành trình')}
  <h2 class="cv-h">Sáu năm <em>kiến tạo giá trị</em></h2>
  <div class="cv-abs ach-kpis" role="list" aria-label="Chỉ số thành tựu">
    ${ACH_KPI.map(([num, label]) => `<div role="listitem"><b>${num}</b><span>${label}</span></div>`).join('')}
  </div>
  <div class="cv-abs ach-tl" role="list" aria-label="Mốc phát triển"><span class="ach-rail" aria-hidden="true"></span>
    ${MILESTONES.map(([year, desc]) => `<div class="ach-ms" role="listitem"><b>${year}</b><p>${desc}</p></div>`).join('')}
  </div>
  ${cvPh('nttu', 'Giảng viên Doanh nhân ĐH NTTU', 'Giảng viên Doanh nhân ĐH Nguyễn Tất Thành', 'ach-l')}
  ${cvPh('daotao', 'Đào tạo &amp; chia sẻ chuyên môn', 'Đào tạo và chia sẻ chuyên môn', 'ach-r')}
</div>`;

/* ============ Page 10: Văn hóa & Đối tác ============ */
const CULTURE_VALS = ['Tận tâm', 'Chuyên nghiệp', 'Đổi mới', 'Bền vững'];
const P_ACH2 = `<div class="pg cream cv cv-cul">
  ${eb('Văn hóa &amp; Đối tác')}
  <h2 class="cv-h">Gắn kết để <em>bứt phá</em></h2>
  <ul class="cv-abs cul-vals" aria-label="Giá trị cốt lõi">${CULTURE_VALS.map(v => `<li>${v}</li>`).join('')}</ul>
  <p class="cv-abs cul-text">Tại Light Human, mỗi thành viên được lắng nghe, được trao quyền và cùng nhau lớn lên. Một tập thể gắn kết là nền tảng để chúng tôi đồng hành bền vững cùng doanh nghiệp và ứng viên.</p>
  ${cvPh('teambuilding', 'Team Building 2025 &mdash; Nhiệt huyết', 'Team Building 2025', 'cul-l')}
  ${cvPh('ngayle', 'Các ngày lễ trong năm', 'Các ngày lễ trong năm tại Light Human', 'cul-r')}
  <p class="cv-abs cul-slogan">Thắp sáng con người,<br><em>kiến tạo thành công</em></p>
</div>`;
/* ============ Pages 11–12: Khách hàng (left) + Lời cảm ơn (right) ============ */
const CLIENT_GROUPS = [
  ['Doanh nghiệp trong nước', [['mb', 'MB Bank'], ['tpbank', 'TPBank'], ['goldengate', 'Golden Gate'], ['fecredit', 'FE Credit'], ['matbao', 'Mắt Bão BPO'], ['olli', 'Olli', '#cc1b06'], ['onschool', 'Onschool'], ['thanhcong', 'Thành Công']]],
  ['Tập đoàn quốc tế &amp; FDI', [['concentrix', 'Concentrix'], ['transcosmos', 'transcosmos Vietnam'], ['saltlux', 'Saltlux Technology'], ['lazada', 'Lazada'], ['juliesandlau', 'Julie Sandlau Vietnam'], ['shopee', 'Shopee', '#ee4d2d'], ['zenyum', 'Zenyum'], ['partner8', 'Đối tác']]]
];
const P_CLIENTS = `<div class="pg clients-page">
  <span class="cl-arc" aria-hidden="true"></span>
  ${eb('Khách hàng &amp; Đối tác')}
  <h2 class="cl-title">Khách hàng <em>tiêu biểu</em></h2>
  <div class="cl-band">
    ${CLIENT_GROUPS.map(([g, list]) => `<div class="cl-group"><p class="cl-label">${g}</p><ul class="cl-grid">${list.map(([k, n, bg]) => `<li class="cl-logo"${bg ? ` style="background:${bg}"` : ''}><img src="public/images/clients/${k}.png" alt="${n}"></li>`).join('')}</ul></div>`).join('')}
  </div>
  <p class="cl-note">Cùng hơn <b>800+</b> doanh nghiệp tin tưởng đồng hành</p>
</div>`;
const P_THANKS = `<div class="pg thanks-page">
  ${eb('Lời cảm ơn')}
  <h2 class="th-title">Trân trọng <em>cảm ơn</em></h2>
  <span class="th-rule" aria-hidden="true"></span>
  <div class="th-band">
    <div class="th-card">
      <p>Công ty <b>Light Human</b> xin gửi lời cảm ơn chân thành đến Quý Khách hàng và Quý Đối tác đã tin tưởng, lựa chọn và đồng hành cùng chúng tôi trong suốt thời gian qua.</p>
      <p>Sự tin tưởng và ủng hộ của Quý vị chính là nguồn động lực to lớn để <b>Light Human</b> không ngừng nỗ lực, đổi mới và nâng cao chất lượng dịch vụ, mang đến những giải pháp nhân sự hiệu quả, chuyên nghiệp và phù hợp với nhu cầu của từng doanh nghiệp.</p>
      <p>Chúng tôi luôn trân trọng mỗi cơ hội hợp tác, mỗi mối quan hệ được xây dựng và những giá trị tốt đẹp mà hai bên cùng tạo nên. <b>Light Human</b> tin rằng, sự đồng hành và hợp tác bền vững chính là nền tảng cho những thành công lâu dài trong tương lai.</p>
      <p>Kính chúc Quý Khách hàng và Quý Đối tác luôn dồi dào sức khỏe, thành công và thịnh vượng. Hy vọng <b>Light Human</b> sẽ tiếp tục được đồng hành, hợp tác và phát triển cùng Quý vị trên những chặng đường sắp tới.</p>
      <p class="th-regards">Trân trọng</p>
    </div>
  </div>
  <div class="th-sign"><span class="th-thanks">Thank you!</span><span class="th-by">Ban lãnh đạo Light Human</span></div>
</div>`;
const PAGES = [OLD[0], INTRO_L, INTRO_R, P_CAP, P_WHY, PROC_L, PROC_R, P_LEAD, PH1, P_ACH1, P_ACH2, P_CLIENTS, P_THANKS, OLD[1]];

const book = document.getElementById('book'), shift = document.getElementById('shift'), stage = document.body;
const prevB = document.getElementById('prev'), nextB = document.getElementById('next'), stat = document.getElementById('status');
let single = false, n = 0, leaves = [], L = 0;
let isAnimating = false;
let animationId = null;
let flipStartTime = 0;
let flipDuration = 1150;
let flipDirection = 1; // 1 = forward, -1 = backward
let currentFlipLeaf = null;

// Tracking is baked into per-character spans (no CSS letter-spacing): letter-spacing
// rendered as "L IGHTH UMANP ROFILE" in the browser and in html2canvas.
const spaced = t => `<span class="sp" role="text" aria-label="${t}">${[...t].map(c => `<span aria-hidden="true">${c === ' ' ? '&nbsp;' : c}</span>`).join('')}</span>`;
const folio = i => {
  if (i === 0 || i === PAGES.length - 1) return '';
  const od = /class="pg[^"]*\bdark\b/.test(PAGES[i]) ? ' od' : '', n = String(i).padStart(2, '0');
  return i % 2 ? `<span class="folio fl${od}"><b>${n}</b><i></i>${spaced('LIGHT HUMAN PROFILE')}</span>` : `<span class="folio fr${od}">${spaced('PERSONNEL LOVE')}<i></i><b>${n}</b></span>`
};

function faceHTML(i, cls, edge) {
  const html = PAGES[i];
  const idx = html.lastIndexOf('</div>');
  return `<div class="face ${cls}" data-page="${i}" data-edge="${edge}">${html.slice(0, idx)}</div>${folio(i)}</div>`
}

function build() {
  single = matchMedia('(max-width:760px)').matches;
  document.body.classList.toggle('single', single);
  const total = PAGES.length;
  L = single ? total : total / 2;
  let page = single ? n : Math.min(n * 2, total - 1);
  book.innerHTML = ''; leaves = [];
  for (let i = 0; i < L; i++) {
    const d = document.createElement('div'); d.className = 'leaf';
    d.innerHTML = single ? faceHTML(i, 'front', 'r') : faceHTML(2 * i, 'front', 'r') + faceHTML(2 * i + 1, 'back', 'l');
    book.appendChild(d); leaves.push(d);
  }
  n = single ? Math.min(page, L - 1) : Math.min(Math.ceil(page / 2), L);
  apply(n, false);
}

// Gentle, unhurried page flip easing (smooth start and slow graceful settle)
const easeInOutBook = t => {
  const sine = -(Math.cos(Math.PI * t) - 1) / 2;
  const out = 1 - Math.pow(1 - t, 2.2);
  return 0.65 * sine + 0.35 * out;
};

function updateFlipProgress(leaf, progress, direction) {
  const easedProgress = easeInOutBook(progress);
  const angle = direction > 0 ? -180 * easedProgress : -180 * (1 - easedProgress);
  const foldState = direction > 0 ? easedProgress : (1 - easedProgress);

  leaf.style.transform = `rotateY(${angle}deg)`;
  leaf.style.transformOrigin = 'left center';

  if (single) {
    leaf.style.visibility = 'visible';
    leaf.style.opacity = direction > 0
      ? (easedProgress < 0.5 ? 1 : Math.max(0, 1 - (easedProgress - 0.5) * 2))
      : Math.min(1, easedProgress * 2);
  }

  const faces = leaf.querySelectorAll('.face');
  const midCurve = Math.sin(easedProgress * Math.PI);
  faces.forEach(face => {
    const isFront = face.classList.contains('front');
    const shadowOpacity = isFront
      ? Math.min(0.55, foldState * 0.85)
      : Math.min(0.55, (1 - foldState) * 0.85);
    const highlightOpacity = Math.max(0, 0.18 * midCurve);

    face.style.setProperty('--shadow-opacity', shadowOpacity);
    face.style.setProperty('--highlight-opacity', highlightOpacity);
  });
}

function animateFlip(targetLeafIndex, direction, targetN, from, callback) {
  if (isAnimating) return;
  isAnimating = true;

  const leaf = leaves[targetLeafIndex];
  if (!leaf) { isAnimating = false; if (callback) callback(); return; }

  currentFlipLeaf = leaf;

  // Prepare non-animating leaves cleanly before animation starts
  leaves.forEach((lf, i) => {
    if (i === targetLeafIndex) return;
    const flipped = direction > 0 ? i < targetN : i < targetN;
    lf.classList.toggle('flipped', flipped);
    lf.style.zIndex = flipped ? i + 1 : L - i;
  });

  // Ensure both source and target pages stay visible during the turn
  const totalPages = PAGES.length;
  const activePages = new Set([
    ...(single ? [from] : [2 * from - 1, 2 * from]),
    ...(single ? [targetN] : [2 * targetN - 1, 2 * targetN])
  ]);
  book.querySelectorAll('.face').forEach(f => {
    const on = activePages.has(+f.dataset.page);
    f.inert = !on;
    f.setAttribute('aria-hidden', on ? 'false' : 'true');
  });

  // Disable CSS transitions while JS drives every frame, and place leaf on top
  leaf.classList.add('flipping');
  leaf.style.zIndex = 200;
  updateFlipProgress(leaf, 0, direction);

  const startTime = performance.now();
  const duration = flipDuration;

  function step(timestamp) {
    const elapsed = timestamp - startTime;
    const progress = Math.min(1, elapsed / duration);

    updateFlipProgress(leaf, progress, direction);

    if (progress < 1) {
      animationId = requestAnimationFrame(step);
    } else {
      // Lock final resting state BEFORE removing .flipping so CSS transition never triggers
      const flipped = direction > 0;
      leaf.classList.toggle('flipped', flipped);
      leaf.style.transform = '';
      leaf.style.opacity = '';
      leaf.style.visibility = '';
      leaf.style.zIndex = flipped ? targetLeafIndex + 1 : L - targetLeafIndex;
      void leaf.offsetHeight;

      leaf.querySelectorAll('.face').forEach(face => {
        face.style.removeProperty('--shadow-opacity');
        face.style.removeProperty('--highlight-opacity');
      });

      // Reset spine shadow
      const bookEl = document.querySelector('.book');
      if (bookEl) {
        bookEl.style.removeProperty('--spine-shadow-opacity');
      }

      requestAnimationFrame(() => {
        leaf.classList.remove('flipping');
      });

      isAnimating = false;
      animationId = null;
      currentFlipLeaf = null;
      if (callback) callback();
    }
  }

  animationId = requestAnimationFrame(step);
}

function apply(from, animate = true) {
  if (isAnimating) return;

  const targetN = n;

  if (animate && from !== targetN) {
    const direction = targetN > from ? 1 : -1;
    const leafIndex = direction > 0 ? targetN - 1 : targetN;

    animateFlip(leafIndex, direction, targetN, from, () => {
      updateVisibility(targetN);
      updateUI(targetN);
    });
  } else {
    leaves.forEach((lf, i) => {
      const flipped = i < targetN;
      lf.classList.toggle('flipped', flipped);
      lf.style.zIndex = flipped ? i + 1 : L - i;
    });
    updateVisibility(targetN);
    updateUI(targetN);
  }
}

function updateVisibility(currentN) {
  const total = PAGES.length;
  const vis = single ? [currentN] : [2 * currentN - 1, 2 * currentN].filter(p => p >= 0 && p < total);
  book.querySelectorAll('.face').forEach(f => {
    const on = vis.includes(+f.dataset.page);
    f.inert = !on;
    f.setAttribute('aria-hidden', on ? 'false' : 'true')
  });
}

function updateUI(currentN) {
  const total = PAGES.length;
  const vis = single ? [currentN] : [2 * currentN - 1, 2 * currentN].filter(p => p >= 0 && p < total);
  shift.className = 'shift' + (single ? '' : (currentN === 0 ? '' : (currentN === L ? ' end' : ' mid')));
  const inner = vis.filter(q => q > 0 && q < total - 1);
  let lab = inner.length ? `Trang ${inner.length > 1 ? inner[0] + '–' + inner[1] : inner[0]} / ${total - 2}` : '';
  if (vis.includes(0)) lab = 'Bìa';
  if (vis.includes(total - 1)) lab = (inner.length ? lab + ' · ' : '') + 'Bìa sau';
  stat.textContent = lab;
  prevB.disabled = currentN === 0;
  nextB.disabled = single ? currentN >= L - 1 : currentN >= L;
}

function go(t) {
  if (isAnimating) return;
  t = Math.max(0, Math.min(single ? L - 1 : L, t));
  if (t === n) return;
  const f = n;
  n = t;
  shift.className = 'shift' + (single ? '' : (n === 0 ? '' : (n === L ? ' end' : ' mid')));
  apply(f, true)
}

const pageToN = p => single ? p : Math.ceil(p / 2);
prevB.onclick = () => go(n - 1);
nextB.onclick = () => go(n + 1);

const tocB = document.getElementById('toc'), menu = document.getElementById('menu');
const setMenu = o => {
  if (!menu || !tocB) return;
  menu.hidden = !o;
  tocB.setAttribute('aria-expanded', o);
};
if (tocB && menu) {
  menu.innerHTML = toc.map(([t, p]) => `<button type="button" data-go="${p}">${t}<i>${String(p).padStart(2, '0')}</i></button>`).join('');
  tocB.onclick = () => setMenu(menu.hidden);
}

let sx = null, sy = null, didSwipe = false;
document.addEventListener('click', e => {
  const b = e.target.closest('[data-go]');
  if (b) { setMenu(false); go(pageToN(+b.dataset.go)); return }
  if (!e.target.closest('#menu,#toc')) setMenu(false);
  if (didSwipe) { didSwipe = false; return }
  if (e.target.closest('a,button') || isAnimating) return;
  const f = e.target.closest('.face');
  if (!f) return;
  if (single) {
    const r = book.getBoundingClientRect();
    const x = e.clientX - r.left;
    if (x < r.width * 0.25) go(n - 1);
    else if (x > r.width * 0.75) go(n + 1);
    return;
  }
  +f.dataset.page % 2 === 0 ? go(n + 1) : go(n - 1);
});

document.addEventListener('keydown', e => {
  if (e.target.closest('input,textarea')) return;
  if (e.key === 'Escape' && menu && !menu.hidden) { setMenu(false); tocB?.focus(); return }
  if (isAnimating) return;
  if (e.key === 'ArrowRight') go(n + 1);
  else if (e.key === 'ArrowLeft') go(n - 1);
  else if (e.key === 'Home') go(0);
  else if (e.key === 'End') go(single ? L - 1 : L);
});

book.addEventListener('pointerdown', e => { sx = e.clientX; sy = e.clientY; didSwipe = false });
book.addEventListener('pointercancel', () => { sx = null; sy = null });
book.addEventListener('pointerup', e => {
  if (sx === null || sy === null || isAnimating) { sx = null; sy = null; return }
  const dx = e.clientX - sx, dy = e.clientY - sy;
  sx = null; sy = null;
  if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
    didSwipe = true;
    go(n + (dx < 0 ? 1 : -1));
  }
});

let rt;
matchMedia('(max-width:760px)').addEventListener('change', () => {
  clearTimeout(rt);
  rt = setTimeout(build, 50)
});

build();

/* ============ Shared Offscreen A4 Renderer for PDF & PPTX ============ */
async function renderPageToCanvas(pageIdx, scale = 2) {
  await document.fonts.ready;

  const pageW = 794;
  const pageH = 1123; // Exact A4 Portrait ratio (1 : 1.4143)
  const edge = pageIdx % 2 === 0 ? 'r' : 'l';

  const host = document.createElement('div');
  host.style.cssText = `position:fixed;left:-99999px;top:0;width:${pageW}px;height:${pageH}px;overflow:hidden;z-index:-1;pointer-events:none;`;
  const faceWrap = document.createElement('div');
  faceWrap.innerHTML = faceHTML(pageIdx, 'front', edge);
  const faceEl = faceWrap.firstElementChild;
  faceEl.style.cssText = `position:relative;width:${pageW}px;height:${pageH}px;transform:none;inset:auto;container-type:size;overflow:hidden;`;
  host.appendChild(faceEl);
  document.body.appendChild(host);

  try {
    // Wait for all images in this page to finish loading
    const imgs = Array.from(faceEl.querySelectorAll('img'));
    await Promise.all(imgs.map(img => {
      if (img.complete && img.naturalWidth > 0) return Promise.resolve();
      return new Promise(res => {
        img.onload = res;
        img.onerror = res;
      });
    }));

    // html2canvas paints blurred box-shadows as solid fills (grey letter card on p.12),
    // so drop them from the export clone; the gold logo rings use a border instead.
    faceEl.querySelectorAll('.th-card, .cl-logo').forEach(el => { el.style.boxShadow = 'none'; });

    // html2canvas mis-draws text that has letter-spacing (garbled folio such as
    // "L IGHTH UMANP ROFILE", dropped spaces such as "Tậntâm"). Bake spacing and
    // text-transform into one inline-block span per character for every such element.
    faceEl.querySelectorAll('*').forEach(el => {
      if (el.closest('svg') || el.tagName === 'SCRIPT') return;
      const cs = getComputedStyle(el);
      const ls = parseFloat(cs.letterSpacing) || 0;
      const upper = cs.textTransform === 'uppercase';
      if (!ls && !upper) return;
      el.style.letterSpacing = '0';
      el.style.textTransform = 'none';
      Array.from(el.childNodes).forEach(node => {
        if (node.nodeType !== 3 || !node.textContent.trim()) return;
        const wrap = document.createElement('span');
        wrap.style.cssText = 'display:inline-flex;white-space:pre;';
        const text = upper ? node.textContent.toUpperCase() : node.textContent;
        for (const ch of text.replace(/\s+/g, ' ')) {
          const c = document.createElement('span');
          c.textContent = ch === ' ' ? '\u00a0' : ch;
          c.style.cssText = `display:inline-block;margin-right:${ls}px;`;
          wrap.appendChild(c);
        }
        node.replaceWith(wrap);
      });
    });

    // Convert object-fit + object-position into exact pixel box so html2canvas renders 100% identically
    imgs.forEach(img => {
      const nw = img.naturalWidth, nh = img.naturalHeight;
      if (!nw || !nh) return;
      const cs = getComputedStyle(img);
      const fit = cs.objectFit;
      if (fit !== 'cover' && fit !== 'contain') return;

      const parent = img.parentElement;
      const isImgPg = parent.classList.contains('imgpg');
      // Use the parent's content box (minus padding), as CSS width:200% does, so the two
      // halves of a padded spread (PROC_L/PROC_R) line up exactly at the spine.
      const pcs = getComputedStyle(parent);
      const iw = isImgPg ? parent.clientWidth - parseFloat(pcs.paddingLeft) - parseFloat(pcs.paddingRight) : img.clientWidth;
      const ih = isImgPg ? parent.clientHeight - parseFloat(pcs.paddingTop) - parseFloat(pcs.paddingBottom) : img.clientHeight;
      if (!iw || !ih) return;

      const isRightHalf = parseFloat(cs.marginLeft) < -10;
      const isDoubleWidth = parseFloat(img.style.width) >= 199 || cs.width === `${iw * 2}px`;

      const boxW = isDoubleWidth ? iw * 2 : iw;
      const boxH = ih;
      const s = fit === 'cover' ? Math.max(boxW / nw, boxH / nh) : Math.min(boxW / nw, boxH / nh);
      const rw = nw * s;
      const rh = nh * s;

      const posParts = (cs.objectPosition || '50% 50%').split(/\s+/);
      const parsePos = (v, fallback) => {
        if (!v) return fallback;
        if (v === 'left' || v === 'top') return 0;
        if (v === 'center') return 0.5;
        if (v === 'right' || v === 'bottom') return 1;
        if (v.endsWith('%')) return parseFloat(v) / 100;
        return fallback;
      };
      const px = parsePos(posParts[0], 0.5);
      const py = parsePos(posParts[1], 0.5);

      const left = (boxW - rw) * px - (isRightHalf ? iw : 0);
      const top = (boxH - rh) * py;

      const box = document.createElement('div');
      box.style.cssText = `position:relative;width:${iw}px;height:${ih}px;overflow:hidden;border-radius:${cs.borderRadius};flex-shrink:0;`;
      parent.insertBefore(box, img);
      box.appendChild(img);

      img.style.position = 'absolute';
      img.style.maxWidth = 'none';
      img.style.width = `${rw}px`;
      img.style.height = `${rh}px`;
      img.style.left = `${left}px`;
      img.style.top = `${top}px`;
      img.style.marginLeft = '0';
      img.style.borderRadius = '0';
      img.style.objectFit = 'fill';
    });

    await new Promise(r => requestAnimationFrame(r));

    return await html2canvas(faceEl, {
      scale,
      useCORS: true,
      logging: false,
      backgroundColor: '#fbfaf7',
      width: pageW,
      height: pageH,
      windowWidth: pageW,
      windowHeight: pageH
    });
  } finally {
    document.body.removeChild(host);
  }
}

/* ============ PDF Export ============ */
async function exportToPDF() {
  const exportBtn = document.getElementById('exportPdf');
  const originalText = exportBtn.textContent;
  exportBtn.disabled = true;

  try {
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const a4W = 210, a4H = 297;
    const totalPages = PAGES.length;

    // Pages whose left half starts a full-bleed spread that should stay joined in the PDF
    // (5–6: process diagram). They are rendered separately, stitched side by side and
    // placed on one landscape page twice the width of A4.
    const joinedSpreads = new Set([PAGES.indexOf(PROC_L)].filter(i => i >= 0 && i + 1 < totalPages));

    for (let pageIdx = 0; pageIdx < totalPages; pageIdx++) {
      exportBtn.textContent = `PDF ${pageIdx + 1}/${totalPages}...`;
      if (joinedSpreads.has(pageIdx)) {
        const left = await renderPageToCanvas(pageIdx, 2);
        exportBtn.textContent = `PDF ${pageIdx + 2}/${totalPages}...`;
        const right = await renderPageToCanvas(pageIdx + 1, 2);
        const spread = document.createElement('canvas');
        spread.width = left.width + right.width;
        spread.height = Math.max(left.height, right.height);
        const ctx = spread.getContext('2d');
        ctx.drawImage(left, 0, 0);
        ctx.drawImage(right, left.width, 0);
        if (pageIdx > 0) pdf.addPage([a4W * 2, a4H], 'landscape');
        pdf.addImage(spread.toDataURL('image/jpeg', 0.95), 'JPEG', 0, 0, a4W * 2, a4H);
        pageIdx++; // right half already placed
        continue;
      }
      const canvas = await renderPageToCanvas(pageIdx, 2);
      const imgData = canvas.toDataURL('image/jpeg', 0.95);
      if (pageIdx > 0) pdf.addPage('a4', 'portrait');
      pdf.addImage(imgData, 'JPEG', 0, 0, a4W, a4H);
    }

    pdf.save('Light-Human-Ho-so-nang-luc.pdf');
  } catch (err) {
    console.error('Export PDF failed:', err);
    if (err && (err.name === 'SecurityError' || /tainted/i.test(err.message))) {
      alert('Trình duyệt chặn xuất canvas khi mở trực tiếp file://. Hệ thống sẽ mở hộp thoại In để bạn chọn "Lưu dưới dạng PDF" (Save as PDF), hoặc hãy chạy qua localhost / website để tải trực tiếp.');
      window.print();
    } else {
      alert('Không thể xuất PDF: ' + (err?.message || err));
    }
  } finally {
    exportBtn.textContent = originalText;
    exportBtn.disabled = false;
  }
}

/* ============ PPTX Export ============ */
async function exportToPPTX() {
  const exportBtn = document.getElementById('exportPptx');
  const originalText = exportBtn.textContent;
  exportBtn.disabled = true;

  try {
    const PptxCtor = window.PptxGenJS || window.pptxgen;
    if (!PptxCtor) throw new Error('Không tìm thấy thư viện PptxGenJS.');
    const pptx = new PptxCtor();
    const slideW = 8.27;
    const slideH = 11.69; // A4 Portrait in inches
    pptx.defineLayout({ name: 'A4_PORTRAIT', width: slideW, height: slideH });
    pptx.layout = 'A4_PORTRAIT';

    const totalPages = PAGES.length;
    for (let pageIdx = 0; pageIdx < totalPages; pageIdx++) {
      exportBtn.textContent = `PPTX ${pageIdx + 1}/${totalPages}...`;
      const canvas = await renderPageToCanvas(pageIdx, 2);
      const imgData = canvas.toDataURL('image/png');
      const slide = pptx.addSlide();
      slide.addImage({ data: imgData, x: 0, y: 0, w: slideW, h: slideH });
    }

    await pptx.writeFile({ fileName: 'Light-Human-Ho-so-nang-luc.pptx' });
  } catch (err) {
    console.error('Export PPTX failed:', err);
    if (err && (err.name === 'SecurityError' || /tainted/i.test(err.message))) {
      alert('Trình duyệt chặn xuất PPTX khi mở trực tiếp bằng file://. Vui lòng mở dự án qua localhost hoặc link web (https://) để tải PPTX.');
    } else {
      alert('Không thể xuất PPTX: ' + (err?.message || err));
    }
  } finally {
    exportBtn.textContent = originalText;
    exportBtn.disabled = false;
  }
}

document.getElementById('exportPdf')?.addEventListener('click', exportToPDF);
document.getElementById('exportPptx')?.addEventListener('click', exportToPPTX);