import React, { useEffect, useRef, useState } from 'react';
import { useAnimatedNavigate } from '../components/layout/animatedNavigation.jsx';
import { STUDENT_PRESETS, loginStudent, registerStudent, syncLiveSession } from '../services/academicStore.js';
import { api } from '../services/apiClient.js';
import { SvgIcon } from '../components/ui/SvgIcon.jsx';
import { Select } from '../components/ui/Select.jsx';
import hauiLogo from '@haui/logo';
import loginVideo from '@haui/login-video';
import loginPoster from '@haui/login-poster';

function FieldError({ id, message }) {
  if (!message) return null;
  return (
    <p id={id} className="haui-login-field-error" role="alert">
      <SvgIcon name="error" size={14} style={{ flexShrink: 0, marginTop: '2px' }} />
      <span>{message}</span>
    </p>
  );
}

/**
 * LoginPage — Trang đăng nhập / đăng ký với video nền toàn màn hình:
 * - Video nền autoplay/loop/muted phủ kín màn hình, tôn trọng prefers-reduced-motion
 * - Lớp phủ tối cân bằng tương phản và khung kính mờ (backdrop-filter: blur) căn giữa
 * - Chuyển đổi tức thì giữa Đăng nhập & Đăng ký trên cùng một khung
 * - Giữ nguyên toàn bộ logic xác thực, CSRF, live API và mock presets (STUDENT_PRESETS)
 */
