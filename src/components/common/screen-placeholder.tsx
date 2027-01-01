import { StatusMessage } from "./status-message";

/** Trang tạm để điều hướng không bị 404; thay bằng màn hình thật ở issue tương ứng. */
export function ScreenPlaceholder({ title }: { title: string }) {
  return <StatusMessage title={title} description="Màn hình này đang được xây dựng." />;
}
