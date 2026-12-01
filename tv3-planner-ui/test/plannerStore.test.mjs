import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import ReactDOMServer from 'react-dom/server';
import { plannerStore, PLAN_STATUSES, StudyPlannerPage } from '../src/index.js';
import {
  sortHauiSemesters,
  isAuxiliarySemester,
  evaluatePlanRules
} from '../src/services/plannerStore.js';

const findEntry = (planId) => plannerStore.getHistory().find((h) => h.planId === planId);
const activeEntries = () => plannerStore.getHistory().filter((h) => h.status === PLAN_STATUSES.ACTIVE);

beforeEach(() => {
  plannerStore.resetToDefault();
});

test('F23-005: không kích hoạt được khi kế hoạch còn ở DRAFT (chưa thẩm định)', () => {
  assert.equal(plannerStore.getPlan().status, PLAN_STATUSES.DRAFT);

  const res = plannerStore.activatePlan();
  assert.equal(res.success, false);
  assert.equal(res.code, 'PLAN_NOT_VALIDATED');
  assert.equal(plannerStore.getPlan().status, PLAN_STATUSES.DRAFT);
  assert.equal(findEntry('plan-haui-2026-v2.3').status, PLAN_STATUSES.ACTIVE, 'Bản ACTIVE cũ phải giữ nguyên');
});

test('F23-005: kế hoạch vi phạm sàn 10 TC không thể đạt VALIDATED và không thể kích hoạt', () => {
  // Kỳ 7 còn 6 TC
  for (const code of ['MATH1002', 'IT2001', 'IT6002', 'FL2001']) {
    plannerStore.removeCourseFromSemester('2026_1', code);
  }
  assert.equal(plannerStore.getPlan().semesters[0].totalCredits, 6);

  const validation = plannerStore.validatePlan();
  assert.equal(validation.valid, false);
  assert.equal(validation.status, PLAN_STATUSES.DRAFT);
  assert.ok(validation.violations.some((v) => v.includes('BR-03')));

  const res = plannerStore.activatePlan();
  assert.equal(res.success, false);
  assert.equal(plannerStore.getPlan().status, PLAN_STATUSES.DRAFT);
  assert.equal(activeEntries()[0].planId, 'plan-haui-2026-v2.3');
});

test('F23-005: DRAFT → VALIDATED → ACTIVE; chỉnh sửa sau thẩm định đưa về DRAFT và phải thẩm định lại', () => {
  assert.equal(plannerStore.validatePlan().status, PLAN_STATUSES.VALIDATED);
  assert.ok(plannerStore.getValidation());

  plannerStore.addCourseToSemester('2026_2', { courseCode: 'IT7010', courseName: 'An toàn thông tin', credits: 3 });
  assert.equal(plannerStore.getPlan().status, PLAN_STATUSES.DRAFT);
  assert.equal(plannerStore.getValidation(), null, 'Kết quả thẩm định cũ phải bị xóa khi sửa');
  assert.equal(plannerStore.activatePlan().code, 'PLAN_NOT_VALIDATED');

  assert.equal(plannerStore.validatePlan().valid, true);
  const res = plannerStore.activatePlan();
  assert.equal(res.success, true);
  assert.equal(plannerStore.getPlan().status, PLAN_STATUSES.ACTIVE);
  assert.equal(activeEntries().length, 1);
  assert.equal(findEntry('plan-haui-2026-v2.3').status, PLAN_STATUSES.ARCHIVED);
});

