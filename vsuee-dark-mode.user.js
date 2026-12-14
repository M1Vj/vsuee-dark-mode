// ==UserScript==
// @name         VSUEE Dark Mode (elearning.vsu.edu.ph)
// @namespace    https://github.com/M1Vj/vsuee-dark-mode
// @version      1.2.1
// @description  Comprehensive VSU-branded dark mode for Visayas State University E-Learning Environment (Moodle 4.5 / Academi). Press Alt+Shift+D to toggle.
// @author       Vj Mabansag (https://github.com/M1Vj)
// @homepageURL  https://github.com/M1Vj/vsuee-dark-mode
// @match        https://elearning.vsu.edu.ph/*
// @match        http://elearning.vsu.edu.ph/*
// @run-at       document-start
// @grant        GM_registerMenuCommand
// ==/UserScript==

(function () {
  'use strict';

  const STORAGE_KEY = 'vsuee_dark_mode_enabled';
  const STYLE_ID = 'vsuee-custom-dark-mode';
  const DARK_CSS = `
/* ==========================================================================
     1. Design Tokens & Root Overrides
     ========================================================================== */
  :root {
    color-scheme: dark;

    /* Surface elevation ladder */
    --vsu-bg: #0e1216;
    --vsu-surface: #151b22;
    --vsu-surface-2: #1c242d;
    --vsu-surface-3: #242e3a;
    --vsu-surface-hover: #2c3847;

    /* Borders */
    --vsu-border: #2a3441;
    --vsu-border-strong: #394758;

    /* Typography */
    --vsu-text: #e6edf3;
    --vsu-text-secondary: #bcc8d4;
    --vsu-text-muted: #93a1b0;

    /* VSU Brand Accents tuned for dark surfaces */
    --vsu-green-header: #0d2616;
    --vsu-green-deep: #153a22;
    --vsu-green-mid: #235c36;
    --vsu-green-accent: #78d689;
    --vsu-green-accent-hover: #a0e8ad;
    --vsu-gold: #eab938;
    --vsu-gold-hover: #f5ca52;
    --vsu-gold-text: #101518;

    /* Semantic dark-mode tints */
    --vsu-success-bg: #122b1b;
    --vsu-success-border: #245c36;
    --vsu-success-text: #7ee29a;

    --vsu-info-bg: #112436;
    --vsu-info-border: #204c73;
    --vsu-info-text: #79c0ff;

    --vsu-warning-bg: #2e2410;
    --vsu-warning-border: #6b5017;
    --vsu-warning-text: #f2cc60;

    --vsu-danger-bg: #311519;
    --vsu-danger-border: #78262e;
    --vsu-danger-text: #ff8b85;

    /* Override Moodle / Bootstrap 4 root variables */
    --white: #151b22;
    --light: #1c242d;
    --gray: #93a1b0;
    --gray-dark: #e6edf3;
    --dark: #e6edf3;
    --primary: #78d689;
    --secondary: #eab938;
    --success: #56d364;
    --info: #79c0ff;
    --warning: #f2cc60;
    --danger: #ff7b72;
  }

  /* ==========================================================================
     2. Base Document, Typography & Scrollbars
     ========================================================================== */
  html:root,
  html:root body {
    background-color: var(--vsu-bg) !important;
    color: var(--vsu-text) !important;
  }

  html:root h1, html:root h2, html:root h3, html:root h4, html:root h5, html:root h6,
  html:root .h1, html:root .h2, html:root .h3, html:root .h4, html:root .h5, html:root .h6 {
    color: #eef5f0 !important;
  }

  html:root p,
  html:root li,
  html:root dd,
  html:root dt,
  html:root label,
  html:root legend,
  html:root .userprofile .userprofilebox .descriptionbox .description p {
    color: var(--vsu-text-secondary) !important;
  }

  html:root a {
    color: var(--vsu-green-accent) !important;
  }

  html:root a:hover,
  html:root a:focus {
    color: var(--vsu-green-accent-hover) !important;
  }

  html:root hr {
    border-color: var(--vsu-border) !important;
  }

  html:root code,
  html:root kbd,
  html:root pre,
  html:root samp {
    background-color: var(--vsu-surface-2) !important;
    color: #c9e8ff !important;
    border-color: var(--vsu-border) !important;
  }

  html:root pre {
    padding: 0.75rem 1rem;
    border: 1px solid var(--vsu-border) !important;
    border-radius: 6px;
  }

  html:root blockquote {
    background-color: var(--vsu-surface-2) !important;
    border-left: 4px solid var(--vsu-green-mid) !important;
    color: var(--vsu-text-secondary) !important;
    padding: 0.75rem 1rem;
  }

  html:root i.icon,
  html:root .icon {
    color: #9ecfa8 !important;
  }

  html:root .btn-primary i.icon,
  html:root .btn-primary .icon,
  html:root a.btn-primary i.icon {
    color: var(--vsu-gold-text) !important;
  }

  /* Custom dark scrollbars (overrides Academi's #f8f9fa track) */
  * {
    scrollbar-color: #3a4756 #12171d;
  }

  html:root #page.drawers,
  html:root .drawercontent {
    scrollbar-color: #3a4756 #12171d !important;
  }

  html:root #page.drawers::-webkit-scrollbar-track,
  html:root .drawercontent::-webkit-scrollbar-track,
  html:root .reportbuilder-sidebar-menu-cards::-webkit-scrollbar-track,
  html:root .popover-process-monitor .process-list::-webkit-scrollbar-track,
  ::-webkit-scrollbar-track {
    background: #12171d !important;
  }

  html:root #page.drawers::-webkit-scrollbar-thumb,
  html:root .drawercontent::-webkit-scrollbar-thumb,
  ::-webkit-scrollbar-thumb {
    background-color: #3a4756 !important;
    border: 3px solid #12171d !important;
    border-radius: 20px;
  }

  html:root #page.drawers::-webkit-scrollbar-thumb:hover,
  html:root .drawercontent::-webkit-scrollbar-thumb:hover,
  ::-webkit-scrollbar-thumb:hover {
    background-color: #516275 !important;
  }

  /* ==========================================================================
     3. Bootstrap Utility Overrides (strictly higher specificity than academi-all.css)
     ========================================================================== */
  html:root .bg-white,
  html:root .bg-light,
  html:root .bg-faded,
  html:root .jumbotron {
    background-color: var(--vsu-surface-2) !important;
  }

  html:root a.bg-light:hover,
  html:root a.bg-light:focus,
  html:root button.bg-light:hover,
  html:root button.bg-light:focus {
    background-color: var(--vsu-surface-hover) !important;
  }

  html:root .bg-secondary {
    background-color: var(--vsu-surface-3) !important;
    color: var(--vsu-text) !important;
  }

  html:root .bg-dark {
    background-color: #0b0f13 !important;
  }

  html:root .text-dark,
  html:root a.text-dark,
  html:root .text-body,
  html:root .text-black,
  html:root .text-black-50 {
    color: var(--vsu-text) !important;
  }

  html:root a.text-dark:hover,
  html:root a.text-dark:focus {
    color: var(--vsu-green-accent) !important;
  }

  html:root .text-muted,
  html:root .dimmed_text,
  html:root .dimmed,
  html:root .dimmed a {
    color: var(--vsu-text-muted) !important;
  }

  html:root .text-primary {
    color: var(--vsu-green-accent) !important;
  }

  html:root .text-success,
  html:root #attemptsform .icon.text-success,
  html:root .formulation .answer .icon.text-success {
    color: var(--vsu-success-text) !important;
  }

  html:root .text-info {
    color: var(--vsu-info-text) !important;
  }

  html:root .text-warning,
  html:root #attemptsform .icon.text-warning,
  html:root .formulation .answer .icon.text-warning {
    color: var(--vsu-warning-text) !important;
  }

  html:root .text-danger,
  html:root #attemptsform .icon.text-danger,
  html:root .formulation .answer .icon.text-danger {
    color: var(--vsu-danger-text) !important;
  }

  html:root .border,
  html:root .border-top,
  html:root .border-right,
  html:root .border-end,
  html:root .border-bottom,
  html:root .border-left,
  html:root .border-start,
  html:root .border-light,
  html:root .border-white,
  html:root .border-dark {
    border-color: var(--vsu-border) !important;
  }

  /* ==========================================================================
     4. Top Header Bar, Main Navbar & Secondary Navigation
     ========================================================================== */
  html:root #header {
    background: var(--vsu-green-header) !important;
    border-bottom: 1px solid #1f442a !important;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.35) !important;
  }

  html:root #header .nav.navbar-nav .nav-link,
  html:root #header .navbar-nav a.nav-link,
  html:root #header .nav.navbar-nav span,
  html:root #header .nav.navbar-nav span a,
  html:root #header .usermenu .moodle-actionmenu .toggle-display .userbutton .usertext,
  html:root #header .popover-region .popover-region-toggle.nav-link .icon:before,
  html:root #header .nav.navbar-nav .search-input-wrapper > div i.icon,
  html:root #header .editmode-switch-form .input-group label {
    color: #e6f4ea !important;
  }

  html:root #header .navbar-nav a.nav-link:hover,
  html:root #header .navbar-nav a.nav-link:focus,
  html:root #header .nav.navbar-nav .nav-link:hover,
  html:root #header .nav.navbar-nav .nav-link:focus {
    background: rgba(120, 214, 137, 0.16) !important;
    border-bottom-color: var(--vsu-green-accent) !important;
    color: #ffffff !important;
  }

  html:root #header .usermenu .moodle-actionmenu .toggle-display .userbutton .avatars {
    background: var(--vsu-surface-2) !important;
    border-color: var(--vsu-green-mid) !important;
  }

  html:root #header .nav.navbar-nav span.userinitials,
  html:root .userinitials,
  html:root .userloggedinas .usermenu .userbutton .avatars .avatar.current .userinitials.size-35 {
    background-color: var(--vsu-green-deep) !important;
    color: #e6f4ea !important;
    border: 1px solid var(--vsu-green-accent) !important;
  }

  html:root #header.navbar.fixed-top #usernavigation .nav-link .count-container {
    background: #d93f34 !important;
    color: #ffffff !important;
  }

  /* Dark-mode Edit Mode switch in top bar */
  html:root #header .editmode-switch-form .custom-control .custom-control-input ~ .custom-control-label:before {
    background-color: var(--vsu-surface-2) !important;
    border-color: var(--vsu-green-mid) !important;
  }

  html:root #header .editmode-switch-form .custom-control .custom-control-input:checked ~ .custom-control-label:before {
    background-color: var(--vsu-green-mid) !important;
    border-color: var(--vsu-green-accent) !important;
  }

  html:root #header .editmode-switch-form .custom-control.custom-switch .custom-control-label:after {
    background-color: var(--vsu-green-accent) !important;
  }

  html:root #header .editmode-switch-form .custom-control.custom-switch .custom-control-input:checked ~ .custom-control-label:after {
    background-color: #ffffff !important;
  }

  /* Main Academi logo + primary nav strip */
  html:root .header-main {
    background: var(--vsu-surface) !important;
    border-bottom: 1px solid var(--vsu-border) !important;
  }

  html:root .header-main .navbar,
  html:root .header-main .navbar.navbar-light,
  html:root .header-main .navbar.bg-faded {
    background: transparent !important;
  }

  /* Keep VSUEE logo crisp & legible without harsh glare */
  html:root .header-main .navbar-brand img,
  html:root body#page-login-index .navbar .navbar-brand img {
    background: rgba(236, 243, 238, 0.94);
    padding: 3px 8px;
    border-radius: 7px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.35);
  }

  html:root body#page-login-index .navbar .navbar-brand img {
    max-height: 54px !important;
  }

  html:root .header-main .navbar.navbar-light .primary-navigation .navigation .nav-link,
  html:root .header-main .navbar-toggleable-md a.nav-item.nav-link,
  html:root .header-main .infoarea .nav-item a.nav-link,
  html:root .header-main .infoarea span {
    color: var(--vsu-text) !important;
  }

  html:root .header-main .navbar.navbar-light .primary-navigation .navigation .nav-link:hover,
  html:root .header-main .navbar.navbar-light .primary-navigation .navigation .nav-link:focus,
  html:root .header-main .navbar.navbar-light .primary-navigation .navigation .nav-link.active {
    color: var(--vsu-green-accent) !important;
    background: rgba(120, 214, 137, 0.12) !important;
    border-color: var(--vsu-green-accent) !important;
  }

  html:root .header-main .infoarea span i {
    color: var(--vsu-gold) !important;
  }

  /* Secondary Navigation, Tertiary Navigation & Moremenu Tabs */
  html:root .secondary-navigation,
  html:root .secondary-navigation .navigation,
  html:root .moremenu .nav-tabs,
  html:root .path-admin-reportbuilder.pagelayout-popup .dynamictabs .nav-tabs {
    background-color: var(--vsu-surface) !important;
    border-bottom: 1px solid var(--vsu-border) !important;
  }

  html:root .tertiary-navigation .navitem-divider {
    background-color: var(--vsu-border) !important;
  }

  html:root .tertiary-navigation.full-width-bottom-border {
    border-bottom-color: var(--vsu-border) !important;
  }

  html:root .tertiary-navigation .navitem .dropdown .dropdown-toggle,
  html:root .tertiary-navigation .navitem .extrafilters .dropdown-toggle,
  html:root .tertiary-navigation .navitem .dropdown-toggle,
  html:root .tertiary-navigation .navitem .btn {
    color: var(--vsu-text) !important;
    background-color: var(--vsu-surface-2) !important;
    border-color: var(--vsu-border-strong) !important;
  }

  html:root .tertiary-navigation .navitem .dropdown .dropdown-toggle:hover,
  html:root .tertiary-navigation .navitem .extrafilters .dropdown-toggle:hover,
  html:root .tertiary-navigation .navitem .dropdown-toggle:hover,
  html:root .tertiary-navigation .navitem .btn:hover {
    color: #ffffff !important;
    background-color: var(--vsu-surface-hover) !important;
    border-color: var(--vsu-green-accent) !important;
  }

  html:root .secondary-navigation .moremenu.navigation .nav-tabs .nav-item,
  html:root .moremenu .nav.nav-tabs .nav-item .nav-link {
    background-color: var(--vsu-surface-2) !important;
    border-color: var(--vsu-border) !important;
    color: var(--vsu-text-secondary) !important;
  }

  html:root .moremenu .nav.nav-tabs .nav-link:hover,
  html:root .moremenu .nav.nav-tabs .nav-link:focus,
  html:root .moremenu .nav.nav-tabs .nav-link.active,
  html:root .moremenu .nav-link:hover,
  html:root .moremenu .nav-link:focus,
  html:root .moremenu .nav-link.active,
  html:root .moremenu .nav-link.active:hover,
  html:root .moremenu .nav-link.active:focus {
    background-color: var(--vsu-green-deep) !important;
    border-color: var(--vsu-green-accent) !important;
    color: #ffffff !important;
  }

  html:root .moremenu .dropdown-item[aria-current="true"],
  html:root .moremenu .dropdown-item.active,
  html:root .moremenu .dropdown-item[aria-current="true"]:hover,
  html:root .moremenu .dropdown-item.active:hover,
  html:root .header-main .navbar.navbar-light .primary-navigation .navigation .dropdownmoremenu.show .dropdown-item.active:hover {
    background-color: var(--vsu-green-deep) !important;
    color: #ffffff !important;
  }

  html:root .nav-tabs {
    border-bottom-color: var(--vsu-border) !important;
  }

  html:root .nav-tabs .nav-link {
    color: var(--vsu-text-secondary) !important;
  }

  html:root .nav-tabs .nav-link:hover {
    border-color: var(--vsu-border) !important;
    color: var(--vsu-text) !important;
  }

  html:root .nav-tabs .nav-link.active,
  html:root .nav-tabs .nav-item.show .nav-link {
    background-color: var(--vsu-surface-2) !important;
    border-color: var(--vsu-border) var(--vsu-border) var(--vsu-surface-2) !important;
    color: var(--vsu-green-accent) !important;
  }

  html:root .nav-pills .nav-link {
    color: var(--vsu-text-secondary) !important;
  }

  html:root .nav-pills .nav-link.active,
  html:root .block_myoverview .content-centred .nav.nav-pills .nav-item .nav-link.active {
    background-color: var(--vsu-green-deep) !important;
    color: #ffffff !important;
    border: 1px solid var(--vsu-green-mid) !important;
  }

  /* ==========================================================================
     5. Page Shell, Breadcrumbs & Drawers (Course Index + Blocks + AI Drawer)
     ========================================================================== */
  html:root #page-wrapper,
  html:root #page,
  html:root #page.drawers,
  html:root #page-content,
  html:root #region-main-box,
  html:root #region-main {
    background-color: var(--vsu-bg) !important;
    color: var(--vsu-text) !important;
  }

  html:root #page.drawers .main-inner,
  html:root #topofscroll.main-inner {
    background-color: var(--vsu-surface) !important;
    border: 1px solid var(--vsu-border) !important;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.25) !important;
  }

  html:root #page-header,
  html:root #page-header .page-context-header {
    background-color: transparent !important;
    color: var(--vsu-text) !important;
  }

  /* Breadcrumbs (including Academi's CSS chevron arrow) */
  html:root .breadcrumb {
    background: transparent !important;
  }

  html:root .breadcrumb > li,
  html:root .breadcrumb .breadcrumb-item {
    background-color: var(--vsu-surface-2) !important;
    color: var(--vsu-text-secondary) !important;
    border: 1px solid var(--vsu-border) !important;
  }

  html:root .breadcrumb > li a,
  html:root .breadcrumb .breadcrumb-item a {
    color: var(--vsu-text-secondary) !important;
  }

  html:root .breadcrumb > li a:hover,
  html:root .breadcrumb .breadcrumb-item a:hover {
    color: var(--vsu-green-accent) !important;
  }

  html:root .breadcrumb .breadcrumb-item:last-child {
    background-color: var(--vsu-green-deep) !important;
    border-color: var(--vsu-green-mid) !important;
    color: #ffffff !important;
  }

  html:root .breadcrumb .breadcrumb-item:last-child:after {
    border-left-color: var(--vsu-green-deep) !important;
  }

  /* Left, Right & AI Drawers */
  html:root .drawer,
  html:root .drawer-md,
  html:root .drawer-sm,
  html:root .drawer-left,
  html:root .drawer-right,
  html:root .drawerheader,
  html:root .drawercontent,
  html:root .ai-drawer {
    background-color: var(--vsu-surface) !important;
    color: var(--vsu-text) !important;
    border-color: var(--vsu-border) !important;
  }

  html:root .drawer-left {
    border-right: 1px solid var(--vsu-border) !important;
  }

  html:root .drawer-right {
    border-left: 1px solid var(--vsu-border) !important;
  }

  html:root .main-inner .drawer-left-toggle button,
  html:root .main-inner .drawer-left-toggle button.btn:not(:disabled):not(.disabled),
  html:root .main-inner .drawer-right-toggle button,
  html:root .main-inner .drawer-right-toggle button.btn:not(:disabled):not(.disabled),
  html:root .drawer-toggles .drawer-toggler .btn {
    background-color: var(--vsu-surface-2) !important;
    border: 1px solid var(--vsu-border-strong) !important;
    color: var(--vsu-green-accent) !important;
  }

  html:root .main-inner .drawer-toggles .drawer-toggler button:hover,
  html:root .main-inner .drawer-toggles .drawer-toggler button:focus,
  html:root .drawer-toggles .drawer-toggler .btn:hover {
    background-color: var(--vsu-green-deep) !important;
    border-color: var(--vsu-green-accent) !important;
    color: #ffffff !important;
  }

  html:root .main-inner .drawer-toggles .drawer-toggler button .icon {
    color: inherit !important;
  }

  /* Course Index inside left drawer */
  html:root .courseindex .courseindex-item,
  html:root .courseindex .courseindex-item .courseindex-link,
  html:root .courseindex .courseindex-item .courseindex-chevron {
    color: var(--vsu-text-secondary) !important;
  }

  html:root .courseindex .courseindex-item:hover,
  html:root .courseindex .courseindex-item:focus,
  html:root .courseindex .courseindex-item:hover .courseindex-link {
    background-color: var(--vsu-surface-2) !important;
    color: #ffffff !important;
  }

  html:root .courseindex .courseindex-item.pageitem,
  html:root .courseindex .courseindex-item.active {
    background-color: var(--vsu-green-deep) !important;
    border-color: var(--vsu-green-mid) !important;
    color: #ffffff !important;
  }

  html:root .courseindex .courseindex-item.pageitem a,
  html:root .courseindex .courseindex-item.active a {
    color: #ffffff !important;
  }

  /* ==========================================================================
     6. Dashboard, My Courses, Blocks & Course Cards
     ========================================================================== */
  html:root .block,
  html:root #page.drawers .block_myoverview {
    background-color: var(--vsu-surface) !important;
    border: 1px solid var(--vsu-border) !important;
    border-radius: 8px !important;
    color: var(--vsu-text) !important;
  }

  html:root .block .header h2,
  html:root .block .card-title {
    color: var(--vsu-gold) !important;
  }

  html:root .block .card-body .content:not(.activityiconcontainer) {
    background-color: var(--vsu-surface) !important;
    border-top-color: var(--vsu-border) !important;
  }

  html:root .page-mycourses .block_myoverview .block-cards {
    border-top-color: var(--vsu-border) !important;
  }

  html:root .card,
  html:root .course-card,
  html:root .theme-card,
  html:root .dashboard-card {
    background-color: var(--vsu-surface-2) !important;
    border: 1px solid var(--vsu-border) !important;
    border-radius: 8px !important;
    color: var(--vsu-text) !important;
  }

  html:root .card.course-card:hover,
  html:root .card.theme-card:hover,
  html:root .dashboard-card:hover {
    border-color: var(--vsu-green-mid) !important;
  }

  html:root .card-header,
  html:root .card-footer,
  html:root .card-footer.bg-white,
  html:root .course-card .card-footer,
  html:root .dashboard-card .card-footer,
  html:root .dashboard-card-footer {
    background-color: var(--vsu-surface-2) !important;
    border-top-color: var(--vsu-border) !important;
    color: var(--vsu-text) !important;
  }

  html:root .card-header {
    background-color: var(--vsu-surface-3) !important;
  }

  html:root .card-body {
    background-color: transparent !important;
    color: var(--vsu-text) !important;
  }

  /* Course card title, category subtitle, 3-dot menu button & progress text */
  html:root .course-card .coursename,
  html:root .course-card a.coursename,
  html:root .theme-card .coursename,
  html:root .theme-card a.coursename,
  html:root .dashboard-card .coursename,
  html:root .dashboard-card a.coursename {
    color: var(--vsu-text) !important;
  }

  html:root .course-card a.coursename:hover,
  html:root .theme-card a.coursename:hover,
  html:root .dashboard-card a.coursename:hover {
    color: var(--vsu-green-accent) !important;
  }

  html:root .block .block-cards span.categoryname,
  html:root .block .block-cards .text-muted,
  html:root .block .block-cards .progress-text,
  html:root .block_recentlyaccesseditems a.card small {
    color: var(--vsu-text-muted) !important;
  }

  html:root .block .block-cards .btn-link,
  html:root .course-card .coursemenubtn,
  html:root .dashboard-card .coursemenubtn,
  html:root #page.drawers div[role="main"] .card-grid .theme-card .card-body button,
  html:root .block .block-cards .btn.btn-link.btn-icon {
    background-color: transparent !important;
    border-color: transparent !important;
    color: var(--vsu-text-secondary) !important;
  }

  html:root .course-card .coursemenubtn:hover,
  html:root .dashboard-card .coursemenubtn:hover,
  html:root .block .block-cards .btn.btn-link.btn-icon:hover {
    background-color: var(--vsu-surface-3) !important;
    color: #ffffff !important;
  }

  html:root .block .block-cards .course-summaryitem,
  html:root .course-listitem {
    background-color: var(--vsu-surface-2) !important;
    border-color: var(--vsu-border) !important;
  }

  /* Override VSUEE's translucent yellow list-group-item */
  html:root .list-group-item {
    background-color: var(--vsu-surface-2) !important;
    border: 1px solid var(--vsu-border) !important;
    color: var(--vsu-text) !important;
  }

  html:root .list-group-item-action:hover,
  html:root .list-group-item-action:focus {
    background-color: var(--vsu-surface-3) !important;
    color: #ffffff !important;
  }

  html:root .list-group-item.active {
    background-color: var(--vsu-green-deep) !important;
    border-color: var(--vsu-green-accent) !important;
    color: #ffffff !important;
  }

  /* Progress Bars */
  html:root .progress,
  html:root #region-main .block-myoverview .progress {
    background-color: var(--vsu-surface-3) !important;
    border: 1px solid var(--vsu-border) !important;
  }

  html:root .progress-bar,
  html:root #region-main .block-myoverview .progress .progress-bar {
    background-color: var(--vsu-green-accent) !important;
    color: var(--vsu-gold-text) !important;
  }

  /* Timeline & My Overview filter controls */
  html:root .block_timeline .paged-content-page-container,
  html:root .block .card-body .content .block-timeline .no-gutters .dropdown-toggle,
  html:root .block .card-body .content .block-timeline .g-0 .dropdown-toggle,
  html:root .block_myoverview .whitebutton .btn-secondary {
    background-color: var(--vsu-surface-2) !important;
    border-color: var(--vsu-border-strong) !important;
    color: var(--vsu-text) !important;
  }

  html:root .block_timeline .event-list-item,
  html:root .event-list-container .list-group-item {
    background-color: var(--vsu-surface-2) !important;
    border-color: var(--vsu-border) !important;
  }

  /* ==========================================================================
     7. Course View, Activity Headers, Sections & Activity Items
     ========================================================================== */
  /* Moodle 4.5 Activity Header Banner (Assignments, Forums, Quizzes, Pages, etc.) */
  html:root .activity-header,
  html:root .path-mod .activity-header,
  html:root .path-mod .activity-header:not(:empty) {
    background-color: var(--vsu-surface-2) !important;
    border: 1px solid var(--vsu-border) !important;
    color: var(--vsu-text) !important;
    border-radius: 8px !important;
  }

  html:root .path-mod .activity-information .activity-dates,
  html:root .path-mod .activity-information .completion-info {
    border-bottom-color: var(--vsu-border) !important;
    color: var(--vsu-text-secondary) !important;
  }

  html:root .path-mod .activity-header .activity-description,
  html:root .path-mod .activity-header .box {
    background-color: transparent !important;
    color: var(--vsu-text-secondary) !important;
  }

  /* File trees (YUI treeview used inside Assignments & Folders) */
  html:root .ygtvtable,
  html:root .ygtvrow,
  html:root .ygtvcell,
  html:root .ygtvcontent {
    background-color: transparent !important;
    color: var(--vsu-text) !important;
  }

  html:root .course-content ul.topics li.section,
  html:root .course-content ul.weeks li.section,
  html:root .course-section .section-item {
    background-color: var(--vsu-surface) !important;
    border-color: var(--vsu-border) !important;
  }

  /* Override Academi's light sky-blue topic summary box */
  html:root .course-content .topics .section .summary .no-overflow {
    background-color: var(--vsu-surface-2) !important;
    border-color: var(--vsu-border) !important;
    color: var(--vsu-text-secondary) !important;
  }

  html:root .course-section.hidden .section-item,
  html:root .course-section.orphaned .section-item,
  html:root .activity-item.hiddenactivity {
    background-color: #12171d !important;
    border-color: var(--vsu-border) !important;
  }

  html:root .divider .divider-content,
  html:root .section.hidden .divider .divider-content {
    background: linear-gradient(transparent 40%, var(--vsu-surface) 40%, var(--vsu-surface) 60%, transparent 60%) !important;
  }

  html:root .course-section .sectionname,
  html:root .course-section .sectionname > a {
    color: #eef5f0 !important;
  }

  html:root .course-section .sectionname > a:hover {
    color: var(--vsu-green-accent) !important;
  }

  html:root .btn.btn-icon.icons-collapse-expand {
    background-color: var(--vsu-surface-3) !important;
    color: var(--vsu-green-accent) !important;
  }

  html:root .activity-item,
  html:root .activity-item:not(.activityinline) {
    background-color: var(--vsu-surface-2) !important;
    border: 1px solid var(--vsu-border) !important;
    border-radius: 8px !important;
  }

  html:root .activity-item:hover {
    border-color: var(--vsu-border-strong) !important;
  }

  html:root .activity-item .activity-altcontent.activity-description {
    border-top-color: var(--vsu-border) !important;
  }

  html:root .activity-item .activity-dates,
  html:root .activity-item .description,
  html:root .course-description-item {
    background-color: var(--vsu-surface-3) !important;
    color: var(--vsu-text-secondary) !important;
    border-radius: 6px;
  }

  html:root .course-section .availabilityinfo,
  html:root .activity-item .availabilityinfo {
    background-color: var(--vsu-surface-3) !important;
    color: var(--vsu-text-secondary) !important;
    border: 1px solid var(--vsu-border) !important;
  }

  html:root .activity-item .activity-completion button.btn,
  html:root .activity-item .activity-completion a[role="button"].btn {
    background-color: var(--vsu-surface-3) !important;
    border-color: var(--vsu-border-strong) !important;
    color: var(--vsu-text) !important;
  }

  html:root .activity-item .activity-completion button.btn:hover,
  html:root .activity-item .activity-completion a[role="button"].btn:hover {
    background-color: var(--vsu-green-deep) !important;
    border-color: var(--vsu-green-accent) !important;
    color: #ffffff !important;
  }

  html:root .activity-item .activity-completion button.btn-success {
    background-color: var(--vsu-success-bg) !important;
    border-color: var(--vsu-success-border) !important;
    color: var(--vsu-success-text) !important;
  }

  html:root .path-mod .automatic-completion-conditions .badge.badge-light {
    background-color: var(--vsu-surface-3) !important;
    color: var(--vsu-text) !important;
    border: 1px solid var(--vsu-border-strong) !important;
  }

  /* Keep Moodle activity icon containers readable & crisp */
  html:root .activityiconcontainer {
    background-color: var(--vsu-surface-3) !important;
    border: 1px solid var(--vsu-border) !important;
  }

  html:root .activityiconcontainer.assessment,
  html:root .activityiconcontainer.collaboration,
  html:root .activityiconcontainer.communication,
  html:root .activityiconcontainer.content,
  html:root .activityiconcontainer.administration,
  html:root .activityiconcontainer.interactivecontent {
    background-color: #1f2833 !important;
  }

  /* ==========================================================================
     8. Quizzes, CodeRunner, Assignments, Workshops, Forums, Books & Grades
     ========================================================================== */
  html:root .que .info {
    background-color: var(--vsu-surface-2) !important;
    border: 1px solid var(--vsu-border) !important;
    color: var(--vsu-text) !important;
  }

  html:root .que .formulation {
    background-color: #14222c !important;
    border: 1px solid #26485e !important;
    color: var(--vsu-text) !important;
    border-radius: 6px;
  }

  html:root .que .outcome,
  html:root .que .comment,
  html:root .que .history {
    background-color: var(--vsu-warning-bg) !important;
    border: 1px solid var(--vsu-warning-border) !important;
    color: var(--vsu-warning-text) !important;
  }

  html:root .que .specificfeedback,
  html:root .que .rightanswer {
    color: var(--vsu-text) !important;
  }

  html:root .que .correct {
    background-color: var(--vsu-success-bg) !important;
    color: var(--vsu-success-text) !important;
  }

  html:root .que .incorrect {
    background-color: var(--vsu-danger-bg) !important;
    color: var(--vsu-danger-text) !important;
  }

  html:root .que .partiallycorrect {
    background-color: var(--vsu-warning-bg) !important;
    color: var(--vsu-warning-text) !important;
  }

  /* Quiz Review Summary, Timer & Navigation Tiles */
  html:root table.quizreviewsummary th.cell {
    background-color: var(--vsu-surface-3) !important;
    color: var(--vsu-text) !important;
  }

  html:root table.quizreviewsummary td.cell {
    background-color: var(--vsu-surface-2) !important;
    color: var(--vsu-text) !important;
  }

  html:root #quiz-timer-wrapper #quiz-timer {
    background-color: var(--vsu-surface-2) !important;
    border-color: var(--vsu-danger-border) !important;
    color: var(--vsu-danger-text) !important;
  }

  html:root .path-mod-quiz #mod_quiz_navblock .qnbutton,
  html:root .path-mod-quiz #mod_quiz_navblock span.qnbutton,
  html:root .path-mod-quiz .qnbutton {
    background-color: var(--vsu-surface-2) !important;
    border: 1px solid var(--vsu-border-strong) !important;
    color: var(--vsu-text) !important;
  }

  html:root .path-mod-quiz #mod_quiz_navblock .qnbutton .trafficlight,
  html:root .path-mod-quiz .qnbutton .trafficlight,
  html:root .path-mod-quiz #mod_quiz_navblock .qnbutton.notyetanswered .trafficlight {
    background-color: var(--vsu-surface-3) !important;
  }

  html:root .path-mod-quiz .qnbutton.answersaved .trafficlight,
  html:root .path-mod-quiz .qnbutton.complete .trafficlight,
  html:root .path-mod-quiz #mod_quiz_navblock .qnbutton.correct,
  html:root .path-mod-quiz #mod_quiz_navblock .qnbutton.correct .trafficlight {
    background-color: var(--vsu-success-bg) !important;
    color: var(--vsu-success-text) !important;
  }

  html:root .path-mod-quiz .qnbutton.notanswered,
  html:root .path-mod-quiz .qnbutton.incorrect,
  html:root .path-mod-quiz #mod_quiz_navblock .qnbutton.incorrect,
  html:root .path-mod-quiz #mod_quiz_navblock .qnbutton.incorrect .trafficlight {
    background-color: var(--vsu-danger-bg) !important;
    color: var(--vsu-danger-text) !important;
  }

  html:root .path-mod-quiz .qnbutton.partiallycorrect,
  html:root .path-mod-quiz #mod_quiz_navblock .qnbutton.partiallycorrect,
  html:root .path-mod-quiz #mod_quiz_navblock .qnbutton.partiallycorrect .trafficlight {
    background-color: var(--vsu-warning-bg) !important;
    color: var(--vsu-warning-text) !important;
  }

  html:root .path-mod-quiz .qnbutton.thispage .thispageholder {
    border-color: var(--vsu-gold) !important;
  }

  html:root .path-mod-quiz .gradedattempt,
  html:root .path-mod-quiz table tbody tr.gradedattempt > td,
  html:root .path-mod-quiz table tbody tr.gradedattempt > td.sticky-column {
    background-color: var(--vsu-info-bg) !important;
    border-color: var(--vsu-info-border) !important;
  }

  html:root .path-mod-quiz .generaltable tbody tr:not(.gradedattempt):nth-of-type(odd) > td.sticky-column {
    background-color: var(--vsu-surface-2) !important;
  }

  html:root .path-mod-quiz .generaltable tbody tr:not(.gradedattempt):nth-of-type(even) > td.sticky-column {
    background-color: var(--vsu-surface) !important;
  }

  html:root .path-mod-quiz .generaltable tbody tr:not(.gradedattempt):hover > td.sticky-column {
    background-color: var(--vsu-surface-hover) !important;
  }

  /* CodeRunner programming quiz tables */
  html:root .que.coderunner div.coderunner-test-results,
  html:root .que.coderunner div.coderunner-test-results.good.precheck,
  html:root .que.coderunner table.coderunner-test-results {
    background: var(--vsu-surface-2) !important;
    color: var(--vsu-text) !important;
    border-color: var(--vsu-border) !important;
  }

  html:root .que.coderunner table.coderunner-test-results td,
  html:root .que.coderunner table.coderunner-test-results th {
    background-color: var(--vsu-surface-2) !important;
    color: var(--vsu-text) !important;
  }

  html:root .que.coderunner tr.r1 td {
    background-color: var(--vsu-surface) !important;
  }

  /* Tables & Gradebooks (placed BEFORE assignment status cells so status cells win) */
  html:root table,
  html:root .table,
  html:root .generaltable,
  html:root .user-grade,
  html:root .path-grade-report-user .user-report-container,
  html:root .grade-report-user .user-report-container,
  html:root .path-grade-report-singleview div.reporttable,
  html:root .path-grade-edit-tree .gradetree-wrapper {
    background-color: var(--vsu-surface) !important;
    color: var(--vsu-text) !important;
    border-color: var(--vsu-border) !important;
  }

  html:root .generaltable thead tr th,
  html:root .table thead th,
  html:root .user-grade thead th,
  html:root .path-grade-report-user .user-grade thead th,
  html:root .grade-report-user .user-grade thead th,
  html:root .path-mod-assign .gradingtable thead th {
    background-color: var(--vsu-green-header) !important;
    color: #eef5f0 !important;
    border-color: var(--vsu-border-strong) !important;
  }

  html:root .table td,
  html:root .table th,
  html:root .generaltable td,
  html:root .generaltable th,
  html:root .user-grade td,
  html:root .user-grade th,
  html:root .path-grade-report-user .user-grade td,
  html:root .grade-report-user .user-grade td,
  html:root .path-grade-report-user .user-grade td.item,
  html:root .grade-report-user .user-grade td.item,
  html:root .path-grade-report-grader .gradeparent tr .cell,
  html:root .path-grade-report-grader .gradeparent .floater .cell,
  html:root .path-grade-edit-tree .gradetree-wrapper .setup-grades.generaltable tr td,
  html:root .path-grade-edit-tree .gradetree-wrapper .setup-grades.generaltable tr th,
  html:root .path-grade-edit-tree .gradetree-wrapper .setup-grades.generaltable tr.item td {
    border-color: var(--vsu-border) !important;
    color: var(--vsu-text) !important;
  }

  html:root .table-striped tbody tr:nth-of-type(odd),
  html:root .generaltable tbody tr:nth-of-type(odd),
  html:root .user-grade tbody tr.odd,
  html:root .user-grade tr.levelodd,
  html:root .path-grade-report-user .user-grade tbody tr,
  html:root .grade-report-user .user-grade tbody tr,
  html:root .path-grade-report-user .user-grade td.item,
  html:root .grade-report-user .user-grade td.item,
  html:root .path-grade-report-user .user-grade th.column-itemname,
  html:root .grade-report-user .user-grade th.column-itemname,
  html:root .path-grade-report-user .user-grade th.column-itemname:not(.header,.category,.baggt,.baggb),
  html:root .grade-report-user .user-grade th.column-itemname:not(.header,.category,.baggt,.baggb),
  html:root .path-grade-report-grader .gradeparent tr .cell,
  html:root .path-grade-edit-tree .gradetree-wrapper .setup-grades.generaltable tr.item td {
    background-color: var(--vsu-surface-2) !important;
  }

  html:root .table-striped tbody tr:nth-of-type(even),
  html:root .generaltable tbody tr:nth-of-type(even),
  html:root .user-grade tbody tr.even,
  html:root .user-grade tr.leveleven,
  html:root .path-mod-assign .gradingtable tr.unselectedrow td {
    background-color: var(--vsu-surface) !important;
  }

  html:root .table-hover tbody tr:hover,
  html:root .generaltable tbody tr:hover,
  html:root .path-grade-report-user .user-grade tbody tr:hover,
  html:root .grade-report-user .user-grade tbody tr:hover,
  html:root .path-mod-feedback table.analysis tr:hover,
  html:root .reportbuilder-report[data-report-type="0"]:not([data-editing]):not([data-force-table]) table.reportbuilder-table tr,
  html:root .reportbuilder-report[data-report-type="0"]:not([data-editing])[data-force-card] table.reportbuilder-table tr {
    background-color: var(--vsu-surface-2) !important;
  }

  html:root .reportbuilder-report[data-report-type="0"]:not([data-editing]):not([data-force-table]) table.reportbuilder-table tr:hover,
  html:root .reportbuilder-report[data-report-type="0"]:not([data-editing])[data-force-card] table.reportbuilder-table tr:hover,
  html:root table tbody tr:hover > td:not(.submissionstatussubmitted):not(.submissiongraded):not(.earlysubmission):not(.latesubmission):not(.overdue),
  html:root table tbody tr:hover > th {
    background-color: var(--vsu-surface-hover) !important;
  }

  html:root .user-grade td.category,
  html:root .user-grade th.category,
  html:root .path-grade-report-user .user-grade th.category,
  html:root .grade-report-user .user-grade th.category,
  html:root .path-grade-edit-tree .gradetree-wrapper .setup-grades.generaltable tr.category td,
  html:root .user-grade .baggt,
  html:root .user-grade .baggb,
  html:root .path-grade-report-user .user-grade .baggt,
  html:root .path-grade-report-user .user-grade .baggb,
  html:root .grade-report-user .user-grade .baggt,
  html:root .grade-report-user .user-grade .baggb,
  html:root .user-grade td.baggt,
  html:root .user-grade td.baggb,
  html:root .user-grade th.baggt,
  html:root .user-grade th.baggb {
    background-color: var(--vsu-surface-3) !important;
    color: var(--vsu-text) !important;
  }

  html:root .path-grade-report-user .user-grade th.category a.toggle-category i,
  html:root .grade-report-user .user-grade th.category a.toggle-category i {
    color: var(--vsu-text) !important;
  }

  html:root .user-grade th.column-itemname img.icon,
  html:root .user-grade img.itemicon {
    filter: brightness(0) invert(0.84) !important;
  }

  /* Assignments, Rubrics, Turnitin & Workshops (AFTER tables so status colors win) */
  html:root .path-mod-assign td.submissionstatussubmitted,
  html:root .path-mod-assign div.submissionstatussubmitted,
  html:root .path-mod-assign a:link.submissionstatussubmitted,
  html:root .path-mod-assign td.submissiongraded,
  html:root .path-mod-assign div.submissiongraded,
  html:root .path-mod-assign td.earlysubmission,
  html:root .path-mod-assign div.earlysubmission {
    background-color: var(--vsu-success-bg) !important;
    color: var(--vsu-success-text) !important;
  }

  html:root .path-mod-assign td.latesubmission,
  html:root .path-mod-assign a:link.latesubmission,
  html:root .path-mod-assign div.latesubmission,
  html:root .path-mod-assign td.overdue,
  html:root .path-mod-assign div.overdue,
  html:root .path-mod-assign td.gradingreminder,
  html:root .path-mod-assign div.gradingreminder {
    background-color: var(--vsu-danger-bg) !important;
    color: var(--vsu-danger-text) !important;
  }

  html:root .path-mod-assign td.submissionstatusdraft,
  html:root .path-mod-assign div.submissionstatusdraft,
  html:root .path-mod-assign a:link.submissionstatusdraft,
  html:root .path-mod-assign td.submissionlocked,
  html:root .path-mod-assign div.submissionlocked {
    background-color: var(--vsu-warning-bg) !important;
    color: var(--vsu-warning-text) !important;
  }

  html:root .path-mod-assign td.submissionstatus,
  html:root .path-mod-assign div.submissionstatus,
  html:root .path-mod-assign a:link.submissionstatus,
  html:root .path-mod-assign td.submissionreopened,
  html:root .path-mod-assign div.submissionreopened,
  html:root .path-mod-assign td.submissionnotgraded,
  html:root .path-mod-assign div.submissionnotgraded,
  html:root .path-mod-assign .submissionhistory .cell {
    background-color: var(--vsu-surface-2) !important;
    color: var(--vsu-text-secondary) !important;
  }

  html:root .gradingform_rubric .criterion,
  html:root .gradingform_rubric .criterion .levels,
  html:root .path-mod-assign [data-region="grade-panel"] .gradingform_rubric .criterion .levels,
  html:root .path-mod-assign [data-region="grade-panel"] .popout,
  html:root .path-mod-assign [data-region="grade-panel"] .fitem.has-popout,
  html:root .path-mod-assign [data-region="grade-panel"] .showmarkerdesc,
  html:root .path-mod-assign [data-region="grade-panel"] .showstudentdesc,
  html:root .path-mod-assign [data-region="review-panel"] [data-region="review-panel-toggle"],
  html:root .path-mod-assign [data-region="configure-filters"],
  html:root .path-mod-workshop .submission-full,
  html:root .path-mod-workshop .submission-full .header,
  html:root .path-mod-workshop .userplan dt,
  html:root .path-mod-workshop .userplan dd,
  html:root .mod_turnitintooltwo .ui-widget-header,
  html:root .tii_pp_modal_eula {
    background-color: var(--vsu-surface-2) !important;
    border-color: var(--vsu-border) !important;
    color: var(--vsu-text) !important;
  }

  html:root .path-mod-workshop .userplan dt.active,
  html:root .path-mod-workshop .userplan dd.active,
  html:root .path-mod-workshop .message.ok {
    background-color: var(--vsu-success-bg) !important;
    color: var(--vsu-success-text) !important;
    border-color: var(--vsu-success-border) !important;
  }

  html:root .path-mod-workshop .message.info,
  html:root .path-mod-workshop .grading-report tr.published td.submission,
  html:root .path-mod-workshop #workshop-viewlet-yourgrades .finalgrades .grade.submissiongrade {
    background-color: var(--vsu-info-bg) !important;
    color: var(--vsu-info-text) !important;
  }

  html:root .path-mod-workshop .message.error {
    background-color: var(--vsu-danger-bg) !important;
    color: var(--vsu-danger-text) !important;
  }

  html:root .path-mod-workshop .submission-summary .userdate,
  html:root .path-mod-workshop .submission-full .header .userdate {
    color: var(--vsu-text-muted) !important;
  }

  html:root #mod_turnitintooltwo_course_browser_table .odd,
  html:root .mod_turnitintooltwo_submissions_data_table .odd,
  html:root #mod_turnitintooltwo_course_browser_table .odd .sorting_1,
  html:root .mod_turnitintooltwo_submissions_data_table .odd .sorting_1 {
    background: var(--vsu-surface-2) !important;
  }

  html:root #mod_turnitintooltwo_course_browser_table .even,
  html:root .mod_turnitintooltwo_submissions_data_table .even,
  html:root #mod_turnitintooltwo_course_browser_table .even .sorting_1,
  html:root .mod_turnitintooltwo_submissions_data_table .even .sorting_1 {
    background: var(--vsu-surface) !important;
  }

  /* Turnitin jQuery UI tabs, panels, wrappers & action links */
  html:root .ui-widget-content,
  html:root .ui-tabs,
  html:root .ui-tabs .ui-tabs-panel,
  html:root .mod_turnitintooltwo .ui-widget-content,
  html:root .mod_turnitintooltwo .ui-tabs-panel,
  html:root .mod_turnitintooltwo .dataTables_wrapper,
  html:root .mod_turnitintooltwo_listbar {
    background: var(--vsu-surface) !important;
    background-image: none !important;
    border-color: var(--vsu-border) !important;
    color: var(--vsu-text) !important;
  }

  html:root .ui-widget-header,
  html:root .ui-tabs .ui-tabs-nav,
  html:root .mod_turnitintooltwo .ui-widget-header {
    background: var(--vsu-surface-2) !important;
    background-image: none !important;
    border-color: var(--vsu-border) !important;
    color: var(--vsu-text) !important;
  }

  html:root .ui-state-default,
  html:root .ui-widget-content .ui-state-default,
  html:root .ui-widget-header .ui-state-default {
    background: var(--vsu-surface-3) !important;
    background-image: none !important;
    border-color: var(--vsu-border-strong) !important;
    color: var(--vsu-text-secondary) !important;
  }

  html:root .ui-state-active,
  html:root .ui-widget-content .ui-state-active,
  html:root .ui-widget-header .ui-state-active,
  html:root .ui-tabs .ui-tabs-nav li.ui-tabs-active {
    background: var(--vsu-green-deep) !important;
    background-image: none !important;
    border-color: var(--vsu-green-accent) !important;
    color: #ffffff !important;
  }

  html:root .ui-state-active a,
  html:root .ui-state-active a:link,
  html:root .ui-state-active a:visited {
    color: #ffffff !important;
  }

  html:root .mod_turnitintooltwo .refresh_link,
  html:root .mod_turnitintooltwo .refresh_link i,
  html:root .mod_turnitintooltwo .fa,
  html:root .mod_turnitintooltwo span.link,
  html:root .tii_links_container a.rubric_view_pp_launch,
  html:root .tii_links_container a.peermark_reviews_pp_launch {
    color: var(--vsu-green-accent) !important;
  }

  html:root #mod_turnitintooltwo_course_browser_table .late_submission,
  html:root .mod_turnitintooltwo_submissions_data_table .late_submission {
    color: var(--vsu-danger-text) !important;
  }

  html:root .tii_checkagainstnote,
  html:root .tii_genspeednote {
    background: var(--vsu-info-bg) !important;
    border-color: var(--vsu-info-border) !important;
    color: var(--vsu-info-text) !important;
  }

  html:root .path-mod-book .btn-previous,
  html:root .path-mod-book .btn-next {
    background-color: var(--vsu-surface-3) !important;
    color: var(--vsu-text) !important;
  }

  /* Forums & Comments */
  html:root .forumpost,
  html:root .path-mod-forum .forum-post-container .forumpost,
  html:root .comment-ctrl .comment-message,
  html:root .yui-skin-sam .yui-layout.path-mod-chat-gui_ajax #chat-messages .chat-message.course-theme {
    background-color: var(--vsu-surface-2) !important;
    border: 1px solid var(--vsu-border) !important;
    color: var(--vsu-text) !important;
  }

  html:root .forumpost.unread .row.header,
  html:root .path-course-view .unread,
  html:root span.unread {
    background-color: var(--vsu-warning-bg) !important;
    color: var(--vsu-warning-text) !important;
  }

  html:root .path-mod-forum .nested-v2-display-mode .badge-light,
  html:root .path-mod-forum.nested-v2-display-mode .badge-light,
  html:root .path-mod-forum .nested-v2-display-mode .rating-aggregate-container,
  html:root .path-mod-forum.nested-v2-display-mode .rating-aggregate-container {
    background-color: var(--vsu-surface-3) !important;
    color: var(--vsu-text-secondary) !important;
  }

  /* ==========================================================================
     9. Calendar (Month View, Mini Calendar, Hover States & Event Types)
     ========================================================================== */
  html:root .block .minicalendar,
  html:root .maincalendar .calendartable,
  html:root .maincalendar .calendarmonth {
    background-color: var(--vsu-surface-2) !important;
    color: var(--vsu-text) !important;
  }

  html:root .block .minicalendar th,
  html:root .block .minicalendar td,
  html:root .maincalendar .calendartable th,
  html:root .maincalendar .calendartable td,
  html:root .maincalendar .calendarmonth th,
  html:root .maincalendar .calendarmonth td {
    background-color: var(--vsu-surface-2) !important;
    border: 1px solid var(--vsu-border) !important;
    color: var(--vsu-text) !important;
  }

  html:root .maincalendar .calendarmonth td.dayblank,
  html:root .block .minicalendar td.dayblank {
    background-color: var(--vsu-surface) !important;
  }

  /* Override Academi/Moodle #ededed hover on clickable calendar days */
  html:root .maincalendar .calendarmonth .clickable:hover,
  html:root .maincalendar .calendarmonth td.clickable:hover,
  html:root .maincalendar .calendarmonth td.day:hover,
  html:root .maincalendar .calendartable td.clickable:hover,
  html:root .block .minicalendar td.clickable:hover,
  html:root .block .minicalendar td.day:hover {
    background-color: var(--vsu-surface-hover) !important;
    color: #ffffff !important;
  }

  html:root .maincalendar .calendarmonth td a,
  html:root .maincalendar .calendarmonth td a.day,
  html:root .maincalendar .calendarmonth td .aalink,
  html:root .maincalendar .calendarmonth ul li a,
  html:root .block .minicalendar td a,
  html:root .maincalendar .bottom a {
    color: var(--vsu-green-accent) !important;
  }

  html:root .maincalendar .calendarmonth td a:hover,
  html:root .maincalendar .calendarmonth ul li a:hover,
  html:root .block .minicalendar td a:hover,
  html:root .maincalendar .bottom a:hover {
    color: var(--vsu-green-accent-hover) !important;
  }

  html:root .block .minicalendar td.weekend,
  html:root .maincalendar .calendarmonth td.weekend {
    color: var(--vsu-text-muted) !important;
  }

  html:root .block .calendar-controls .previous,
  html:root .block .calendar-controls .next,
  html:root .block .calendar-controls .current a {
    color: var(--vsu-text) !important;
  }

  html:root .block .minicalendar .today a,
  html:root .maincalendar .calendartable td.today .day-number-circle,
  html:root .maincalendar .calendarmonth td.today .day-number-circle,
  html:root .maincalendar .calendarmonth td.today .day-number-circle a {
    background-color: var(--vsu-green-mid) !important;
    color: #ffffff !important;
  }

  /* Dark-tinted calendar event boxes & filters (keeps dot indicators vibrant) */
  html:root .calendar_event_course:not(.calendar-circle) {
    background-color: #2f1f18 !important;
    border-color: #7c4427 !important;
    color: #ffd5bf !important;
  }

  html:root .calendar_event_site:not(.calendar-circle) {
    background-color: #162b1c !important;
    border-color: #2f6b3e !important;
    color: #baf2c7 !important;
  }

  html:root .calendar_event_category:not(.calendar-circle) {
    background-color: #2b1d2e !important;
    border-color: #6b4370 !important;
    color: #ecc9f0 !important;
  }

  html:root .calendar_event_group:not(.calendar-circle) {
    background-color: #2e2613 !important;
    border-color: #785d1a !important;
    color: #fae09e !important;
  }

  html:root .calendar_event_user:not(.calendar-circle) {
    background-color: #152630 !important;
    border-color: #2d5a73 !important;
    color: #c2e3f5 !important;
  }

  html:root .calendar_event_other:not(.calendar-circle) {
    background-color: var(--vsu-surface-3) !important;
    border-color: var(--vsu-border-strong) !important;
    color: var(--vsu-text) !important;
  }

  html:root .block .calendar_filters li span i,
  html:root .calendar_event_course .commands a,
  html:root .calendar_event_site .commands a,
  html:root .calendar_event_category .commands a,
  html:root .calendar_event_group .commands a,
  html:root .calendar_event_user .commands a,
  html:root .calendar_event_other .commands a {
    color: var(--vsu-green-accent) !important;
  }

  /* ==========================================================================
     10. Buttons, Search, Forms, Dropdowns, Modals, Toasts & Popovers
     ========================================================================== */
  html:root .btn-primary,
  html:root a.btn-primary,
  html:root input[type="submit"] {
    background-color: var(--vsu-gold) !important;
    color: var(--vsu-gold-text) !important;
    border: 1px solid var(--vsu-gold) !important;
    border-radius: 6px !important;
    font-weight: 700;
  }

  html:root .btn-primary:hover,
  html:root .btn-primary:focus,
  html:root a.btn-primary:hover,
  html:root a.btn-primary:focus,
  html:root input[type="submit"]:hover,
  html:root input[type="submit"]:focus {
    background-color: var(--vsu-gold-hover) !important;
    border-color: var(--vsu-gold-hover) !important;
    color: #0b0f12 !important;
  }

  html:root .btn-secondary,
  html:root a.btn-secondary,
  html:root .btn-light,
  html:root a.btn-light,
  html:root .btn-outline-secondary,
  html:root a.btn-outline-secondary {
    background-color: var(--vsu-surface-3) !important;
    color: var(--vsu-text) !important;
    border: 1px solid var(--vsu-border-strong) !important;
    border-radius: 6px !important;
  }

  html:root .btn-secondary:hover,
  html:root .btn-secondary:focus,
  html:root a.btn-secondary:hover,
  html:root a.btn-secondary:focus,
  html:root .btn-light:hover,
  html:root a.btn-light:hover,
  html:root .btn-outline-secondary:hover,
  html:root a.btn-outline-secondary:hover {
    background-color: var(--vsu-surface-hover) !important;
    border-color: var(--vsu-green-accent) !important;
    color: #ffffff !important;
  }

  html:root .simplesearchform .btn-submit,
  html:root .simplesearchform .withclear + button {
    background-color: var(--vsu-green-deep) !important;
    border: 1px solid var(--vsu-green-mid) !important;
    color: #ffffff !important;
  }

  html:root .simplesearchform .btn-submit i.icon,
  html:root .simplesearchform .withclear + button i.icon {
    color: #ffffff !important;
  }

  html:root .simplesearchform .collapse.show,
  html:root .simplesearchform .collapsing {
    background-color: var(--vsu-surface-2) !important;
  }

  html:root .btn-danger,
  html:root a.btn-danger,
  html:root .btn-success,
  html:root a.btn-success,
  html:root .btn-info,
  html:root a.btn-info {
    color: #ffffff !important;
  }

  html:root .btn-outline-primary,
  html:root a.btn-outline-primary {
    color: var(--vsu-green-accent) !important;
    border-color: var(--vsu-green-accent) !important;
    background-color: transparent !important;
  }

  html:root .btn-outline-primary:hover,
  html:root a.btn-outline-primary:hover {
    background-color: var(--vsu-green-deep) !important;
    color: #ffffff !important;
  }

  html:root .btn-link,
  html:root .btn-icon {
    color: var(--vsu-green-accent) !important;
  }

  html:root .btn-icon:hover,
  html:root .btn-icon:focus {
    background-color: var(--vsu-surface-3) !important;
  }

  /* Inputs & Form Controls */
  html:root input[type="text"],
  html:root input[type="password"],
  html:root input[type="email"],
  html:root input[type="search"],
  html:root input[type="url"],
  html:root input[type="number"],
  html:root input[type="date"],
  html:root input[type="time"],
  html:root input[type="datetime-local"],
  html:root textarea,
  html:root select,
  html:root .form-control,
  html:root .custom-select,
  html:root [data-fieldtype="modgrade"] {
    background-color: var(--vsu-surface-2) !important;
    color: var(--vsu-text) !important;
    border: 1px solid var(--vsu-border-strong) !important;
  }

  html:root .form-control:focus,
  html:root .custom-select:focus,
  html:root input:focus,
  html:root textarea:focus,
  html:root select:focus {
    background-color: var(--vsu-surface-3) !important;
    border-color: var(--vsu-green-accent) !important;
    box-shadow: 0 0 0 0.2rem rgba(120, 214, 137, 0.22) !important;
    color: #ffffff !important;
  }

  html:root .form-control::placeholder,
  html:root input::placeholder,
  html:root textarea::placeholder {
    color: var(--vsu-text-muted) !important;
  }

  html:root .input-group-text {
    background-color: var(--vsu-surface-3) !important;
    border-color: var(--vsu-border-strong) !important;
    color: var(--vsu-text-secondary) !important;
  }

  html:root .form-autocomplete-suggestions {
    background-color: var(--vsu-surface-2) !important;
    border-color: var(--vsu-border-strong) !important;
    color: var(--vsu-text) !important;
  }

  html:root .form-autocomplete-suggestions li:hover,
  html:root .form-autocomplete-suggestions li[aria-selected="true"] {
    background-color: var(--vsu-green-deep) !important;
    color: #ffffff !important;
  }

  /* Dropdowns, Menus, Modals, Toasts & Popovers */
  html:root .dropdown-menu,
  html:root .moodle-actionmenu .menu,
  html:root .popover,
  html:root .popover-region-container,
  html:root .popover-process-monitor {
    background-color: var(--vsu-surface-2) !important;
    border: 1px solid var(--vsu-border-strong) !important;
    color: var(--vsu-text) !important;
    box-shadow: 0 10px 28px rgba(0, 0, 0, 0.5) !important;
  }

  html:root .dropdown-item,
  html:root a.dropdown-item,
  html:root #header .nav.navbar-nav .dropdown .dropdown-menu a.dropdown-item,
  html:root #header .nav.navbar-nav .dropdown .dropdown-menu a.dropdown-item span {
    color: var(--vsu-text) !important;
    border-bottom-color: var(--vsu-border) !important;
  }

  html:root .dropdown-item:hover,
  html:root .dropdown-item:focus,
  html:root .dropdown-item.active,
  html:root a.dropdown-item:hover,
  html:root .dropdown-menu > li > a:hover,
  html:root .dropdown-menu > li > a:focus,
  html:root .moodle-actionmenu[data-enhanced].show .menu a:hover,
  html:root .moodle-actionmenu[data-enhanced].show .menu a:focus,
  html:root #header .nav.navbar-nav .dropdown .dropdown-menu a.dropdown-item:hover,
  html:root #header .usermenu .moodle-actionmenu.show .menu a:hover,
  html:root #header .usermenu .moodle-actionmenu .dropdown .dropdown-menu a:hover {
    background-color: var(--vsu-green-deep) !important;
    color: #ffffff !important;
  }

  html:root .dropdown-divider,
  html:root #header .usermenu .moodle-actionmenu > .menu .filler {
    border-top-color: var(--vsu-border) !important;
    background-color: var(--vsu-border) !important;
  }

  html:root .modal-content,
  html:root .moodle-dialogue-base .moodle-dialogue-wrap,
  html:root .moodle-dialogue .moodle-dialogue-bd .content-lightbox,
  html:root .yui3-skin-sam .yui3-panel-content,
  html:root .shepherd-element {
    background-color: var(--vsu-surface) !important;
    border: 1px solid var(--vsu-border-strong) !important;
    color: var(--vsu-text) !important;
  }

  html:root .modal-header,
  html:root .modal-footer,
  html:root .popover-header,
  html:root .popover-region-header-container,
  html:root .popover-region-footer-container,
  html:root .moodle-dialogue-base .moodle-dialogue-wrap .moodle-dialogue-hd,
  html:root .shepherd-header,
  html:root .tool-card-header {
    background-color: var(--vsu-surface-2) !important;
    border-color: var(--vsu-border) !important;
    color: var(--vsu-text) !important;
  }

  html:root .popover-body,
  html:root .popover-region-content-container,
  html:root .content-item-container,
  html:root .shepherd-text {
    background-color: var(--vsu-surface) !important;
    color: var(--vsu-text) !important;
    border-color: var(--vsu-border) !important;
  }

  html:root .content-item-container.unread {
    background-color: #16261d !important;
  }

  html:root .content-item-container:hover,
  html:root #header .popover-region .content-item-container:hover {
    background-color: var(--vsu-green-deep) !important;
    color: #ffffff !important;
  }

  html:root .toast,
  html:root .toast.toast-success {
    background-color: var(--vsu-surface-2) !important;
    border: 1px solid var(--vsu-border-strong) !important;
    color: var(--vsu-text) !important;
  }

  html:root .toast-header,
  html:root .toast.toast-success .toast-header {
    background-color: var(--vsu-surface-3) !important;
    color: var(--vsu-success-text) !important;
  }

  html:root .close,
  html:root .btn-close {
    color: var(--vsu-text) !important;
    text-shadow: none !important;
    filter: invert(0.85);
  }

  /* Messaging Drawer */
  html:root .message-app,
  html:root .message-app .header-container,
  html:root .message-app .body-container,
  html:root .message-app .footer-container {
    background-color: var(--vsu-surface) !important;
    color: var(--vsu-text) !important;
    border-color: var(--vsu-border) !important;
  }

  html:root .message-app .message.received {
    background-color: var(--vsu-surface-2) !important;
    color: var(--vsu-text) !important;
  }

  html:root .message-app .message.send {
    background-color: var(--vsu-green-deep) !important;
    color: #eef5f0 !important;
  }

  /* Alerts, Badges & Pagination */
  html:root .alert-success,
  html:root .environmenttable .ok {
    background-color: var(--vsu-success-bg) !important;
    border-color: var(--vsu-success-border) !important;
    color: var(--vsu-success-text) !important;
  }

  html:root .alert-info {
    background-color: var(--vsu-info-bg) !important;
    border-color: var(--vsu-info-border) !important;
    color: var(--vsu-info-text) !important;
  }

  html:root .alert-warning {
    background-color: var(--vsu-warning-bg) !important;
    border-color: var(--vsu-warning-border) !important;
    color: var(--vsu-warning-text) !important;
  }

  html:root .alert-danger {
    background-color: var(--vsu-danger-bg) !important;
    border-color: var(--vsu-danger-border) !important;
    color: var(--vsu-danger-text) !important;
  }

  html:root .badge-light,
  html:root .badge-secondary,
  html:root .badge.bg-light,
  html:root a.badge-light:hover,
  html:root a.badge-light:focus {
    background-color: var(--vsu-surface-3) !important;
    color: var(--vsu-text) !important;
    border: 1px solid var(--vsu-border-strong) !important;
  }

  html:root .pagination .page-item .page-link {
    background-color: var(--vsu-surface-2) !important;
    border-color: var(--vsu-border-strong) !important;
    color: var(--vsu-green-accent) !important;
  }

  html:root .pagination .page-item .page-link:hover,
  html:root .pagination .page-item.active .page-link {
    background-color: var(--vsu-green-deep) !important;
    border-color: var(--vsu-green-accent) !important;
    color: #ffffff !important;
  }

  /* ==========================================================================
     11. File Picker, Drag-and-Drop Upload, Filters & Rich Text Editors
     ========================================================================== */
  html:root .file-picker .fp-navbar,
  html:root .filemanager .fp-navbar,
  html:root .file-picker .fp-content,
  html:root .filemanager-container,
  html:root .fp-repo-area,
  html:root .filepicker-filelist .dndupload-target,
  html:root .filemanager-container .dndupload-target,
  html:root .filepicker-filelist.dndupload-over .dndupload-target,
  html:root .filemanager-container.dndupload-over .dndupload-target,
  html:root .filemanager.fp-select .fp-reflist .fp-value {
    background-color: var(--vsu-surface-2) !important;
    border-color: var(--vsu-border-strong) !important;
    color: var(--vsu-text) !important;
  }

  html:root .file-picker .fp-list .fp-repo.active,
  html:root .fp-iconview .fp-thumbnail:hover,
  html:root .move-activity-tree .collapse-list-item:hover,
  html:root .move-activity-tree .collapse-list-item:focus,
  html:root #chooseqtype .selected {
    background-color: var(--vsu-surface-hover) !important;
    color: #ffffff !important;
  }

  html:root .editor_atto_toolbar,
  html:root .editor_atto_notification .atto_info,
  html:root .tox .tox-menubar,
  html:root .tox .tox-toolbar,
  html:root .tox .tox-toolbar__primary,
  html:root .tox .tox-toolbar__overflow,
  html:root .tox .tox-statusbar {
    background-color: var(--vsu-surface-3) !important;
    border-color: var(--vsu-border) !important;
    color: var(--vsu-text) !important;
  }

  html:root .editor_atto_content,
  html:root .tox .tox-edit-area__iframe {
    background-color: var(--vsu-surface-2) !important;
    color: var(--vsu-text) !important;
  }

  html:root .tox .tox-tbtn,
  html:root .tox .tox-mbtn,
  html:root .editor_atto_toolbar button {
    color: var(--vsu-text) !important;
  }

  html:root .editor_atto_toolbar button:hover,
  html:root .editor_atto_toolbar button:active,
  html:root .editor_atto_toolbar button.highlight {
    background-image: none !important;
    background-color: var(--vsu-surface-hover) !important;
  }

  html:root .reportbuilder-filters-sidebar {
    background: var(--vsu-surface-2) !important;
    scrollbar-color: #3a4756 #12171d !important;
  }

  html:root .tox .tox-tbtn svg {
    fill: var(--vsu-text) !important;
  }

  /* ==========================================================================
     12. Login Page, Frontpage & Footer
     ========================================================================== */
  html:root .login-wrapper,
  html:root body.pagelayout-login #page,
  html:root body#page-login-index #page,
  html:root body#page-login-index #region-main {
    background-color: var(--vsu-bg) !important;
    background-image: none !important;
  }

  html:root .login-container {
    background-color: var(--vsu-surface) !important;
    border: 1px solid var(--vsu-border) !important;
    box-shadow: 0 12px 36px rgba(0, 0, 0, 0.45) !important;
    color: var(--vsu-text) !important;
  }

  html:root .login-container .divider,
  html:root .login-divider {
    background-color: var(--vsu-border) !important;
    border-color: var(--vsu-border) !important;
  }

  html:root .login-container .login-identityproviders .login-identityprovider-btn {
    background-color: var(--vsu-surface-2) !important;
    border-color: var(--vsu-border-strong) !important;
    color: var(--vsu-text) !important;
  }

  html:root .login-container .login-identityproviders .login-identityprovider-btn:hover {
    background-color: var(--vsu-surface-3) !important;
    border-color: var(--vsu-green-accent) !important;
  }

  /* Frontpage sections & hero carousel captions */
  html:root .homepage-carousel .slide-text,
  html:root .homepage-carousel .slide-text h1,
  html:root .homepage-carousel .slide-text h2,
  html:root .homepage-carousel .slide-text p,
  html:root .homepage-carousel .carousel-caption,
  html:root .homepage-carousel .carousel-caption p {
    color: #ffffff !important;
    text-shadow: 0 2px 8px rgba(0, 0, 0, 0.85) !important;
  }

  html:root .site-features,
  html:root .promoted-courses,
  html:root .marketing-spot,
  html:root .frontpage-course-list-all,
  html:root .pagelayout-frontpage #frontpage-available-course-list,
  html:root .pagelayout-frontpage #site-news-forum,
  html:root #frontpage-available-course-list,
  html:root #frontpage-course-list,
  html:root #frontpage-category-combo,
  html:root #frontpage-category-names,
  html:root #site-news-forum {
    background-color: transparent !important;
  }

  html:root .site-features.icon-block .custom-site-expo .sitebox,
  html:root #frontpage-category-combo .course_category_tree .category > .content .coursebox,
  html:root #frontpage-available-course-list .coursebox,
  html:root #frontpage-course-list .coursebox,
  html:root .course-search-result .coursebox,
  html:root .courses .coursebox.even,
  html:root .coursebox {
    background-color: var(--vsu-surface-2) !important;
    border: 1px solid var(--vsu-border) !important;
    color: var(--vsu-text) !important;
  }

  html:root .course_category_tree .category > .info {
    background-color: var(--vsu-green-header) !important;
    border: 1px solid var(--vsu-green-mid) !important;
    border-radius: 6px !important;
  }

  html:root .course_category_tree .category > .info a {
    color: #eef5f0 !important;
  }

  /* Footer */
  html:root #footer .footer-main {
    background-color: #0b1c11 !important;
    border-top: 1px solid #1f442a !important;
  }

  html:root #footer .footer-bottom {
    background-color: #080d0b !important;
    border-top: 1px solid var(--vsu-border) !important;
  }

  html:root #footer .footer-main p,
  html:root #footer .footer-main li,
  html:root #footer .footer-bottom p {
    color: var(--vsu-text-secondary) !important;
  }

  html:root #footer .footer-main a,
  html:root #footer .footer-bottom a {
    color: var(--vsu-green-accent) !important;
  }

  /* ==========================================================================
     13. Rescue Professor-Pasted Inline Black-on-White Content
     ========================================================================== */
  html:root .course-content [style*="background-color: rgb(255, 255, 255)"],
  html:root .course-content [style*="background-color:#fff"],
  html:root .course-content [style*="background-color: #fff"],
  html:root .course-content [style*="background-color: white"],
  html:root .course-content [style*="background: white"],
  html:root .no-overflow [style*="background-color: rgb(255, 255, 255)"],
  html:root .no-overflow [style*="background-color:#fff"],
  html:root .no-overflow [style*="background-color: #fff"],
  html:root .no-overflow [style*="background-color: white"],
  html:root .que [style*="background-color: rgb(255, 255, 255)"],
  html:root .que [style*="background-color: white"],
  html:root .forumpost [style*="background-color: rgb(255, 255, 255)"],
  html:root .forumpost [style*="background-color: white"] {
    background-color: transparent !important;
  }

  html:root .course-content [style*="color: rgb(0, 0, 0)"],
  html:root .course-content [style*="color:#000"],
  html:root .course-content [style*="color: #000"],
  html:root .course-content [style*="color: black"],
  html:root .no-overflow [style*="color: rgb(0, 0, 0)"],
  html:root .no-overflow [style*="color:#000"],
  html:root .no-overflow [style*="color: #000"],
  html:root .no-overflow [style*="color: black"],
  html:root .que [style*="color: rgb(0, 0, 0)"],
  html:root .que [style*="color: black"],
  html:root .forumpost [style*="color: rgb(0, 0, 0)"],
  html:root .forumpost [style*="color: black"] {
    color: var(--vsu-text) !important;
  }
`;

  let styleEl = null;

  function isEnabled() {
    try {
      return localStorage.getItem(STORAGE_KEY) !== 'false';
    } catch (_) {
      return true;
    }
  }

  function applyState(enabled) {
    if (enabled) {
      if (!styleEl || !styleEl.isConnected) {
        styleEl = document.createElement('style');
        styleEl.id = STYLE_ID;
        styleEl.textContent = DARK_CSS;
        (document.head || document.documentElement).appendChild(styleEl);
      }
    } else if (styleEl && styleEl.parentNode) {
      styleEl.parentNode.removeChild(styleEl);
      styleEl = null;
    }
  }

  function toggleDarkMode() {
    const next = !isEnabled();
    try {
      localStorage.setItem(STORAGE_KEY, String(next));
    } catch (_) {}
    applyState(next);
  }

  applyState(isEnabled());

  document.addEventListener('DOMContentLoaded', () => {
    if (isEnabled() && styleEl && document.head) {
      document.head.appendChild(styleEl);
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.altKey && e.shiftKey && e.key.toLowerCase() === 'd') {
      e.preventDefault();
      toggleDarkMode();
    }
  });

  if (typeof GM_registerMenuCommand === 'function') {
    GM_registerMenuCommand('Toggle VSUEE Dark Mode (Alt+Shift+D)', toggleDarkMode);
  }
})();
