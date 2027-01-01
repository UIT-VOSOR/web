/** Đường dẫn các màn hình mà thanh điều hướng, menu và nút nổi trỏ tới. Mã V.. theo List View. */
export const routes = {
  marketplace: "/", // V10
  register: "/register", // V01
  login: "/login", // V02
  receivedRequests: "/requests", // V28
  sentRequests: "/requests/sent", // V31
  chat: "/chat", // V33
  notifications: "/notifications", // V60
  myPortfolio: "/portfolio", // V07
  myProposals: "/proposals", // V14
  myPackages: "/packages", // V21
  myPresentSessions: "/present-sessions", // V104
  newPresentSession: "/present-sessions/new", // V35, V36
  newPost: "/posts/new", // V84, V85
  sponsorshipHistory: "/sponsorship-history", // V57
  myTickets: "/tickets", // V108
} as const;

export const adminRoutes = {
  home: "/admin",
  login: "/admin/login", // V61
  organizations: "/admin/organizations", // V62
  posts: "/admin/posts", // V65
  verificationRequests: "/admin/verification-requests", // V69
  reports: "/admin/reports", // V71
  fields: "/admin/fields", // V100
  statistics: "/admin/statistics", // V73
  support: "/admin/support", // V110
  knowledgeBase: "/admin/knowledge-base", // V112
  supportReports: "/admin/support-reports", // V114
} as const;