test('F23-002: activatePlan(planId) kích hoạt đúng bản nháp được chọn trong lịch sử', () => {
  // Tạo bản nháp thứ 2 khác bản đang mở
  plannerStore.restorePlan('plan-haui-2026-v2.2');
  plannerStore.saveDraft('Bản nháp thứ hai');
  const draftId2 = plannerStore.getPlan().planId;

  // Mở lại bản v2.1 để bản đang mở trên Planner khác draftId2
  plannerStore.restorePlan('plan-haui-2026-v2.1');
  assert.notEqual(plannerStore.getPlan().planId, draftId2);

  const drafts = plannerStore.getHistory().filter((h) => h.status === PLAN_STATUSES.DRAFT);
  assert.ok(drafts.length >= 2, 'Cần ít nhất 2 bản DRAFT trong lịch sử');

  const res = plannerStore.activatePlan(draftId2);
  assert.equal(res.success, true);
  assert.equal(res.planId, draftId2);
  assert.equal(findEntry(draftId2).status, PLAN_STATUSES.ACTIVE);
  assert.equal(findEntry('plan-haui-2026-v2.4').status, PLAN_STATUSES.DRAFT, 'Bản nháp v2.4 không bị kích hoạt nhầm');
  assert.equal(activeEntries().length, 1);

  const plan = plannerStore.getPlan();
  assert.equal(plan.planId, draftId2);
  assert.equal(plan.semesters.length, 2);
  assert.equal(plan.semesters[0].totalCredits, 22, 'Phải nạp đúng dữ liệu bản v2.2 đã chọn');
});

test('F23-002: không kích hoạt trực tiếp bản ARCHIVED từ lịch sử', () => {
  const res = plannerStore.activatePlan('plan-haui-2026-v2.2');
  assert.equal(res.success, false);
  assert.equal(res.code, 'INVALID_TRANSITION');
  assert.equal(findEntry('plan-haui-2026-v2.2').status, PLAN_STATUSES.ARCHIVED);
  assert.equal(activeEntries()[0].planId, 'plan-haui-2026-v2.3');
});

test('F23-002: bản nháp trong lịch sử vi phạm quy chế bị từ chối, kế hoạch đang mở giữ nguyên', () => {
  plannerStore.restorePlan('plan-haui-2026-v2.1');
  plannerStore.removeCourseFromSemester('2026_1', 'MATH1002');
  plannerStore.removeCourseFromSemester('2026_1', 'IT2001');
  plannerStore.removeCourseFromSemester('2026_1', 'IT6002');
  plannerStore.saveDraft('Bản nháp vi phạm');
  const invalidDraftId = plannerStore.getPlan().planId;

  plannerStore.restorePlan('plan-haui-2026-v2.2');
  const openPlanId = plannerStore.getPlan().planId;

  const res = plannerStore.activatePlan(invalidDraftId);
  assert.equal(res.success, false);
  assert.equal(res.code, 'PLAN_RULE_VIOLATION');
  assert.equal(findEntry(invalidDraftId).status, PLAN_STATUSES.DRAFT);
  assert.equal(plannerStore.getPlan().planId, openPlanId);
});

test('F23-003: restorePlan nhân bản đúng học kỳ/môn học của bản được chọn, lịch sử giữ nguyên', () => {
  // v2.2: 2 kỳ, không có kỳ hè, Kỳ 7 có 22 TC
  let res = plannerStore.restorePlan('plan-haui-2026-v2.2');
  assert.equal(res.success, true);
  let plan = plannerStore.getPlan();
  assert.equal(plan.status, PLAN_STATUSES.DRAFT);
  assert.equal(plan.semesters.length, 2);
  assert.equal(plan.semesters[0].totalCredits, 22);
  assert.ok(plan.semesters[0].courses.some((c) => c.courseCode === 'IT6080'));
  assert.equal(plan.projectedCpa, 3.18);
  assert.notEqual(plan.planId, 'plan-haui-2026-v2.2');

  // v2.1: có kỳ hè và môn IT7001 thay cho IT6010
  res = plannerStore.restorePlan('plan-haui-2026-v2.1');
  assert.equal(res.success, true);
  plan = plannerStore.getPlan();
  const summer = plan.semesters.find((s) => s.semesterCode.includes('SUMMER'));
  assert.ok(summer, 'Bản khôi phục phải có kỳ hè');
  assert.ok(summer.courses.some((c) => c.courseCode === 'IT6099'));
  assert.ok(plan.semesters[0].courses.some((c) => c.courseCode === 'IT7001'));

  // Chỉnh sửa bản khôi phục không làm thay đổi bản ghi bất biến trong lịch sử
  plannerStore.removeCourseFromSemester('2026_1', 'IT7001');
  const archived = findEntry('plan-haui-2026-v2.1');
  assert.equal(archived.status, PLAN_STATUSES.ARCHIVED);
  assert.ok(archived.snapshot.semesters[0].courses.some((c) => c.courseCode === 'IT7001'));
});