export function LoginPage() {
  const navigate = useAnimatedNavigate();
  const [activeTab, setActiveTab] = useState('login'); // 'login' | 'register'
  const videoRef = useRef(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return undefined;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotionPreference = (matches) => {
      setPrefersReducedMotion(matches);
      const videoEl = videoRef.current;
      if (!videoEl) return;
      if (matches) {
        videoEl.pause();
      } else if (videoEl.paused) {
        videoEl.play().catch(() => {});
      }
    };
    syncMotionPreference(media.matches);
    const onChange = (event) => syncMotionPreference(event.matches);
    if (typeof media.addEventListener === 'function') {
      media.addEventListener('change', onChange);
      return () => media.removeEventListener('change', onChange);
    }
    media.addListener(onChange);
    return () => media.removeListener(onChange);
  }, []);

  // Form State cho Đăng nhập
  const isMock = api.isMockMode();
  const [selectedPresetId, setSelectedPresetId] = useState('at-risk');
  // Backend thật: không điền sẵn tài khoản mock (không tồn tại trên server)
  const [studentIdInput, setStudentIdInput] = useState(isMock ? STUDENT_PRESETS['at-risk'].studentId : '');
  const [passwordInput, setPasswordInput] = useState(isMock ? 'HaUI@2024Pass' : '');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState(null); // { type: 'success'|'error'|'info', message }
  const [loginErrors, setLoginErrors] = useState({});

  // Quick fill tài khoản mẫu chuẩn prototype
  const handleQuickFillDemo = (presetKey = 'at-risk') => {
    const preset = STUDENT_PRESETS[presetKey] || STUDENT_PRESETS['at-risk'];
    setSelectedPresetId(preset.id);
    setStudentIdInput(preset.studentId);
    setPasswordInput('HaUI@2024Pass');
    setLoginErrors({});
    setAlert({
      type: 'info',
      message: `Đã điền tài khoản mẫu: ${preset.fullName} (${preset.studentId})`
    });
    setTimeout(() => setAlert(null), 3000);
  };

  const handleLogin = (e) => {
    if (e && typeof e.preventDefault === 'function') e.preventDefault();

    const nextErrors = {};
    if (!studentIdInput.trim()) {
      nextErrors.credential = 'Chưa nhập mã sinh viên hoặc email. Hãy nhập mã SV (VD: 2024604757) hoặc email HaUI.';
    }
    if (!passwordInput.trim()) {
      nextErrors.password = 'Chưa nhập mật khẩu. Hãy nhập mật khẩu tài khoản để tiếp tục.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setLoginErrors(nextErrors);
      setAlert(null);
      return;
    }

    setLoginErrors({});
    setLoading(true);
    setAlert(null);

    // Backend thật: lấy cookie XSRF-TOKEN rồi đăng nhập để có session JSESSIONID
    if (!isMock) {
      api.auth.getCsrfToken()
        .then(() => api.auth.login({ studentId: studentIdInput.trim(), password: passwordInput }))
        .then(() => syncLiveSession())
        .then(({ student }) => {
          setAlert({
            type: 'success',
            message: `Xác thực thành công! Xin chào ${student?.fullName || student?.studentId}.`
          });
          setTimeout(() => navigate('/chat'), 400);
        })
        .catch((err) => {
          setAlert({
            type: 'error',
            message: err?.message || 'Đăng nhập thất bại. Vui lòng kiểm tra lại thông tin tài khoản.'
          });
        })
        .finally(() => setLoading(false));
      return;
    }

    setTimeout(() => {
      // Xác định preset tương ứng hoặc dùng selectedPresetId
      const matchedKey =
        Object.keys(STUDENT_PRESETS).find(
          (k) => STUDENT_PRESETS[k].studentId === studentIdInput
        ) || selectedPresetId || 'normal';

      loginStudent({
        presetId: matchedKey,
        studentId: studentIdInput
      });

      const preset = STUDENT_PRESETS[matchedKey];
      if (preset) {
        api.setSessionStudent(preset);
      }

      setAlert({
        type: 'success',
        message: 'Xác thực thành công! Đang chuyển hướng vào hệ thống...'
      });
      setLoading(false);

      setTimeout(() => {
        navigate('/chat');
      }, 400);
    }, 450);
  };

  const switchTab = (tab) => {
    setActiveTab(tab);
    setAlert(null);
    setLoginErrors({});
  };

  return (
    <div className="haui-login-container">
      <video
        ref={videoRef}
        className="haui-login-video"
        src={loginVideo}
        poster={loginPoster}
        autoPlay={!prefersReducedMotion}
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        tabIndex={-1}
        onLoadedData={() => {
          if (prefersReducedMotion && videoRef.current) {
            videoRef.current.pause();
          }
        }}
      />
      <div className="haui-login-overlay" aria-hidden="true" />

      <div className="haui-login-shell">
        {/* 1. Header Brand Logo */}
        <header className="haui-login-logo-header">
          <img
            src={hauiLogo}
            alt="Logo Đại học Công nghiệp Hà Nội"
            className="haui-login-logo-img"
          />
          <div className="haui-login-logo-text">
            <h1 className="haui-login-logo-title">HAUI ADVISOR</h1>
            <span className="haui-login-logo-subtitle">ĐẠI HỌC CÔNG NGHIỆP HÀ NỘI</span>
          </div>
        </header>

        {/* 2. Main Glassmorphic Login/Register Card */}
        <main className="haui-login-main">
          <div className="haui-login-card">
            {/* Top Badges Row */}
            <div className="haui-login-badges">
              <span className="haui-login-badge">
                <span className="haui-login-badge-dot" />
                Cổng Sinh Viên
              </span>
              <span className="haui-login-badge-hint">
                Hệ thống Học vụ HaUI
              </span>
            </div>

            {/* Segmented Tab Navigation */}
            <div className="haui-login-tabs" role="tablist" aria-label="Hình thức đăng nhập hoặc đăng ký">
              <div
                className={`haui-login-tab-indicator ${activeTab === 'register' ? 'haui-login-tab-indicator--right' : 'haui-login-tab-indicator--left'}`}
                aria-hidden="true"
              />
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'login'}
                className={`haui-login-tab ${activeTab === 'login' ? 'haui-login-tab--active' : ''}`}
                onClick={() => switchTab('login')}
              >
                <SvgIcon name="login" className="haui-login-tab-icon" />
                <span>Đăng nhập</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'register'}
                className={`haui-login-tab ${activeTab === 'register' ? 'haui-login-tab--active' : ''}`}
                onClick={() => switchTab('register')}
              >
                <SvgIcon name="person_add" className="haui-login-tab-icon" />
                <span>Đăng ký</span>
              </button>
            </div>

            {/* TAB 1: ĐĂNG NHẬP */}
            {activeTab === 'login' && (
              <div className="haui-login-tab-pane" key="login-form-pane">
                <form className="haui-login-form" onSubmit={handleLogin} noValidate>
                  {/* Field 1: Mã sinh viên hoặc email */}
                  <div className="haui-login-field">
                    <label className="haui-login-label" htmlFor="studentIdInput">
                      <span>Mã sinh viên hoặc email</span>
                      <span className="haui-login-label-hint">HaUI ID</span>
                    </label>
                    <div className="haui-login-input-wrap">
                      <SvgIcon name="badge" className="haui-login-input-icon" />
                      <input
                        id="studentIdInput"
                        name="credential"
                        type="text"
                        autoComplete="username"
                        className={`haui-login-input ${loginErrors.credential ? 'haui-login-input--invalid' : ''}`}
                        placeholder="Ví dụ: 2020601234 hoặc sv@haui.edu.vn"
                        value={studentIdInput}
                        aria-invalid={Boolean(loginErrors.credential)}
                        aria-describedby={loginErrors.credential ? 'login-credential-error' : undefined}
                        onChange={(e) => {
                          setStudentIdInput(e.target.value);
                          if (loginErrors.credential) {
                            setLoginErrors((prev) => ({ ...prev, credential: '' }));
                          }
                        }}
                        required
                      />
                    </div>
                    <FieldError id="login-credential-error" message={loginErrors.credential} />
                  </div>

                  {/* Field 2: Mật khẩu */}
                  <div className="haui-login-field">
                    <label className="haui-login-label" htmlFor="passwordInput">
                      <span>Mật khẩu</span>
                      {passwordInput && <span className="haui-login-label-hint">Đã nhập</span>}
                    </label>
                    <div className="haui-login-input-wrap">
                      <SvgIcon name="lock_outline" className="haui-login-input-icon" />
                      <input
                        id="passwordInput"
                        name="password"
                        type={showPassword ? 'text' : 'password'}
                        autoComplete="current-password"
                        className={`haui-login-input haui-login-input--password ${loginErrors.password ? 'haui-login-input--invalid' : ''}`}
                        placeholder="Nhập mật khẩu"
                        value={passwordInput}
                        aria-invalid={Boolean(loginErrors.password)}
                        aria-describedby={loginErrors.password ? 'login-password-error' : undefined}
                        onChange={(e) => {
                          setPasswordInput(e.target.value);
                          if (loginErrors.password) {
                            setLoginErrors((prev) => ({ ...prev, password: '' }));
                          }
                        }}
                        required
                      />
                      <button
                        type="button"
                        className="haui-login-input-toggle"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                      >
                        <SvgIcon
                          key={showPassword ? 'off' : 'on'}
                          name={showPassword ? 'visibility_off' : 'visibility'}
                          size={20}
                          className="haui-login-eye-icon"
                        />
                      </button>
                    </div>
                    <FieldError id="login-password-error" message={loginErrors.password} />
                  </div>

                  {/* Options Row */}
                  <div className="haui-login-options">
                    <label className="haui-login-checkbox" htmlFor="rememberMeInput">
                      <input
                        id="rememberMeInput"
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                      />
                      <span>Ghi nhớ đăng nhập</span>
                    </label>
                  </div>

                  {/* Alert Feedback Banner (API / Success) */}
                  {alert && (
                    <div className={`haui-login-alert haui-login-alert--${alert.type}`} role="status">
                      <SvgIcon
                        name={alert.type === 'error' ? 'error' : alert.type === 'success' ? 'task_alt' : 'check_circle'}
                        size={16}
                      />
                      <span>{alert.message}</span>
                    </div>
                  )}

                  {/* Submit Button */}
                  <button type="submit" className="haui-login-submit" disabled={loading} style={{ marginTop: '4px' }}>
                    <span>{loading ? 'Đang xác thực...' : 'Đăng nhập'}</span>
                    {loading ? (
                      <SvgIcon name="progress_activity" size={18} className="haui-spin" />
                    ) : (
                      <SvgIcon name="arrow_forward" size={18} />
                    )}
                  </button>

                  {/* Demo Quick Fill Helper Link — chỉ có ở mock mode */}
                  {isMock && (
                    <div style={{ textAlign: 'center', paddingTop: '4px' }}>
                      <button
                        type="button"
                        onClick={() => handleQuickFillDemo('at-risk')}
                        className="haui-login-demo-btn"
                        title="Điền nhanh thông tin tài khoản sinh viên mẫu"
                      >
                        <SvgIcon name="bolt" size={15} />
                        <span>Điền tài khoản mẫu</span>
                      </button>
                    </div>
                  )}
                </form>
              </div>
            )}

            {/* TAB 2: ĐĂNG KÝ */}
            {activeTab === 'register' && (
              <div className="haui-login-tab-pane" key="register-form-pane">
                <RegisterForm onSwitchToLogin={() => switchTab('login')} onRegistered={() => navigate('/chat')} />
              </div>
            )}
          </div>
        </main>

        {/* 3. Footer Links */}
        <footer className="haui-login-footer">
          <div className="haui-login-footer-links">
            <a href="#terms">Điều khoản sử dụng</a>
            <span aria-hidden="true">•</span>
            <a href="#privacy">Chính sách bảo mật</a>
            <span aria-hidden="true">•</span>
            <a href="#support">Hỗ trợ sinh viên</a>
          </div>
        </footer>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   Register Sub-component (Giữ nguyên API/validation, hiển thị lỗi dưới từng ô)
   ────────────────────────────────────────────────────────────────────────── */
