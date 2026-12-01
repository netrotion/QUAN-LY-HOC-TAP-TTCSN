import React, { useState, useEffect, useCallback } from 'react';
import { plannerStore } from '../services/plannerStore.js';
import { DatePicker } from '../components/DatePicker.js';
import { SvgIcon } from '../components/SvgIcon.js';

/**
 * Mẫu hồ sơ sinh viên chuẩn HaUI phục vụ khám phá và kiểm thử
 */
export const SAMPLE_K16_PROFILE = Object.freeze({
  studentId: '2020601234',
  fullName: 'Nguyễn Văn An',
  studentCode: '2020601234',
  majorName: 'Kỹ thuật phần mềm',
  majorCode: '7480103',
  cohort: 'K16 (2021 - 2025)',
  faculty: 'Trường Công nghệ Thông tin & Truyền thông',
  advisorClass: 'KTPM01-K16',
  institutionName: 'Đại học Công nghiệp Hà Nội',
  cpa: 3.18,
  gpa: 3.32,
  accumulatedCredits: 108,
  totalCreditsRequired: 145,
  riskLevel: 'SAFE',
  warningMessages: ['Cần hoàn thành môn Toán rời rạc (MATH1002 - Điểm F) trước khi đăng ký đồ án tốt nghiệp.']
});

/**
 * Danh mục các Trường / Khoa và Danh sách Chuyên ngành / Chương trình đào tạo chuẩn Đại học Công nghiệp Hà Nội (HaUI)
 */
export const HAUI_FACULTIES_AND_MAJORS = Object.freeze({
  'Trường Ngoại ngữ - Du lịch': [
    'Ngôn ngữ Anh',
    'Ngôn ngữ Trung Quốc',
    'Ngôn ngữ Trung Quốc (2+2)',
    'Trung Quốc học',
    'Ngôn ngữ Nhật',
    'Ngôn ngữ Hàn Quốc',
    'Ngôn ngữ học',
    'Du lịch',
    'Quản trị dịch vụ du lịch và lữ hành',
    'Quản trị khách sạn',
    'Quản trị nhà hàng và dịch vụ ăn uống',
    'Du lịch (CTĐT bằng tiếng Anh)',
    'Quản trị dịch vụ du lịch và lữ hành (CTĐT bằng tiếng Anh)',
    'Quản trị khách sạn (CTĐT bằng tiếng Anh)',
    'Quản trị nhà hàng và dịch vụ ăn uống (CTĐT bằng tiếng Anh)'
  ],
  'Trường Cơ khí - Ô tô': [
    'Công nghệ kỹ thuật cơ khí',
    'Công nghệ kỹ thuật cơ khí (CTĐT bằng tiếng Anh)',
    'Công nghệ kỹ thuật khuôn mẫu',
    'Thiết kế cơ khí và kiểu dáng công nghiệp',
    'Công nghệ kỹ thuật cơ điện tử',
    'Công nghệ kỹ thuật cơ điện tử (CTĐT bằng tiếng Anh)',
    'Công nghệ kỹ thuật cơ điện tử ô tô',
    'Robot và trí tuệ nhân tạo',
    'Công nghệ kỹ thuật ô tô',
    'Công nghệ kỹ thuật ô tô (CTĐT bằng tiếng Anh)',
    'Kỹ thuật ô tô và năng lượng mới',
    'Kỹ thuật cơ khí động lực',
    'Kỹ thuật hệ thống công nghiệp'
  ],
  'Trường Kinh tế': [
    'Kiểm toán',
    'Kế toán',
    'Kế toán (CTĐT bằng tiếng Anh)',
    'Marketing',
    'Marketing (CTĐT bằng tiếng Anh)',
    'Logistic và quản lý chuỗi cung ứng',
    'Phân tích dữ liệu kinh doanh',
    'Quản trị kinh doanh',
    'Quản trị kinh doanh (CTĐT bằng tiếng Anh)',
    'Quản trị nhân lực',
    'Quản trị văn phòng',
    'Tài chính ngân hàng',
    'Tài chính ngân hàng (CTĐT bằng tiếng Anh)',
    'Kinh tế đầu tư'
  ],
  'Trường Công nghệ Thông tin & Truyền thông': [
    'Khoa học máy tính',
    'Khoa học máy tính (CTĐT bằng tiếng Anh)',
    'Trí tuệ nhân tạo',
    'Mạng máy tính và truyền thông dữ liệu',
    'Kỹ thuật phần mềm',
    'Hệ thống thông tin',
    'Công nghệ thông tin',
    'Công nghệ thông tin (CTĐT bằng tiếng Anh)',
    'Công nghệ đa phương tiện',
    'An toàn thông tin'
  ],
  'Trường Điện - Điện tử': [
    'CNKT Điện tử - Viễn thông (CTĐT bằng tiếng Anh)',
    'CNKT Điện tử - Viễn thông',
    'CNKT Điện tử y sinh',
    'CNKT Điện - Điện tử (CTĐT bằng tiếng Anh)',
    'CNKT Điện - Điện tử',
    'CNKT Điều khiển và tự động hóa',
    'CNKT Máy tính',
    'CNKT Nhiệt',
    'KT sản xuất thông minh',
    'Năng lượng tái tạo',
    'Vi mạch bán dẫn'
  ],
  'Khoa Công nghệ Hóa': [
    'Công nghệ kỹ thuật hóa học',
    'Công nghệ vật liệu',
    'Công nghệ kỹ thuật môi trường',
    'Công nghệ thực phẩm',
    'Hóa dược'
  ],
  'Khoa CN May & TKTT': [
    'Công nghệ dệt, may',
    'Thiết kế Thời trang',
    'Công nghệ vật liệu dệt, may'
  ]
});

/**
 * Danh sách Đơn vị / Trường / Khoa thuộc Đại học Công nghiệp Hà Nội (HaUI)
 */
export const HAUI_MEMBER_SCHOOLS = Object.freeze(Object.keys(HAUI_FACULTIES_AND_MAJORS));

/**
 * Danh sách Khóa học chuẩn Đại học Công nghiệp Hà Nội (HaUI)
 */
export const HAUI_COHORTS = Object.freeze([
  'K16 (2021 - 2025)',
  'K17 (2022 - 2026)',
  'K18 (2023 - 2027)',
  'K19 (2024 - 2028)',
  'K20 (2025 - 2029)',
  'K21 (2026 - 2030)'
]);

/** Backend lưu khóa dạng "K19", form hiển thị "K19 (2024 - 2028)". */
export function cohortLabel(cohort) {
  if (!cohort) return '';
  return HAUI_COHORTS.find((label) => label.split(' ')[0] === cohort) || cohort;
}

function isLiveProfile(api) {
  return typeof api?.academic?.updateProfile === 'function' && typeof api?.isMockMode === 'function' && !api.isMockMode();
}

/**
 * Body của PUT /students/me (UpdateStudentProfileRequest). Trường null là giữ nguyên giá trị cũ;
 * curriculumId không gửi vì đổi CTĐT sẽ làm thay đổi dữ liệu học vụ.
 */
export function buildProfileUpdate({ fullName, email, className, cohort, dataRevision }) {
  return {
    fullName: fullName?.trim() || null,
    email: email?.trim() || null,
    className: className?.trim() || null,
    cohort: cohort?.trim().split(' ')[0] || null,
    curriculumId: null,
    dataRevision
  };
}

const PROGRAM_SELECT_TRIGGER_STYLE = Object.freeze({
  minHeight: '44px',
  padding: '10px 40px 10px 16px'
});

/**
 * Tra cứu danh sách ngành/chương trình đào tạo theo Khoa/Trường
 * @param {string} facultyName
 * @returns {string[]}
 */