test('F23-004: Hủy thay đổi sau khi kích hoạt quay về đúng bản ACTIVE, giữ nguyên lịch sử', () => {
  plannerStore.validatePlan();
  plannerStore.activatePlan();
  const activated = plannerStore.getPlan();
  const activatedId = activated.planId;
  const historyLength = plannerStore.getHistory().length;

  plannerStore.addCourseToSemester('2026_2', { courseCode: 'IT7010', courseName: 'An toàn thông tin', credits: 3 });
  const edited = plannerStore.getPlan();
  assert.equal(edited.status, PLAN_STATUSES.DRAFT);
  assert.notEqual(edited.planId, activatedId, 'Sửa trên bản ACTIVE phải tách thành bản nháp mới');
  assert.equal(findEntry(activatedId).status, PLAN_STATUSES.ACTIVE, 'Bản ACTIVE trong lịch sử không bị ghi đè');

  const res = plannerStore.discardDraftChanges();
  assert.equal(res.success, true);
  const restored = plannerStore.getPlan();
  assert.equal(restored.planId, activatedId);
  assert.equal(restored.status, PLAN_STATUSES.ACTIVE);
  assert.ok(!restored.semesters.find((s) => s.semesterCode === '2026_2').courses.some((c) => c.courseCode === 'IT7010'));
  assert.equal(plannerStore.getHistory().length, historyLength, 'Lịch sử phải giữ nguyên');
  assert.equal(findEntry('plan-haui-2026-v2.3').status, PLAN_STATUSES.ARCHIVED);
});

test('F23-004: bản nháp tách từ bản ACTIVE được lưu riêng, không thay thế bản ACTIVE', () => {
  plannerStore.validatePlan();
  plannerStore.activatePlan();
  const activatedId = plannerStore.getPlan().planId;

  plannerStore.removeCourseFromSemester('2026_1', 'FL2001');
  const saveRes = plannerStore.saveDraft();
  assert.equal(saveRes.success, true);

  const draftId = plannerStore.getPlan().planId;
  assert.equal(findEntry(draftId).status, PLAN_STATUSES.DRAFT);
  assert.equal(findEntry(activatedId).status, PLAN_STATUSES.ACTIVE);
  assert.equal(activeEntries().length, 1);
});

