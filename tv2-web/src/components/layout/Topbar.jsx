import React, { useEffect, useState } from 'react';
import { Link } from './animatedNavigation.jsx';
import { api } from '../../services/apiClient.js';
import { SvgIcon } from '../ui/SvgIcon.jsx';

/**
 * Topbar Component (TV2 — design-base-v1)
 * Chuẩn xác theo Stitch Prototype:
 * - Nút thu gọn / mở rộng menu (onToggleCollapse)
 * - Nút Tư vấn lộ trình nhanh với AI (dark pill)
 * - Avatar sinh viên
 *
 * @param {{ collapsed?: boolean, onToggleCollapse?: () => void }} props
 */
export function Topbar({ collapsed = false, onToggleCollapse }) {
  const [apiConfig, setApiConfig] = useState(() => api.getConfig());
  const [theme, setTheme] = useState(() => {
    try {
      return (
        localStorage.getItem('haui_theme') ||
        (typeof document !== 'undefined' && document.documentElement.getAttribute('data-theme') === 'dark'
          ? 'dark'
          : 'light')
      );
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    return api.subscribe((nextConfig) => {
      setApiConfig(nextConfig);
    });
  }, []);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('haui_theme');
      if (saved === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        setTheme('dark');
      } else {
        document.documentElement.removeAttribute('data-theme');
      }
    } catch {}

    const handleThemeSync = (e) => {
      const nextTheme = e?.detail?.theme;
      if (nextTheme === 'dark' || nextTheme === 'light') {
        setTheme(nextTheme);
      }
    };
    if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
      window.addEventListener('haui:theme-changed', handleThemeSync);
      return () => window.removeEventListener('haui:theme-changed', handleThemeSync);
    }
    return undefined;
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    try {
      localStorage.setItem('haui_theme', next);
      if (typeof document !== 'undefined') {
        if (next === 'dark') {
          document.documentElement.setAttribute('data-theme', 'dark');
        } else {
          document.documentElement.removeAttribute('data-theme');
        }
      }
      if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
        window.dispatchEvent(new CustomEvent('haui:theme-changed', { detail: { theme: next } }));
      }
    } catch {}
  };

  const student = apiConfig.sessionStudent;

  return (
    <header className="haui-topbar">
      {/* 1. Left: Menu Toggle */}
      <div className="haui-topbar__left">
        {typeof onToggleCollapse === 'function' && (
          <button
            type="button"
            className="haui-topbar__collapse-btn"
            onClick={onToggleCollapse}
            title={collapsed ? 'Mở rộng menu' : 'Thu gọn menu'}
            aria-label={collapsed ? 'Mở rộng menu' : 'Thu gọn menu'}
          >
            <SvgIcon name={collapsed ? 'menu' : 'menu_open'} size={20} />
          </button>
        )}
      </div>

      {/* 2. Right: Theme Toggle + AI CTA + Avatar */}
      <div className="haui-topbar__right">
        {/* Theme Toggle Icon Button */}
        <button
          type="button"
          className="haui-topbar__icon-btn"
          onClick={toggleTheme}
          title={theme === 'dark' ? 'Chuyển sang chế độ sáng' : 'Chuyển sang chế độ tối'}
          aria-label={theme === 'dark' ? 'Chuyển sang chế độ sáng' : 'Chuyển sang chế độ tối'}
        >
          <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>
            {theme === 'dark' ? 'light_mode' : 'dark_mode'}
          </span>
        </button>

        {/* Quick AI Action Pill */}
        <Link
          to="/chat"
          className="haui-topbar__ai-btn"
          title="Tư vấn lộ trình nhanh với AI"
        >
          <SvgIcon name="auto_awesome" size={16} />
          <span className="haui-topbar__ai-text">Tư vấn lộ trình nhanh với AI</span>
        </Link>

        {/* Student Avatar */}
        <Link
          to="/progress"
          className="haui-topbar__avatar-btn"
          title={`Hồ sơ: ${student?.fullName || 'Sinh viên'}`}
        >
          <SvgIcon name="person" size={18} />
        </Link>
      </div>
    </header>
  );
}

export default Topbar;