export function getMajorsForFaculty(facultyName) {
  if (!facultyName) return HAUI_FACULTIES_AND_MAJORS['Trường Công nghệ Thông tin & Truyền thông'];
  if (HAUI_FACULTIES_AND_MAJORS[facultyName]) return HAUI_FACULTIES_AND_MAJORS[facultyName];

  const norm = facultyName.toLowerCase();
  for (const [key, majors] of Object.entries(HAUI_FACULTIES_AND_MAJORS)) {
    const keyNorm = key.toLowerCase();
    if (
      norm === keyNorm ||
      (norm.includes('thông tin') && keyNorm.includes('thông tin')) ||
      (norm.includes('cơ khí') && keyNorm.includes('cơ khí')) ||
      (norm.includes('kinh tế') && keyNorm.includes('kinh tế')) ||
      (norm.includes('điện') && keyNorm.includes('điện')) ||
      (norm.includes('ngoại ngữ') && keyNorm.includes('ngoại ngữ')) ||
      (norm.includes('hóa') && keyNorm.includes('hóa')) ||
      (norm.includes('may') && keyNorm.includes('may'))
    ) {
      return majors;
    }
  }
  return HAUI_FACULTIES_AND_MAJORS['Trường Công nghệ Thông tin & Truyền thông'];
}

/**
 * Tính số lượng trường đã điền và phần trăm hoàn thành hồ sơ theo dữ liệu thực tế trên form.
 */
export function computeProfileCompletion(fields) {
  if (!Array.isArray(fields) || fields.length === 0) {
    return { filledCount: 0, totalCount: 0, percent: 0 };
  }
  const totalCount = fields.length;
  const filledCount = fields.filter((val) => String(val ?? '').trim().length > 0).length;
  return {
    filledCount,
    totalCount,
    percent: Math.round((filledCount / totalCount) * 100)
  };
}

/**
 * Màn hình Hồ sơ Sinh viên & Tùy chọn Học tập cá nhân (Student Profile) — TV3
 * Dựa trên prototype `student_profile/code.html` và yêu cầu Task 3.12:
 *
 * 1. Hiển thị thông tin hành chính, học vụ cá nhân (MSSV, Họ tên, Ngành, CPA 3.18, GPA, 108/145 TC).
 * 2. Thiết lập mục tiêu học tập cá nhân (Mục tiêu CPA 3.20/3.60, lộ trình chuẩn 4 năm vs học vượt 3.5 năm, chuyên ngành hẹp).
 * 3. Trích xuất kế hoạch đang theo dõi từ plannerStore và cung cấp liên kết sang Study Planner.
 * 4. Trạng thái Chưa có hồ sơ (Empty State):
 *    - Hướng dẫn sinh viên mở luồng nhập bảng điểm chung của TV2 (/transcript).
 *    - Cung cấp nút tải hồ sơ mẫu K16 để trải nghiệm hệ thống.
 * 5. Đầy đủ các nút chuyển đổi trạng thái kiểm thử (Hồ sơ chuẩn, Chưa có hồ sơ, Mô phỏng Lỗi).
 *
 * @param {Object} props
 * @param {Object} props.api - Singleton API Client từ TV2
 * @param {Object} props.ui - Shared UI Library V0 từ TV2
 * @param {Function} [props.onOpenTranscript] - Callback mở luồng nhập bảng điểm TV2
 * @param {Function} [props.onOpenPlanner] - Callback chuyển sang Study Planner
 * @param {Object|null} [props.initialProfileData] - Dữ liệu hồ sơ khởi tạo
 * @param {boolean} [props.initialLoading] - Trạng thái loading khởi tạo
 */