const REGISTER_COHORTS = ['K16', 'K17', 'K18', 'K19', 'K20', 'K21'];

function RegisterForm({ onSwitchToLogin, onRegistered }) {
  const [fullName, setFullName] = useState('');
  const [studentCode, setStudentCode] = useState('');
  const [cohort, setCohort] = useState('');
  const [className, setClassName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [termsAgree, setTermsAgree] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [alert, setAlert] = useState(null);
  const [loading, setLoading] = useState(false);

  const clearFieldError = (field) => {
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const nextErrors = {};
    if (!fullName.trim()) {
      nextErrors.fullName = 'Chưa nhập họ và tên. Hãy nhập đầy đủ họ tên của bạn (VD: Nguyễn Văn An).';
    }
    if (!studentCode.trim()) {
      nextErrors.studentCode = 'Chưa nhập mã sinh viên. Hãy nhập mã sinh viên HaUI gồm 9–10 chữ số.';
    } else if (studentCode.trim().length < 9) {
      nextErrors.studentCode = 'Mã sinh viên chưa đủ 9–10 chữ số. Hãy kiểm tra và nhập đủ mã sinh viên.';
    }
    if (!cohort) {
      nextErrors.cohort = 'Chưa chọn khóa học. Hãy chọn khóa của bạn (VD: K19).';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Email chưa đúng định dạng. Hãy nhập email hợp lệ như ten@sv.haui.edu.vn.';
    }
    if (password.length < 8) {
      nextErrors.password = `Mật khẩu cần ít nhất 8 ký tự (hiện có ${password.length} ký tự). Hãy nhập mật khẩu dài hơn.`;
    }
    if (!confirmPassword) {
      nextErrors.confirmPassword = 'Chưa nhập lại mật khẩu. Hãy nhập lại mật khẩu để xác nhận.';
    } else if (password !== confirmPassword) {
      nextErrors.confirmPassword = 'Mật khẩu xác nhận chưa khớp. Hãy nhập lại giống với ô Mật khẩu phía trên.';
    }
    if (!termsAgree) {
      nextErrors.termsAgree = 'Chưa đồng ý điều khoản. Hãy tích vào ô xác nhận trước khi tạo tài khoản.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      setAlert(null);
      return;
    }

    setFieldErrors({});
    setLoading(true);

    // Backend thật: tạo tài khoản và đăng nhập luôn; lỗi (trùng mã sinh viên...) hiển thị nguyên thông báo của server
    if (!api.isMockMode()) {
      setAlert(null);
      registerStudent({ studentId: studentCode, password, fullName, email, className, cohort })
        .then(() => {
          setAlert({ type: 'success', message: 'Tạo tài khoản thành công! Đang vào hệ thống...' });
          setTimeout(() => onRegistered(), 400);
        })
        .catch((err) => {
          setAlert({ type: 'error', message: err?.message || 'Không tạo được tài khoản. Vui lòng thử lại.' });
        })
        .finally(() => setLoading(false));
      return;
    }

    setAlert({
      type: 'success',
      message: 'Tạo tài khoản thành công! Đang chuyển hướng về trang đăng nhập...'
    });

    setTimeout(() => {
      setLoading(false);
      onSwitchToLogin();
    }, 1200);
  };

  return (
    <form className="haui-login-form" onSubmit={handleSubmit} noValidate>
      {alert && (
        <div className={`haui-login-alert haui-login-alert--${alert.type}`} role="status">
          <SvgIcon name={alert.type === 'error' ? 'error' : 'check_circle'} size={18} />
          <span>{alert.message}</span>
        </div>
      )}

      {/* Field: Họ và tên */}
      <div className="haui-login-field">
        <label className="haui-login-label" htmlFor="registerFullName">
          <span>Họ và tên <span className="haui-login-required">*</span></span>
        </label>
        <div className="haui-login-input-wrap">
          <SvgIcon name="person" className="haui-login-input-icon" />
          <input
            id="registerFullName"
            name="fullName"
            type="text"
            autoComplete="name"
            className={`haui-login-input ${fieldErrors.fullName ? 'haui-login-input--invalid' : ''}`}
            value={fullName}
            aria-invalid={Boolean(fieldErrors.fullName)}
            aria-describedby={fieldErrors.fullName ? 'reg-fullname-error' : undefined}
            onChange={(e) => {
              setFullName(e.target.value);
              clearFieldError('fullName');
            }}
            placeholder="Ví dụ: Nguyễn Văn An"
            required
          />
        </div>
        <FieldError id="reg-fullname-error" message={fieldErrors.fullName} />
      </div>

      {/* Field: Mã sinh viên */}
      <div className="haui-login-field">
        <label className="haui-login-label" htmlFor="registerStudentCode">
          <span>Mã sinh viên <span className="haui-login-required">*</span></span>
          <span className="haui-login-label-hint">10 chữ số</span>
        </label>
        <div className="haui-login-input-wrap">
          <SvgIcon name="badge" className="haui-login-input-icon" />
          <input
            id="registerStudentCode"
            name="studentCode"
            type="text"
            inputMode="numeric"
            className={`haui-login-input ${fieldErrors.studentCode ? 'haui-login-input--invalid' : ''}`}
            value={studentCode}
            maxLength={10}
            aria-invalid={Boolean(fieldErrors.studentCode)}
            aria-describedby={fieldErrors.studentCode ? 'reg-studentcode-error' : undefined}
            onChange={(e) => {
              setStudentCode(e.target.value.replace(/\D/g, '').slice(0, 10));
              clearFieldError('studentCode');
            }}
            placeholder="Ví dụ: 2020601234"
            required
          />
        </div>
        <FieldError id="reg-studentcode-error" message={fieldErrors.studentCode} />
      </div>

      {/* Grid: Khóa & Lớp */}
      <div className="haui-login-field-grid haui-login-field-grid--cohort">
        <div className="haui-login-field">
          <label className="haui-login-label" htmlFor="registerCohort">
            <span>Khóa <span className="haui-login-required">*</span></span>
          </label>
          <div className="haui-login-input-wrap">
            <SvgIcon name="school" className="haui-login-input-icon" />
            <Select
              id="registerCohort"
              value={cohort}
              options={REGISTER_COHORTS}
              placeholder="Chọn khóa"
              invalid={Boolean(fieldErrors.cohort)}
              ariaDescribedBy={fieldErrors.cohort ? 'reg-cohort-error' : undefined}
              triggerClassName={`haui-login-select-trigger ${fieldErrors.cohort ? 'haui-login-input--invalid' : ''}`}
              triggerStyle={{
                minHeight: '40px',
                padding: '9px 34px 9px 40px',
                fontSize: 'var(--login-body-size, 14px)',
                fontWeight: 400,
                backgroundColor: fieldErrors.cohort
                  ? '#fff5f5'
                  : 'var(--login-input-bg, rgba(255, 255, 255, 0.94))',
                border: fieldErrors.cohort
                  ? '1px solid var(--color-error, #ba1a1a)'
                  : '1px solid var(--login-input-border, rgba(255, 255, 255, 0.92))',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
                color: cohort
                  ? 'var(--color-ink)'
                  : 'var(--login-input-placeholder, #52525b)'
              }}
              onChange={(e) => {
                setCohort(e.target.value);
                clearFieldError('cohort');
              }}
            />
          </div>
          <FieldError id="reg-cohort-error" message={fieldErrors.cohort} />
        </div>
        <div className="haui-login-field">
          <label className="haui-login-label" htmlFor="registerClassName">
            <span>Lớp</span>
          </label>
          <div className="haui-login-input-wrap">
            <SvgIcon name="groups" className="haui-login-input-icon" />
            <input
              id="registerClassName"
              name="className"
              type="text"
              className="haui-login-input"
              value={className}
              maxLength={50}
              onChange={(e) => setClassName(e.target.value)}
              placeholder="VD: 2024DHKTPM01"
            />
          </div>
        </div>
      </div>

      {/* Field: Email */}
      <div className="haui-login-field">
        <label className="haui-login-label" htmlFor="registerEmail">
          <span>Email <span className="haui-login-required">*</span></span>
          <span className="haui-login-label-hint">@sv.haui.edu.vn</span>
        </label>
        <div className="haui-login-input-wrap">
          <SvgIcon name="mail" className="haui-login-input-icon" />
          <input
            id="registerEmail"
            name="email"
            className={`haui-login-input ${fieldErrors.email ? 'haui-login-input--invalid' : ''}`}
            type="email"
            autoComplete="email"
            value={email}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? 'reg-email-error' : undefined}
            onChange={(e) => {
              setEmail(e.target.value);
              clearFieldError('email');
            }}
            placeholder="sv@haui.edu.vn hoặc email cá nhân"
            required
          />
        </div>
        <FieldError id="reg-email-error" message={fieldErrors.email} />
      </div>

      {/* Field: Mật khẩu (Full-width để không cắt chữ & nút hiện/ẩn) */}
      <div className="haui-login-field">
        <label className="haui-login-label" htmlFor="registerPassword">
          <span>Mật khẩu <span className="haui-login-required">*</span></span>
        </label>
        <div className="haui-login-input-wrap">
          <SvgIcon name="lock_outline" className="haui-login-input-icon" />
          <input
            id="registerPassword"
            name="password"
            className={`haui-login-input haui-login-input--password ${fieldErrors.password ? 'haui-login-input--invalid' : ''}`}
            type={showPassword ? 'text' : 'password'}
            autoComplete="new-password"
            value={password}
            aria-invalid={Boolean(fieldErrors.password)}
            aria-describedby={fieldErrors.password ? 'reg-password-error' : undefined}
            onChange={(e) => {
              setPassword(e.target.value);
              clearFieldError('password');
            }}
            placeholder="Tối thiểu 8 ký tự"
            required
          />
          <button
            type="button"
            className="haui-login-input-toggle"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
          >
            <SvgIcon
              key={showPassword ? 'off' : 'on'}
              name={showPassword ? 'visibility_off' : 'visibility'}
              size={18}
              className="haui-login-eye-icon"
            />
          </button>
        </div>
        <FieldError id="reg-password-error" message={fieldErrors.password} />
      </div>

      {/* Field: Nhập lại mật khẩu */}
      <div className="haui-login-field">
        <label className="haui-login-label" htmlFor="registerConfirmPassword">
          <span>Nhập lại mật khẩu <span className="haui-login-required">*</span></span>
        </label>
        <div className="haui-login-input-wrap">
          <SvgIcon name="lock_outline" className="haui-login-input-icon" />
          <input
            id="registerConfirmPassword"
            name="confirmPassword"
            className={`haui-login-input haui-login-input--password ${fieldErrors.confirmPassword ? 'haui-login-input--invalid' : ''}`}
            type={showConfirmPassword ? 'text' : 'password'}
            autoComplete="new-password"
            value={confirmPassword}
            aria-invalid={Boolean(fieldErrors.confirmPassword)}
            aria-describedby={fieldErrors.confirmPassword ? 'reg-confirm-error' : undefined}
            onChange={(e) => {
              setConfirmPassword(e.target.value);
              clearFieldError('confirmPassword');
            }}
            placeholder="Nhập lại mật khẩu"
            required
          />
          <button
            type="button"
            className="haui-login-input-toggle"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            aria-label={showConfirmPassword ? 'Ẩn mật khẩu xác nhận' : 'Hiện mật khẩu xác nhận'}
          >
            <SvgIcon
              key={showConfirmPassword ? 'off' : 'on'}
              name={showConfirmPassword ? 'visibility_off' : 'visibility'}
              size={18}
              className="haui-login-eye-icon"
            />
          </button>
        </div>
        <FieldError id="reg-confirm-error" message={fieldErrors.confirmPassword} />
      </div>

      {/* Checkbox Terms */}
      <div className="haui-login-field">
        <label className="haui-login-checkbox" htmlFor="registerTermsAgree" style={{ marginTop: '2px' }}>
          <input
            id="registerTermsAgree"
            type="checkbox"
            checked={termsAgree}
            aria-invalid={Boolean(fieldErrors.termsAgree)}
            aria-describedby={fieldErrors.termsAgree ? 'reg-terms-error' : undefined}
            onChange={(e) => {
              setTermsAgree(e.target.checked);
              clearFieldError('termsAgree');
            }}
          />
          <span style={{ fontSize: '13px', lineHeight: 1.4 }}>
            Tôi đồng ý với <a href="#terms" className="haui-login-checkbox-link">điều khoản sử dụng</a> và{' '}
            <a href="#privacy" className="haui-login-checkbox-link">chính sách bảo mật</a> của HAUI ADVISOR.
          </span>
        </label>
        <FieldError id="reg-terms-error" message={fieldErrors.termsAgree} />
      </div>

      {/* Submit Button */}
      <button type="submit" className="haui-login-submit" disabled={loading} style={{ marginTop: '4px' }}>
        <span>{loading ? 'Đang tạo tài khoản...' : 'Tạo tài khoản'}</span>
        {loading ? (
          <SvgIcon name="progress_activity" size={18} className="haui-spin" />
        ) : (
          <SvgIcon name="arrow_forward" size={18} />
        )}
      </button>

      {/* Chuyển nhanh sang Đăng nhập */}
      <div className="haui-login-switch">
        <span>Đã có tài khoản?</span>
        <button type="button" className="haui-login-switch-btn" onClick={onSwitchToLogin}>
          Đăng nhập ngay
        </button>
      </div>
    </form>
  );
}

export default LoginPage;
