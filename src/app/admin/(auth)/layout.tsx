/** Đăng nhập Quản trị viên: không có thanh bên, không chặn quyền. */
export default function AdminAuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main data-area="admin" className="flex flex-1 flex-col bg-surface-canvas-admin px-6 py-8">
      {children}
    </main>
  );
}