export function StudentProfilePage({
  api,
  ui,
  onOpenTranscript,
  onOpenPlanner,
  onNavigate,
  initialProfileData = undefined,
  initialLoading = false
} = {}) {
  const {
    Button,
    Card,
    Loading,
    Error: ErrorBox,
    EmptyState
  } = ui || {};

  const [profileData, setProfileData] = useState(() => {
    if (initialProfileData !== undefined && initialProfileData !== null) {
      return {
        ...initialProfileData,
        cpa: initialProfileData.cpa !== null && initialProfileData.cpa !== undefined ? initialProfileData.cpa : 0,
        gpa: initialProfileData.gpa !== null && initialProfileData.gpa !== undefined ? initialProfileData.gpa : 0,
        accumulatedCredits: initialProfileData.accumulatedCredits !== null && initialProfileData.accumulatedCredits !== undefined ? initialProfileData.accumulatedCredits : 0
      };
    }
    return null;
  });
  const [loading, setLoading] = useState(
    initialProfileData !== undefined ? initialLoading : true
  );
  const [error, setError] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  // Form fields editable — khởi tạo từ initialProfileData (nếu có), để trống những thông tin chưa nhập
  const [fullNameInput, setFullNameInput] = useState(() => initialProfileData?.fullName || '');
  const [dobInput, setDobInput] = useState(() => initialProfileData?.dob || '');
  const [genderInput, setGenderInput] = useState(() => initialProfileData?.gender || '');
  const [personalEmailInput, setPersonalEmailInput] = useState(() => initialProfileData?.personalEmail || '');
  const [phoneInput, setPhoneInput] = useState(() => initialProfileData?.phone || '');
  const [addressInput, setAddressInput] = useState(() => initialProfileData?.address || '');
  const [advisorClassInput, setAdvisorClassInput] = useState(() => initialProfileData?.advisorClass || '');
  const [institutionInput, setInstitutionInput] = useState(() => initialProfileData?.institutionName || '');
  const [facultyInput, setFacultyInput] = useState(() => initialProfileData?.faculty || '');
  const [majorNameInput, setMajorNameInput] = useState(() => initialProfileData?.majorName || '');
  const [cohortInput, setCohortInput] = useState(() => initialProfileData?.cohort || '');

  // Tùy chọn mục tiêu cá nhân
  const [targetCpa, setTargetCpa] = useState('3.20');
  const [graduationPace, setGraduationPace] = useState('STANDARD'); // 'STANDARD' (4 năm) | 'FAST' (3.5 năm)
  const [specialization, setSpecialization] = useState(() => initialProfileData?.specialization || '');

  const currentPlan = plannerStore.getPlan();
  const profileFields = profileData
    ? [
        profileData.studentCode,
        fullNameInput,
        dobInput,
        genderInput,
        profileData.email,
        personalEmailInput,
        phoneInput,
        addressInput
      ]
    : [];
  const {
    filledCount: filledProfileFieldCount,
    totalCount: totalProfileFieldCount,
    percent: profileCompletion
  } = computeProfileCompletion(profileFields);

  const showToast = useCallback((msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3500);
  }, []);

  // Xử lý khi người dùng đổi Trường thuộc HaUI / Khoa đào tạo -> cập nhật danh sách ngành tương ứng
  const handleFacultyChange = useCallback((e) => {
    const newFaculty = e.target.value;
    setFacultyInput(newFaculty);
    setMajorNameInput('');
  }, []);

  // Điều hướng an toàn
  const navigateTo = useCallback((path) => {
    if (typeof window !== 'undefined' && window.location) {
      if (window.location.hash) {
        window.location.hash = `#${path.startsWith('/') ? path : '/' + path}`;
      } else {
        window.location.pathname = path;
      }
    }
  }, []);

  // Mở luồng nhập bảng điểm chung của TV2
  const handleOpenTranscript = useCallback(() => {
    showToast('Đang chuyển đến luồng Nhập bảng điểm chung của TV2...');
    if (typeof onOpenTranscript === 'function') {
      onOpenTranscript();
    } else {
      navigateTo('/transcript');
    }
  }, [onOpenTranscript, navigateTo, showToast]);

  // Mở kế hoạch học tập Study Planner
  const handleOpenPlanner = useCallback(() => {
    if (typeof onOpenPlanner === 'function') {
      onOpenPlanner();
    } else {
      navigateTo('/planner');
    }
  }, [onOpenPlanner, navigateTo]);

  // Tải bản Sơ yếu lý lịch sinh viên đã đăng nhập (.doc / HTML kèm hỗ trợ in PDF)
  const handleDownloadCurriculumVitae = useCallback(() => {
    if (!profileData) {
      showToast('Chưa có dữ liệu hồ sơ sinh viên để tải sơ yếu lý lịch.');
      return;
    }

    const studentName = fullNameInput || profileData.fullName || 'Sinh viên';
    const studentCode = profileData.studentCode || 'HaUI';
    const dob = dobInput || profileData.dob || '';
    const gender = genderInput || profileData.gender || 'Nam';
    const phone = phoneInput || profileData.phone || '';
    const schoolEmail = profileData.email || '';
    const personalEmail = personalEmailInput || profileData.personalEmail || '';
    const address = addressInput || profileData.address || 'Hà Nội';
    const institutionName = institutionInput || profileData.institutionName || 'Trường Đại học Công nghiệp Hà Nội (HaUI)';
    const faculty = facultyInput || profileData.faculty || 'Khoa Công nghệ Thông tin';
    const majorName = majorNameInput || profileData.majorName || 'Kỹ thuật Phần mềm';
    const cohort = cohortInput || profileData.cohort || 'K17 (2022 - 2026)';
    const advisorClass = advisorClassInput || profileData.advisorClass || '2022DHKTPM01';
    const spec = specialization || profileData.specialization || 'Kỹ nghệ phần mềm & Hệ thống thông tin';

    const today = new Date();
    const day = today.getDate();
    const month = today.getMonth() + 1;
    const year = today.getFullYear();
    const formattedDate = `Hà Nội, ngày ${day} tháng ${month} năm ${year}`;

    const htmlContent = `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <title>Sơ yếu lý lịch - ${studentName} - ${studentCode}</title>
  <style>
    @page { size: A4; margin: 20mm; }
    body {
      font-family: 'Times New Roman', Times, serif;
      font-size: 14pt;
      line-height: 1.5;
      color: #000;
      background: #fff;
      margin: 0;
      padding: 24px;
    }
    .header-table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
    .header-table td { vertical-align: top; text-align: center; }
    .title { text-align: center; margin: 20px 0 15px; text-transform: uppercase; font-size: 18pt; font-weight: bold; }
    .section-title { font-weight: bold; font-size: 14pt; margin-top: 18px; margin-bottom: 8px; text-transform: uppercase; border-bottom: 1px solid #333; padding-bottom: 3px; }
    .info-table { width: 100%; border-collapse: collapse; margin-bottom: 12px; }
    .info-table td { padding: 6px 4px; vertical-align: top; }
    .info-label { width: 28%; font-weight: 500; color: #222; }
    .info-value { font-weight: 600; color: #000; }
    .photo-box { width: 110px; height: 140px; border: 1px solid #333; display: flex; align-items: center; justify-content: center; font-size: 11pt; color: #666; text-align: center; }
    .signature-table { width: 100%; margin-top: 35px; border-collapse: collapse; }
    .signature-table td { text-align: center; vertical-align: top; width: 50%; }
    @media print {
      body { padding: 0; }
      .no-print { display: none !important; }
    }
  </style>
</head>
<body>
  <div class="no-print" style="background: #f0fdf4; border: 1px solid #bbf7d0; padding: 12px 16px; margin-bottom: 20px; border-radius: 8px; display: flex; justify-content: space-between; align-items: center; font-family: Arial, sans-serif; font-size: 13px;">
    <span>Đang xem bản in <strong>Sơ yếu lý lịch sinh viên</strong>. Bạn có thể in trực tiếp hoặc lưu dưới dạng PDF.</span>
    <button onclick="window.print()" style="padding: 6px 16px; background: #0a0a0a; color: #fff; border: none; border-radius: 6px; cursor: pointer; font-weight: 600;">In / Lưu thành PDF</button>
  </div>

  <table class="header-table">
    <tr>
      <td style="width: 45%;">
        <strong>BỘ CÔNG THƯƠNG</strong><br>
        <strong>TRƯỜNG ĐẠI HỌC CÔNG NGHIỆP HÀ NỘI</strong><br>
        <span style="font-size: 11pt;">Số: ${studentCode || 'HaUI'}/SYLL-HaUI</span>
      </td>
      <td style="width: 55%;">
        <strong>CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</strong><br>
        <strong>Độc lập - Tự do - Hạnh phúc</strong><br>
        <span style="letter-spacing: 2px;">---------------</span>
      </td>
    </tr>
  </table>

  <table style="width: 100%; margin-bottom: 10px;">
    <tr>
      <td style="width: 130px; vertical-align: top;">
        <div class="photo-box">
          Ảnh 3x4<br>(Đóng dấu giáp lai)
        </div>
      </td>
      <td style="vertical-align: middle; padding-left: 20px;">
        <div class="title" style="margin: 0; text-align: left;">SƠ YẾU LÝ LỊCH SINH VIÊN</div>
        <div style="font-style: italic; font-size: 12pt; margin-top: 5px;">Hệ đào tạo: Đại học chính quy</div>
        <div style="font-style: italic; font-size: 11pt; color: #444;">(Dữ liệu chính thức trích xuất từ hệ thống HaUI Advisor)</div>
      </td>
    </tr>
  </table>

  <div class="section-title">I. THÔNG TIN BẢN THÂN</div>
  <table class="info-table">
    <tr>
      <td class="info-label">1. Họ và tên khai sinh:</td>
      <td class="info-value" colspan="3">${studentName.toUpperCase()}</td>
    </tr>
    <tr>
      <td class="info-label">2. Mã sinh viên (MSSV):</td>
      <td class="info-value" style="width: 32%;">${studentCode}</td>
      <td class="info-label" style="width: 15%; text-align: right; padding-right: 10px;">3. Giới tính:</td>
      <td class="info-value">${gender}</td>
    </tr>
    <tr>
      <td class="info-label">4. Ngày, tháng, năm sinh:</td>
      <td class="info-value">${dob || ''}</td>
      <td class="info-label" style="text-align: right; padding-right: 10px;">5. Dân tộc:</td>
      <td class="info-value">Kinh</td>
    </tr>
    <tr>
      <td class="info-label">6. Số điện thoại liên hệ:</td>
      <td class="info-value">${phone || ''}</td>
      <td class="info-label" style="text-align: right; padding-right: 10px;">7. Tôn giáo:</td>
      <td class="info-value">Không</td>
    </tr>
    <tr>
      <td class="info-label">8. Email trường cấp:</td>
      <td class="info-value" colspan="3">${schoolEmail || ''}</td>
    </tr>
    <tr>
      <td class="info-label">9. Email cá nhân:</td>
      <td class="info-value" colspan="3">${personalEmail || ''}</td>
    </tr>
    <tr>
      <td class="info-label">10. Nơi ở hiện nay:</td>
      <td class="info-value" colspan="3">${address}</td>
    </tr>
  </table>

  <div class="section-title">II. THÔNG TIN QUÁ TRÌNH HỌC TẬP TẠI TRƯỜNG</div>
  <table class="info-table">
    <tr>
      <td class="info-label">1. Cơ sở đào tạo:</td>
      <td class="info-value" colspan="3">${institutionName}</td>
    </tr>
    <tr>
      <td class="info-label">2. Khoa / Viện quản lý:</td>
      <td class="info-value" colspan="3">${faculty}</td>
    </tr>
    <tr>
      <td class="info-label">3. Ngành đào tạo:</td>
      <td class="info-value">${majorName}</td>
      <td class="info-label" style="text-align: right; padding-right: 10px;">4. Khóa học:</td>
      <td class="info-value">${cohort}</td>
    </tr>
    <tr>
      <td class="info-label">5. Lớp sinh hoạt:</td>
      <td class="info-value">${advisorClass}</td>
      <td class="info-label" style="text-align: right; padding-right: 10px;">6. Niên khóa:</td>
      <td class="info-value">2022 - 2026</td>
    </tr>
    <tr>
      <td class="info-label">7. Chuyên ngành đào tạo:</td>
      <td class="info-value" colspan="3">${spec}</td>
    </tr>
    <tr>
      <td class="info-label">8. Tình trạng học vụ:</td>
      <td class="info-value" colspan="3">Đang theo học chính quy - Đã định danh chính thức trên HaUI Portal</td>
    </tr>
  </table>

  <div class="section-title">III. CAM ĐOAN CỦA SINH VIÊN</div>
  <p style="margin: 8px 0; text-align: justify; text-indent: 25px;">
    Tôi xin cam đoan những lời khai trong bản sơ yếu lý lịch này là hoàn toàn đúng sự thật. Nếu có điều gì sai sót, tôi xin hoàn toàn chịu trách nhiệm trước Nhà trường và pháp luật hiện hành.
  </p>

  <table class="signature-table">
    <tr>
      <td>
        <strong>XÁC NHẬN CỦA KHOA / GIÁO VỤ</strong><br>
        <span style="font-style: italic; font-size: 11pt;">(Ký, ghi rõ họ tên và đóng dấu)</span>
        <div style="height: 90px;"></div>
      </td>
      <td>
        <span style="font-style: italic;">${formattedDate}</span><br>
        <strong>NGƯỜI KHAI KÝ TÊN</strong><br>
        <span style="font-style: italic; font-size: 11pt;">(Ký và ghi rõ họ tên)</span>
        <div style="height: 70px;"></div>
        <strong>${studentName}</strong>
      </td>
    </tr>
  </table>
</body>
</html>`;

    // 1. Tải trực tiếp file sơ yếu lý lịch (.doc) về máy với UTF-8 BOM
    if (typeof document !== 'undefined') {
      const blob = new Blob(['\ufeff' + htmlContent], { type: 'application/msword;charset=utf-8' });
      const fileName = `so_yeu_ly_lich_${studentCode}.doc`;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      // 2. Mở cửa sổ in ấn cho phép lưu trực tiếp thành PDF nếu trình duyệt hỗ trợ
      try {
        const printWindow = window.open('', '_blank');
        if (printWindow) {
          printWindow.document.write(htmlContent);
          printWindow.document.close();
          printWindow.focus();
          setTimeout(() => {
            try { printWindow.print(); } catch (_) {}
          }, 350);
        }
      } catch (_) {}

      showToast(`Đã tải xuống sơ yếu lý lịch sinh viên (${fileName})!`);
    }
  }, [
    profileData,
    fullNameInput,
    dobInput,
    genderInput,
    phoneInput,
    personalEmailInput,
    addressInput,
    institutionInput,
    facultyInput,
    majorNameInput,
    cohortInput,
    advisorClassInput,
    specialization,
    showToast
  ]);

  // Cập nhật form state khi profileData thay đổi — chỉ điền thông tin có thật, còn lại để trống
  useEffect(() => {
    if (profileData) {
      setFullNameInput(profileData.fullName || '');
      setAdvisorClassInput(profileData.advisorClass || '');
      setInstitutionInput(profileData.institutionName || '');
      setFacultyInput(profileData.faculty || '');
      setMajorNameInput(profileData.majorName || '');
      setCohortInput(profileData.cohort || '');
      setPersonalEmailInput(profileData.personalEmail || '');
      setPhoneInput(profileData.phone || '');
      setAddressInput(profileData.address || '');
      setGenderInput(profileData.gender || '');
      setDobInput(profileData.dob || '');
      setSpecialization(profileData.specialization || '');
    } else {
      setFullNameInput('');
      setAdvisorClassInput('');
      setInstitutionInput('');
      setFacultyInput('');
      setMajorNameInput('');
      setCohortInput('');
      setPersonalEmailInput('');
      setPhoneInput('');
      setAddressInput('');
      setGenderInput('');
      setDobInput('');
      setSpecialization('');
    }
  }, [profileData]);

  // Tải dữ liệu hồ sơ sinh viên
  const handleFetchProfile = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      let academicStatus = null;
      if (api && api.academic && typeof api.academic.getStatus === 'function') {
        academicStatus = await api.academic.getStatus();
      }

      const sessionStudent = api?.getConfig?.()?.sessionStudent || null;
      const studentId = sessionStudent?.studentId || academicStatus?.studentId || '';
      const hasEnteredProfileDetails = sessionStudent?.profileDetailsEnteredFor === studentId;
      const hasProgramData = sessionStudent?.id !== 'empty' || sessionStudent?.hasTranscript === true || hasEnteredProfileDetails;
      const hasProgramCredits = sessionStudent?.id !== 'empty' || sessionStudent?.hasTranscript === true;

      // Nếu có dữ liệu từ backend hoặc session
      if (academicStatus || sessionStudent) {
        const cpaVal = (academicStatus?.cpa !== null && academicStatus?.cpa !== undefined)
          ? Number(academicStatus.cpa)
          : ((sessionStudent?.cpa !== null && sessionStudent?.cpa !== undefined) ? Number(sessionStudent.cpa) : 0);

        // GPA kỳ gần nhất đồng bộ với Tổng quan: nếu không có điểm kỳ thì lấy từ semesterTrend hoặc theo CPA, tuyệt đối không để null
        let gpaVal = 0;
        if (academicStatus?.gpa !== null && academicStatus?.gpa !== undefined) {
          gpaVal = Number(academicStatus.gpa);
        } else if (Array.isArray(academicStatus?.semesterTrend) && academicStatus.semesterTrend.length > 0) {
          const lastSem = academicStatus.semesterTrend[academicStatus.semesterTrend.length - 1];
          if (lastSem?.semesterGpa !== null && lastSem?.semesterGpa !== undefined) {
            gpaVal = Number(lastSem.semesterGpa);
          } else {
            gpaVal = cpaVal;
          }
        } else if (sessionStudent?.gpa !== null && sessionStudent?.gpa !== undefined) {
          gpaVal = Number(sessionStudent.gpa);
        } else if (cpaVal > 0) {
          gpaVal = cpaVal;
        }

        const creditsVal = (academicStatus?.accumulatedCredits !== null && academicStatus?.accumulatedCredits !== undefined)
          ? Number(academicStatus.accumulatedCredits)
          : ((sessionStudent?.accumulatedCredits !== null && sessionStudent?.accumulatedCredits !== undefined) ? Number(sessionStudent.accumulatedCredits) : 0);

        setProfileData({
          id: sessionStudent?.id || '',
          studentId,
          fullName: sessionStudent?.fullName || academicStatus?.fullName || '',
          studentCode: sessionStudent?.studentCode || sessionStudent?.studentId || academicStatus?.studentId || '',
          majorName: hasProgramData ? (sessionStudent?.majorName || '') : '',
          majorCode: sessionStudent?.majorCode || '',
          cohort: hasProgramData ? cohortLabel(sessionStudent?.cohort) : '',
          faculty: hasProgramData ? (sessionStudent?.faculty || '') : '',
          advisorClass: hasProgramData ? (sessionStudent?.advisorClass || sessionStudent?.className || '') : '',
          institutionName: hasEnteredProfileDetails
            ? (sessionStudent?.institutionName || '')
            : (hasProgramData ? 'Đại học Công nghiệp Hà Nội' : ''),
          hasProgramData,
          hasProgramCredits,
          email: sessionStudent?.email || '',
          cpa: cpaVal,
          gpa: gpaVal,
          accumulatedCredits: creditsVal,
          totalCreditsRequired: academicStatus?.totalCreditsRequired || sessionStudent?.totalCreditsRequired || 135,
          riskLevel: academicStatus?.riskLevel || 'NORMAL',
          warningMessages: academicStatus?.warnings || sessionStudent?.warnings || [],
          dob: sessionStudent?.dob || '',
          gender: sessionStudent?.gender || '',
          personalEmail: sessionStudent?.personalEmail || (isLiveProfile(api) ? sessionStudent?.email || '' : ''),
          phone: sessionStudent?.phone || '',
          address: sessionStudent?.address || '',
          specialization: sessionStudent?.specialization || ''
        });
      } else {
        setProfileData(null);
      }
    } catch (err) {
      setError({
        code: err?.code || 'PROFILE_FETCH_FAILED',
        message: err?.message || 'Không thể tải thông tin hồ sơ sinh viên.',
        details: ['Kiểm tra kết nối tới Backend Spring Boot hoặc mock mode.']
      });
    } finally {
      setLoading(false);
    }
  }, [api]);

  useEffect(() => {
    if (initialProfileData === undefined) {
      handleFetchProfile();
    }

    const handleTranscriptUpdated = () => {
      handleFetchProfile();
    };

    if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
      window.addEventListener('haui:academic:transcript-updated', handleTranscriptUpdated);
      return () => window.removeEventListener('haui:academic:transcript-updated', handleTranscriptUpdated);
    }
  }, [handleFetchProfile, initialProfileData]);

  // Nạp hồ sơ mẫu K16
  const handleLoadSampleProfile = useCallback(() => {
    setProfileData({ ...SAMPLE_K16_PROFILE });
    setError(null);
    showToast('Đã nạp dữ liệu hồ sơ mẫu sinh viên K16.');
  }, [showToast]);

  // Chuyển sang trạng thái Chưa có hồ sơ (Empty State) để kiểm thử
  const handleSetEmptyProfile = useCallback(() => {
    setProfileData(null);
    setError(null);
    showToast('Đang ở trạng thái: Chưa có hồ sơ sinh viên (Chưa nạp bảng điểm).');
  }, [showToast]);

  // Lưu tùy chọn mục tiêu cá nhân & hồ sơ
  const handleSavePreferences = useCallback(async () => {
    // Backend thật: họ tên, email, lớp, khóa lưu qua PUT /students/me; các trường khác backend chưa có nên chỉ giữ trong phiên
    let savedProfile = null;
    if (isLiveProfile(api)) {
      const sessionStudent = api.getConfig?.()?.sessionStudent || {};
      try {
        savedProfile = await api.academic.updateProfile(
          buildProfileUpdate({
            fullName: fullNameInput,
            email: personalEmailInput,
            className: advisorClassInput,
            cohort: cohortInput,
            dataRevision: sessionStudent.dataRevision
          })
        );
      } catch (err) {
        // Hồ sơ đã đổi ở nơi khác (409): nạp lại revision mới để lần lưu sau không bị từ chối tiếp
        if (err?.status === 409) {
          api.academic.getProfile?.()
            .then((profile) => api.setSessionStudent({ ...sessionStudent, ...profile }, { replace: true }))
            .catch(() => {});
        }
        showToast(err?.message || 'Không lưu được hồ sơ. Vui lòng thử lại.');
        return;
      }
    }

    const updated = {
      ...(profileData || {}),
      fullName: fullNameInput,
      gender: genderInput,
      dob: dobInput,
      personalEmail: personalEmailInput,
      phone: phoneInput,
      address: addressInput,
      advisorClass: advisorClassInput,
      institutionName: institutionInput,
      faculty: facultyInput,
      majorName: majorNameInput,
      cohort: cohortInput,
      targetCpa,
      graduationPace,
      specialization
    };

    if (savedProfile) {
      updated.fullName = savedProfile.fullName || '';
      updated.email = savedProfile.email || '';
      updated.personalEmail = savedProfile.email || '';
      updated.advisorClass = savedProfile.className || '';
      updated.cohort = cohortLabel(savedProfile.cohort);
    }

    setProfileData(updated);

    if (savedProfile) {
      api.setSessionStudent(
        {
          ...api.getConfig?.()?.sessionStudent,
          ...savedProfile,
          dob: dobInput,
          gender: genderInput,
          phone: phoneInput,
          address: addressInput,
          specialization
        },
        { replace: true }
      );
    } else if (api && typeof api.setSessionStudent === 'function') {
      api.setSessionStudent({
        id: api.getConfig?.()?.sessionStudent?.id,
        studentId: profileData?.studentId,
        fullName: fullNameInput,
        advisorClass: advisorClassInput,
        institutionName: institutionInput,
        faculty: facultyInput,
        majorName: majorNameInput,
        cohort: cohortInput,
        profileDetailsEnteredFor: profileData?.studentId
      });
    }

    if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
      try {
        window.dispatchEvent(
          new CustomEvent('haui:student:profile-updated', {
            detail: updated
          })
        );
      } catch {
        // Ignored
      }
    }

    showToast(
      savedProfile
        ? 'Đã lưu họ tên, email, lớp và khóa lên hệ thống. Các thông tin khác chỉ được giữ trong phiên đăng nhập này.'
        : `Đã lưu thành công thông tin hồ sơ và mục tiêu học tập!`
    );
  }, [profileData, fullNameInput, genderInput, dobInput, personalEmailInput, phoneInput, addressInput, advisorClassInput, institutionInput, facultyInput, majorNameInput, cohortInput, targetCpa, graduationPace, specialization, api, showToast]);

  // Hủy thay đổi form
  const handleCancelChanges = useCallback(() => {
    if (profileData) {
      setFullNameInput(profileData.fullName || '');
      setAdvisorClassInput(profileData.advisorClass || '');
      setInstitutionInput(profileData.institutionName || '');
      setFacultyInput(profileData.faculty || '');
      setMajorNameInput(profileData.majorName || '');
      setCohortInput(profileData.cohort || '');
      setPersonalEmailInput(profileData.personalEmail || '');
      setPhoneInput(profileData.phone || '');
      setAddressInput(profileData.address || '');
      setGenderInput(profileData.gender || '');
      setDobInput(profileData.dob || '');
    }
    showToast('Đã hoàn tác các thay đổi chưa lưu.');
  }, [profileData, showToast]);

  // Trích xuất chữ cái đại diện Avatar (ví dụ: Nguyễn Văn An -> NA)
  const getAvatarInitials = (name) => {
    if (!name) return 'SV';
    const parts = name.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  // Header trang chuẩn theo prototype student_profile/code.html
  const headerSection = React.createElement(
    'div',
    {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: '6px'
      }
    },
    // Breadcrumb
    React.createElement(
      'nav',
      {
        className: 'haui-breadcrumb',
        'aria-label': 'Đường dẫn trang'
      },
      React.createElement(
        'button',
        {
          type: 'button',
          className: 'haui-breadcrumb__home',
          onClick: () => onNavigate?.('/')
        },
        React.createElement(SvgIcon, { name: 'home', className: 'haui-breadcrumb__icon' }),
        'Trang chủ'
      ),
      React.createElement('span', { className: 'haui-breadcrumb__separator', 'aria-hidden': 'true' }, '/'),
      React.createElement('span', { className: 'haui-breadcrumb__current', 'aria-current': 'page' }, 'Hồ sơ sinh viên')
    ),
    // Title bar
    React.createElement(
      'div',
      {
        style: {
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          flexWrap: 'wrap',
          gap: '16px'
        }
      },
      React.createElement(
        'div',
        { style: { maxWidth: '780px' } },
        React.createElement(
          'div',
          { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' } },
          React.createElement(
            'h1',
            {
              style: {
                fontSize: '30px',
                fontWeight: 600,
                letterSpacing: '-0.02em',
                color: 'var(--color-ink, #0a0a0a)',
                margin: 0
              }
            },
            'Hồ sơ sinh viên'
          )
        )
      )
    )
  );

  const toastBar = toastMessage
    ? React.createElement(
        'div',
        {
          style: {
            padding: '10px 16px',
            marginBottom: '16px',
            borderRadius: '9999px',
            background: '#0a0a0a',
            color: '#ffffff',
            fontSize: '13px',
            fontWeight: 500,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            boxShadow: '0 4px 12px rgba(0,0,0,0.12)'
          }
        },
        React.createElement(
          'span',
          { style: { display: 'flex', alignItems: 'center', gap: '8px' } },
          React.createElement(SvgIcon, { name: 'task_alt', size: 18 }),
          toastMessage
        ),
        React.createElement(
          'button',
          {
            type: 'button',
            onClick: () => setToastMessage(''),
            style: { background: 'none', border: 'none', color: '#fff', cursor: 'pointer', fontSize: '16px' }
          },
          '×'
        )
      )
    : null;

  if (loading) {
    return React.createElement(
      'div',
      { className: 'haui-page-container' },
      headerSection,
      Loading
        ? React.createElement(Loading, { variant: 'spinner', size: 'lg', label: 'Đang tải thông tin hồ sơ sinh viên...' })
        : React.createElement('div', null, 'Đang tải...')
    );
  }

  if (error) {
    return React.createElement(
      'div',
      { className: 'haui-page-container' },
      headerSection,
      ErrorBox
        ? React.createElement(ErrorBox, {
            title: 'Lỗi tải hồ sơ sinh viên',
            error,
            message: error?.message,
            onRetry: handleFetchProfile
          })
        : React.createElement('div', { style: { color: 'red' } }, error?.message)
    );
  }

  // TRẠNG THÁI CHƯA CÓ HỒ SƠ (EMPTY STATE)
  if (!profileData) {
    return React.createElement(
      'div',
      { className: 'haui-page-container haui-profile-empty' },
      headerSection,
      toastBar,
      EmptyState
        ? React.createElement(EmptyState, {
            title: 'Chưa có thông tin hồ sơ sinh viên',
            description:
              'Hệ thống chưa tìm thấy dữ liệu học tập cá nhân của bạn. Để bắt đầu tư vấn lộ trình học tập, phân tích What-if và kiểm toán tốt nghiệp, vui lòng nạp bảng điểm từ sv.haui.edu.vn tại luồng Nhập bảng điểm của hệ thống.',
            actionLabel: 'Nhập bảng điểm ngay',
            onAction: handleOpenTranscript
          })
        : React.createElement(
            'div',
            {
              style: {
                padding: '40px',
                textAlign: 'center',
                background: '#ffffff',
                borderRadius: '24px',
                border: '1px solid var(--color-hairline, #e5e5e5)',
                boxShadow: '0 1px 8px rgba(0,0,0,0.04)'
              }
            },
            React.createElement('h3', { style: { color: '#0f172a' } }, 'Chưa có thông tin hồ sơ sinh viên'),
            React.createElement(
              'p',
              { style: { color: '#64748b', maxWidth: '500px', margin: '8px auto' } },
              'Vui lòng nhập bảng điểm hoặc nạp hồ sơ mẫu để bắt đầu.'
            )
          ),
      // Bổ sung nút hành động phụ cho Empty State
      React.createElement(
        'div',
        {
          style: {
            display: 'flex',
            justifyContent: 'center',
            gap: '12px',
            marginTop: '20px'
          }
        },
        Button
          ? React.createElement(
              Button,
              { variant: 'secondary', size: 'md', onClick: handleLoadSampleProfile },
              'Tải hồ sơ mẫu K16 (Khám phá)'
            )
          : React.createElement(
              'button',
              { type: 'button', onClick: handleLoadSampleProfile },
              'Tải hồ sơ mẫu K16'
            ),
        Button
          ? React.createElement(
              Button,
              { variant: 'ghost', size: 'md', onClick: handleFetchProfile },
              'Tải lại'
            )
          : null
      )
    );
  }

  // TRẠNG THÁI ĐÃ CÓ HỒ SƠ — KHUNG LƯỚI 2 CỘT CHUẨN PROTOTYPE (4 COLS / 8 COLS)
  return React.createElement(
    'div',
    { className: 'haui-page-container haui-profile-page' },
    headerSection,
    toastBar,

    // Main Content Layout (12 cols grid: 4 cols Left / 8 cols Right)
    React.createElement(
      'div',
      {
        style: {
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '24px',
          alignItems: 'start'
        }
      },
      // ========================================================
      // CỘT TRÁI (LEFT COLUMN): SUMMARY CARD & ACADEMIC ADVISOR
      // ========================================================
      React.createElement(
        'aside',
        { style: { display: 'flex', flexDirection: 'column', gap: '20px' } },

        // 1. Profile Summary Card
        React.createElement(
          'div',
          {
            style: {
              backgroundColor: 'var(--color-paper, #ffffff)',
              border: '1px solid var(--color-hairline, #e5e5e5)',
              borderRadius: 'var(--heroui-radius-xl, 24px)',
              padding: '24px',
              boxShadow: 'var(--heroui-shadow-sm, 0 1px 8px rgba(0, 0, 0, 0.04))',
              display: 'flex',
              flexDirection: 'column',
              gap: '20px'
            }
          },
          // Profile Identity Header
          React.createElement(
            'div',
            { style: { display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' } },
            React.createElement(
              'div',
              { style: { position: 'relative', marginBottom: '16px' } },
              React.createElement(
                'div',
                {
                  style: {
                    width: '96px',
                    height: '96px',
                    borderRadius: '9999px',
                    backgroundColor: '#0a0a0a',
                    color: '#ffffff',
                    fontSize: '28px',
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    letterSpacing: '-0.02em',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.12)'
                  }
                },
                getAvatarInitials(profileData.fullName)
              ),
              React.createElement(
                'button',
                {
                  type: 'button',
                  title: 'Thay đổi ảnh đại diện',
                  onClick: () => showToast('Tính năng đổi avatar đang được phát triển.'),
                  style: {
                    position: 'absolute',
                    bottom: 0,
                    right: 0,
                    width: '32px',
                    height: '32px',
                    borderRadius: '9999px',
                    backgroundColor: 'var(--color-paper, #ffffff)',
                    border: '1px solid var(--color-hairline, #e5e5e5)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--color-ink, #0a0a0a)',
                    cursor: 'pointer',
                    boxShadow: '0 1px 4px rgba(0, 0, 0, 0.08)'
                  }
                },
                React.createElement(SvgIcon, { name: 'photo_camera', size: 16 })
              )
            ),
            React.createElement(
              'h2',
              { style: { fontSize: '18px', fontWeight: 600, color: 'var(--color-ink, #0a0a0a)', margin: 0 } },
              profileData.fullName
            ),
            React.createElement(
              'p',
              { style: { fontSize: '14px', color: 'var(--color-mid-gray, #737373)', margin: '4px 0 0' } },
              profileData.studentCode
            ),
            profileData.advisorClass ? React.createElement(
              'div',
              {
                style: {
                  marginTop: '10px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '4px 12px',
                  borderRadius: '9999px',
                  backgroundColor: 'var(--color-canvas, #f5f5f5)',
                  fontSize: '12px',
                  fontWeight: 500,
                  color: 'var(--color-ink, #0a0a0a)',
                  border: '1px solid var(--color-hairline, #e5e5e5)'
                }
              },
              React.createElement(SvgIcon, { name: 'school', size: 14 }),
              profileData.advisorClass
            ) : null
          ),

          // Divider
          React.createElement('div', { style: { height: '1px', backgroundColor: 'var(--color-hairline, #e5e5e5)', width: '100%' } }),

          // Profile completion progress bar
          React.createElement(
            'div',
            { style: { display: 'flex', flexDirection: 'column', gap: '8px' } },
            React.createElement(
              'div',
              { style: { display: 'flex', justifyContent: 'space-between', fontSize: '12px' } },
              React.createElement('span', { style: { color: 'var(--color-mid-gray, #737373)', fontWeight: 500 } }, 'Tiến độ hoàn thành hồ sơ'),
              React.createElement('span', { style: { color: 'var(--color-ink, #0a0a0a)', fontWeight: 600 } }, `${filledProfileFieldCount}/${totalProfileFieldCount} (${profileCompletion}%)`)
            ),
            React.createElement(
              'div',
              {
                style: {
                  width: '100%',
                  backgroundColor: 'var(--color-canvas, #f5f5f5)',
                  borderRadius: '9999px',
                  height: '6px',
                  overflow: 'hidden'
                }
              },
              React.createElement('div', {
                style: {
                  backgroundColor: '#0a0a0a',
                  height: '100%',
                  borderRadius: '9999px',
                  width: `${profileCompletion}%`,
                  transition: 'width 0.5s ease'
                }
              })
            ),
            profileCompletion !== 100
              ? React.createElement(
                  'p',
                  { style: { fontSize: '12px', color: 'var(--color-mid-gray, #737373)', margin: '4px 0 0', lineHeight: 1.4 } },
                  `Còn thiếu ${totalProfileFieldCount - filledProfileFieldCount} thông tin trong hồ sơ. Bổ sung đầy đủ để hoàn thiện.`
                )
              : null
          ),

          // Divider
          React.createElement('div', { style: { height: '1px', backgroundColor: 'var(--color-hairline, #e5e5e5)', width: '100%' } }),

          // Compact Bio Metadata
          React.createElement(
            'div',
            { style: { display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '14px' } },
            // Item 1: Khoa / Viện
            React.createElement(
              'div',
              { style: { display: 'flex', alignItems: 'center', gap: '10px' } },
              React.createElement(
                'div',
                {
                  style: {
                    width: '32px',
                    height: '32px',
                    borderRadius: '9999px',
                    backgroundColor: 'var(--color-canvas, #f5f5f5)',
                    border: '1px solid var(--color-hairline, #e5e5e5)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    color: 'var(--color-mid-gray, #737373)'
                  }
                },
                React.createElement(SvgIcon, { name: 'domain', size: 18 })
              ),
              React.createElement(
                'div',
                { style: { display: 'flex', flexDirection: 'column', minWidth: 0 } },
                React.createElement('span', { style: { fontSize: '11px', color: 'var(--color-mid-gray, #737373)' } }, 'Khoa / Viện'),
                React.createElement('span', { style: { color: 'var(--color-ink, #0a0a0a)', fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }, profileData.faculty || '')
              )
            ),
            // Item 2: Email trường
            React.createElement(
              'div',
              { style: { display: 'flex', alignItems: 'center', gap: '10px' } },
              React.createElement(
                'div',
                {
                  style: {
                    width: '32px',
                    height: '32px',
                    borderRadius: '9999px',
                    backgroundColor: 'var(--color-canvas, #f5f5f5)',
                    border: '1px solid var(--color-hairline, #e5e5e5)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    color: 'var(--color-mid-gray, #737373)'
                  }
                },
                React.createElement(SvgIcon, { name: 'mail', size: 18 })
              ),
              React.createElement(
                'div',
                { style: { display: 'flex', flexDirection: 'column', minWidth: 0 } },
                React.createElement('span', { style: { fontSize: '11px', color: 'var(--color-mid-gray, #737373)' } }, 'Email trường'),
                React.createElement('span', { style: { color: 'var(--color-ink, #0a0a0a)', fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }, profileData.email || '')
              )
            ),
            // Item 3: Trạng thái định danh
            React.createElement(
              'div',
              { style: { display: 'flex', alignItems: 'center', gap: '10px' } },
              React.createElement(
                'div',
                {
                  style: {
                    width: '32px',
                    height: '32px',
                    borderRadius: '9999px',
                    backgroundColor: 'var(--color-canvas, #f5f5f5)',
                    border: '1px solid var(--color-hairline, #e5e5e5)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    color: 'var(--color-mid-gray, #737373)'
                  }
                },
                React.createElement(SvgIcon, { name: 'verified_user', size: 18 })
              ),
              React.createElement(
                'div',
                { style: { display: 'flex', flexDirection: 'column', minWidth: 0 } },
                React.createElement('span', { style: { fontSize: '11px', color: 'var(--color-mid-gray, #737373)' } }, 'Trạng thái định danh'),
                React.createElement('span', { style: { color: 'var(--color-ink, #0a0a0a)', fontWeight: 500 } }, 'Đã đồng bộ HaUI Portal')
              )
            )
          ),

          // Action button
          React.createElement(
            'button',
            {
              type: 'button',
              onClick: handleDownloadCurriculumVitae,
              title: 'Tải xuống sơ yếu lý lịch sinh viên (.doc / in PDF)',
              style: {
                width: '100%',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                padding: '10px 16px',
                borderRadius: '9999px',
                backgroundColor: 'var(--color-canvas, #f5f5f5)',
                border: '1px solid var(--color-hairline, #e5e5e5)',
                color: 'var(--color-ink, #0a0a0a)',
                fontSize: '13px',
                fontWeight: 500,
                cursor: 'pointer',
                transition: 'background-color 0.15s ease'
              }
            },
            React.createElement(SvgIcon, { name: 'file_download', size: 16 }),
            'Tải bản sơ yếu lý lịch'
          )
        )
      ),

      // ========================================================
      // CỘT PHẢI (RIGHT COLUMN): FORMS CHỈNH SỬA & TÙY CHỌN MỤC TIÊU
      // ========================================================
      React.createElement(
        'main',
        { style: { display: 'flex', flexDirection: 'column', gap: '24px' } },

        // ----------------------------------------------------
        // SECTION 1: THÔNG TIN CÁ NHÂN & LIÊN HỆ (NHÓM 01)
        // ----------------------------------------------------
        React.createElement(
          'div',
          {
            style: {
              backgroundColor: 'var(--color-paper, #ffffff)',
              border: '1px solid var(--color-hairline, #e5e5e5)',
              borderRadius: 'var(--heroui-radius-xl, 24px)',
              padding: '24px',
              boxShadow: 'var(--heroui-shadow-sm, 0 1px 8px rgba(0, 0, 0, 0.04))',
              display: 'flex',
              flexDirection: 'column',
              gap: '20px'
            }
          },
          // Section Header
          React.createElement(
            'div',
            {
              style: {
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingBottom: '16px',
                borderBottom: '1px solid var(--color-hairline, #e5e5e5)'
              }
            },
            React.createElement(
              'div',
              { style: { display: 'flex', alignItems: 'center', gap: '10px' } },
              React.createElement(SvgIcon, { name: 'id_card', size: 22, style: { color: 'var(--color-ink, #0a0a0a)' } }),
              React.createElement(
                'div',
                null,
                React.createElement('h3', { style: { margin: 0, fontSize: '18px', fontWeight: 600, color: 'var(--color-ink, #0a0a0a)' } }, 'Thông tin cá nhân & Liên hệ'),
                React.createElement('span', { style: { fontSize: '12px', color: 'var(--color-mid-gray, #737373)' } }, 'Thông tin phục vụ liên lạc trực tiếp và lưu trữ học bạ')
              )
            ),
            React.createElement(
              'span',
              {
                style: {
                  padding: '2px 10px',
                  borderRadius: '9999px',
                  fontSize: '11px',
                  backgroundColor: 'var(--color-canvas, #f5f5f5)',
                  color: 'var(--color-mid-gray, #737373)',
                  border: '1px solid var(--color-hairline, #e5e5e5)',
                  fontWeight: 500
                }
              },
              'Nhóm 01'
            )
          ),

          // Fields Grid
          React.createElement(
            'div',
            { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' } },

            // Field: Mã sinh viên (Readonly)
            React.createElement(
              'div',
              { style: { display: 'flex', flexDirection: 'column', gap: '6px' } },
              React.createElement(
                'div',
                { style: { display: 'flex', justifyContent: 'space-between', fontSize: '13px' } },
                React.createElement('label', { style: { fontWeight: 500, color: 'var(--color-ink, #0a0a0a)' } }, 'Mã sinh viên'),
                React.createElement('span', { style: { color: 'var(--color-mid-gray, #737373)', fontSize: '11px' } }, 'Cố định')
              ),
              React.createElement(
                'div',
                { style: { position: 'relative' } },
                React.createElement('input', {
                  readOnly: true,
                  value: profileData.studentCode,
                  style: {
                    width: '100%',
                    padding: '8px 16px',
                    borderRadius: '9999px',
                    backgroundColor: 'var(--color-canvas, #f5f5f5)',
                    border: '1px solid var(--color-hairline, #e5e5e5)',
                    color: 'var(--color-mid-gray, #737373)',
                    cursor: 'not-allowed',
                    boxSizing: 'border-box'
                  }
                }),
                React.createElement(SvgIcon, { name: 'lock', size: 18, style: { position: 'absolute', right: '12px', top: '9px', color: 'var(--color-mid-gray, #737373)' } })
              ),
              React.createElement('span', { style: { fontSize: '11px', color: 'var(--color-mid-gray, #737373)' } }, 'Được cấp cố định bởi Phòng Đào tạo HaUI')
            ),

            // Field: Họ và tên
            React.createElement(
              'div',
              { style: { display: 'flex', flexDirection: 'column', gap: '6px' } },
              React.createElement('label', { style: { fontSize: '13px', fontWeight: 500, color: 'var(--color-ink, #0a0a0a)' } }, 'Họ và tên'),
              React.createElement('input', {
                type: 'text',
                value: fullNameInput,
                onChange: (e) => setFullNameInput(e.target.value),
                style: {
                  width: '100%',
                  padding: '8px 16px',
                  borderRadius: '9999px',
                  backgroundColor: 'var(--color-canvas, #f5f5f5)',
                  border: '1px solid var(--color-hairline, #e5e5e5)',
                  color: 'var(--color-ink, #0a0a0a)',
                  boxSizing: 'border-box'
                }
              }),
              React.createElement('span', { style: { fontSize: '11px', color: 'var(--color-mid-gray, #737373)' } }, 'Khớp chính xác với thẻ CCCD gắn chip')
            ),

            // Field: Ngày sinh (HeroUI v3 Custom DatePicker)
            React.createElement(
              'div',
              { style: { display: 'flex', flexDirection: 'column', gap: '6px' } },
              React.createElement('label', { style: { fontSize: '13px', fontWeight: 500, color: 'var(--color-ink, #0a0a0a)' } }, 'Ngày sinh'),
              React.createElement(DatePicker, {
                value: dobInput,
                placeholder: 'Chọn ngày sinh (Ngày/Tháng/Năm)',
                onChange: (e) => setDobInput(e.target.value)
              }),
              React.createElement('span', { style: { fontSize: '11px', color: 'var(--color-mid-gray, #737373)' } }, 'Định dạng Ngày/Tháng/Năm')
            ),

            // Field: Giới tính
            React.createElement(
              'div',
              { style: { display: 'flex', flexDirection: 'column', gap: '6px' } },
              React.createElement('label', { style: { fontSize: '13px', fontWeight: 500, color: 'var(--color-ink, #0a0a0a)' } }, 'Giới tính'),
              React.createElement(
                'div',
                { style: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' } },
                ['Nam', 'Nữ', 'Khác'].map((g) =>
                  React.createElement(
                    'button',
                    {
                      key: g,
                      type: 'button',
                      onClick: () => setGenderInput(g),
                      style: {
                        padding: '8px',
                        borderRadius: '9999px',
                        border: '1px solid var(--color-hairline, #e5e5e5)',
                        backgroundColor: genderInput === g ? '#0a0a0a' : 'var(--color-canvas, #f5f5f5)',
                        color: genderInput === g ? '#ffffff' : 'var(--color-ink, #0a0a0a)',
                        fontSize: '13px',
                        fontWeight: 500,
                        cursor: 'pointer'
                      }
                    },
                    g
                  )
                )
              ),
              React.createElement('span', { style: { fontSize: '11px', color: 'var(--color-mid-gray, #737373)' } }, 'Thông tin hồ sơ bảo hiểm y tế')
            ),

            // Field: Email trường cấp (Readonly)
            React.createElement(
              'div',
              { style: { display: 'flex', flexDirection: 'column', gap: '6px' } },
              React.createElement(
                'div',
                { style: { display: 'flex', justifyContent: 'space-between', fontSize: '13px' } },
                React.createElement('label', { style: { fontWeight: 500, color: 'var(--color-ink, #0a0a0a)' } }, 'Email trường cấp'),
                React.createElement('span', { style: { color: 'var(--color-mid-gray, #737373)', fontSize: '11px' } }, 'Office 365')
              ),
              React.createElement(
                'div',
                { style: { position: 'relative' } },
                React.createElement('input', {
                  readOnly: true,
                  value: profileData.email || '',
                  style: {
                    width: '100%',
                    padding: '8px 16px',
                    borderRadius: '9999px',
                    backgroundColor: 'var(--color-canvas, #f5f5f5)',
                    border: '1px solid var(--color-hairline, #e5e5e5)',
                    color: 'var(--color-mid-gray, #737373)',
                    cursor: 'not-allowed',
                    boxSizing: 'border-box'
                  }
                }),
                React.createElement(SvgIcon, { name: 'lock', size: 18, style: { position: 'absolute', right: '12px', top: '9px', color: 'var(--color-mid-gray, #737373)' } })
              ),
              React.createElement('span', { style: { fontSize: '11px', color: 'var(--color-mid-gray, #737373)' } }, 'Dùng để nhận thông báo đào tạo và xác thực')
            ),

            // Field: Email cá nhân
            React.createElement(
              'div',
              { style: { display: 'flex', flexDirection: 'column', gap: '6px' } },
              React.createElement('label', { style: { fontSize: '13px', fontWeight: 500, color: 'var(--color-ink, #0a0a0a)' } }, 'Email cá nhân'),
              React.createElement('input', {
                type: 'email',
                value: personalEmailInput,
                onChange: (e) => setPersonalEmailInput(e.target.value),
                style: {
                  width: '100%',
                  padding: '8px 16px',
                  borderRadius: '9999px',
                  backgroundColor: 'var(--color-canvas, #f5f5f5)',
                  border: '1px solid var(--color-hairline, #e5e5e5)',
                  color: 'var(--color-ink, #0a0a0a)',
                  boxSizing: 'border-box'
                }
              }),
              React.createElement('span', { style: { fontSize: '11px', color: 'var(--color-mid-gray, #737373)' } }, 'Nhận thông báo khẩn cấp và kết nối tuyển dụng')
            ),

            // Field: Số điện thoại
            React.createElement(
              'div',
              { style: { display: 'flex', flexDirection: 'column', gap: '6px' } },
              React.createElement('label', { style: { fontSize: '13px', fontWeight: 500, color: 'var(--color-ink, #0a0a0a)' } }, 'Số điện thoại'),
              React.createElement('input', {
                type: 'tel',
                value: phoneInput,
                onChange: (e) => setPhoneInput(e.target.value),
                style: {
                  width: '100%',
                  padding: '8px 16px',
                  borderRadius: '9999px',
                  backgroundColor: 'var(--color-canvas, #f5f5f5)',
                  border: '1px solid var(--color-hairline, #e5e5e5)',
                  color: 'var(--color-ink, #0a0a0a)',
                  boxSizing: 'border-box'
                }
              }),
              React.createElement('span', { style: { fontSize: '11px', color: 'var(--color-mid-gray, #737373)' } }, 'Số di động đăng ký nhận mã OTP')
            ),

            // Field: Địa chỉ liên hệ / Quê quán
            React.createElement(
              'div',
              { style: { display: 'flex', flexDirection: 'column', gap: '6px' } },
              React.createElement('label', { style: { fontSize: '13px', fontWeight: 500, color: 'var(--color-ink, #0a0a0a)' } }, 'Địa chỉ liên hệ / Quê quán'),
              React.createElement('input', {
                type: 'text',
                value: addressInput,
                onChange: (e) => setAddressInput(e.target.value),
                style: {
                  width: '100%',
                  padding: '8px 16px',
                  borderRadius: '9999px',
                  backgroundColor: 'var(--color-canvas, #f5f5f5)',
                  border: '1px solid var(--color-hairline, #e5e5e5)',
                  color: 'var(--color-ink, #0a0a0a)',
                  boxSizing: 'border-box'
                }
              }),
              React.createElement('span', { style: { fontSize: '11px', color: 'var(--color-mid-gray, #737373)' } }, 'Địa chỉ thường trú theo sổ hộ khẩu/CCCD')
            )
          )
        ),

        // ----------------------------------------------------
        // SECTION 5: ACTION FOOTER & SYNC STATUS
        // ----------------------------------------------------
        React.createElement(
          'div',
          {
            style: {
              backgroundColor: 'var(--color-paper, #ffffff)',
              border: '1px solid var(--color-hairline, #e5e5e5)',
              borderRadius: '24px',
              padding: '16px 24px',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '16px',
              boxShadow: '0 1px 8px rgba(0, 0, 0, 0.04)'
            }
          },
          React.createElement(
            'div',
            { style: { display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: 'var(--color-mid-gray, #737373)' } },
            React.createElement(
              'span',
              {
                style: {
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '4px 12px',
                  borderRadius: '9999px',
                  backgroundColor: 'var(--color-canvas, #f5f5f5)',
                  color: 'var(--color-ink, #0a0a0a)',
                  fontWeight: 500,
                  border: '1px solid var(--color-hairline, #e5e5e5)'
                }
              },
              React.createElement('span', { style: { width: '6px', height: '6px', borderRadius: '9999px', backgroundColor: 'var(--color-ink, #0a0a0a)' } }),
              'Dữ liệu lưu trữ cục bộ trên trình duyệt'
            ),
            React.createElement('span', null, '• Đồng bộ lần cuối: Hôm nay, 14:32')
          ),
          React.createElement(
            'div',
            { style: { display: 'flex', alignItems: 'center', gap: '8px' } },
            React.createElement(
              'button',
              {
                type: 'button',
                onClick: handleCancelChanges,
                style: {
                  padding: '8px 20px',
                  borderRadius: '9999px',
                  backgroundColor: 'var(--color-canvas, #f5f5f5)',
                  border: '1px solid var(--color-hairline, #e5e5e5)',
                  color: 'var(--color-ink, #0a0a0a)',
                  fontSize: '13px',
                  fontWeight: 500,
                  cursor: 'pointer'
                }
              },
              'Hủy bỏ'
            ),
            React.createElement(
              'button',
              {
                type: 'button',
                onClick: handleSavePreferences,
                style: {
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '8px 24px',
                  borderRadius: '9999px',
                  backgroundColor: '#0a0a0a',
                  color: '#ffffff',
                  fontSize: '13px',
                  fontWeight: 600,
                  border: 'none',
                  cursor: 'pointer',
                  boxShadow: '0 1px 8px rgba(0, 0, 0, 0.08)'
                }
              },
              React.createElement(SvgIcon, { name: 'save', size: 16 }),
              'Lưu thay đổi'
            )
          )
        )
      )
    )
  );
}

export default StudentProfilePage;