test('HaUI 4 kỳ (2 kỳ chính + 2 kỳ phụ): sắp xếp đúng thứ tự Kỳ 1 -> Kỳ xuân -> Kỳ 2 -> Kỳ hè', () => {
  const unsorted = [
    { semesterCode: '2025_SUMMER', semesterName: 'Học kỳ hè (2025-2026)', totalCredits: 4, courses: [] },
    { semesterCode: '2025_2', semesterName: 'Học kỳ 2 (2025-2026)', totalCredits: 16, courses: [] },
    { semesterCode: '2025_SPRING', semesterName: 'Học kỳ xuân (2025-2026)', totalCredits: 3, courses: [] },
    { semesterCode: '2025_1', semesterName: 'Học kỳ 1 (2025-2026)', totalCredits: 18, courses: [] }
  ];

  const sorted = sortHauiSemesters(unsorted);
  assert.deepEqual(
    sorted.map((s) => s.semesterCode),
    ['2025_1', '2025_SPRING', '2025_2', '2025_SUMMER']
  );

  assert.equal(isAuxiliarySemester('2025_1'), false);
  assert.equal(isAuxiliarySemester('2025_SPRING'), true);
  assert.equal(isAuxiliarySemester('2025_2'), false);
  assert.equal(isAuxiliarySemester('2025_SUMMER'), true);

  const ruleCheck = evaluatePlanRules({ semesters: sorted });
  assert.equal(ruleCheck.valid, true, `Kỳ xuân (3 TC) và Kỳ hè (4 TC) là kỳ phụ (<= 12 TC) nên phải hợp lệ: ${ruleCheck.violations.join('; ')}`);

  // Kỳ chính tối đa 30 TC: 28 TC hợp lệ, 31 TC vi phạm
  assert.equal(
    evaluatePlanRules({ semesters: [{ semesterCode: '2025_1', semesterName: 'Học kỳ 1', totalCredits: 28, courses: [] }] }).valid,
    true
  );
  const overloadCheck = evaluatePlanRules({ semesters: [{ semesterCode: '2025_1', semesterName: 'Học kỳ 1', totalCredits: 31, courses: [] }] });
  assert.equal(overloadCheck.valid, false);
  assert.ok(overloadCheck.violations.some((v) => v.includes('30 TC')));

  plannerStore.loadPlanDetail({
    planId: 'plan-haui-4-sem',
    planName: 'Kế hoạch 4 kỳ HaUI',
    planVersion: 1,
    status: PLAN_STATUSES.DRAFT,
    semesters: unsorted
  });

  const mockUi = {
    Card: ({ title, subtitle, children }) => React.createElement('section', null, React.createElement('h3', null, title), React.createElement('p', null, subtitle), children),
    Table: () => null,
    Button: ({ children }) => React.createElement('button', null, children),
    Modal: () => null
  };
  const html = ReactDOMServer.renderToStaticMarkup(React.createElement(StudyPlannerPage, { ui: mockUi }));
  assert.ok(html.includes('2 kỳ chính + 2 kỳ phụ'), 'KPI phải hiển thị đúng 2 kỳ chính + 2 kỳ phụ');

  const idx1 = html.indexOf('Học kỳ 1 (2025-2026)');
  const idxSpring = html.indexOf('Học kỳ xuân (2025-2026)');
  const idx2 = html.indexOf('Học kỳ 2 (2025-2026)');
  const idxSummer = html.indexOf('Học kỳ hè (2025-2026)');
  assert.ok(idx1 >= 0 && idx1 < idxSpring && idxSpring < idx2 && idx2 < idxSummer, 'UI phải render đúng thứ tự Kỳ 1 -> Kỳ xuân -> Kỳ 2 -> Kỳ hè');
});

test('Kế hoạch 2 kỳ (Kỳ phụ tiếp theo -> Kỳ chính tiếp theo): hiển thị đúng KPI và thứ tự thẻ học kỳ', () => {
  plannerStore.loadPlanDetail({
    planId: 'plan-haui-next-2-sem',
    planName: 'Kế hoạch 2 kỳ tiếp theo',
    planVersion: 1,
    status: PLAN_STATUSES.DRAFT,
    semesters: [
      { semesterCode: '2026_1', semesterName: 'Kỳ chính tiếp theo', totalCredits: 18, courses: [] },
      { semesterCode: '2025_SUMMER', semesterName: 'Kỳ phụ tiếp theo', totalCredits: 6, courses: [] }
    ]
  });

  const mockUi = {
    Card: ({ title, subtitle, children }) => React.createElement('section', null, React.createElement('h3', null, title), React.createElement('p', null, subtitle), children),
    Table: () => null,
    Button: ({ children }) => React.createElement('button', null, children),
    Modal: () => null
  };
  const html = ReactDOMServer.renderToStaticMarkup(React.createElement(StudyPlannerPage, { ui: mockUi }));
  assert.ok(html.includes('1 kỳ chính + 1 kỳ phụ'), 'KPI phải hiển thị đúng 1 kỳ chính + 1 kỳ phụ');
  assert.ok(html.includes('Kỳ phụ tiếp theo → Kỳ chính tiếp theo'), 'KPI phải hiển thị đúng luồng Kỳ phụ tiếp theo -> Kỳ chính tiếp theo');
  assert.ok(!html.includes('(Học kỳ tiếp theo)'), 'Không lặp hậu tố (Học kỳ tiếp theo) khi tên kỳ đã có "tiếp theo"');

  const idxAux = html.indexOf('<h3>Kỳ phụ tiếp theo</h3>');
  const idxMain = html.indexOf('<h3>Kỳ chính tiếp theo</h3>');
  assert.ok(idxAux >= 0 && idxAux < idxMain, 'UI phải render Kỳ phụ tiếp theo trước Kỳ chính tiếp theo');
});
