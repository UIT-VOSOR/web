/** Danh sách thông điệp của SRS mục 4.2, giữ nguyên câu chữ và mã MSG. */
export const messages = {
  1: "Vui lòng nhập đầy đủ các trường bắt buộc.",
  2: "[Tên trường] không được vượt quá [n] ký tự.",
  3: "Email không hợp lệ.",
  4: "Mật khẩu phải có ít nhất 8 ký tự, gồm cả chữ và số.",
  5: "Email đã được đăng ký.",
  6: "Đăng ký thành công. Link xác thực đã được gửi tới [email]; vui lòng kiểm tra cả thư mục Spam và nhấn link trong vòng 15 phút để kích hoạt tài khoản.",
  7: "Xác thực email thành công. Vui lòng đăng nhập.",
  8: "Link xác thực không hợp lệ hoặc đã hết hạn.",
  9: "Email hoặc mật khẩu không đúng.",
  10: "Tài khoản chưa xác thực email. Vui lòng kiểm tra email và nhấn link xác thực.",
  11: "Tài khoản của bạn đang bị chặn. Bạn chỉ có quyền xem như Khách và xem thông báo của mình.",
  12: "Email chưa được đăng ký trong hệ thống.",
  13: "Link đặt lại mật khẩu đã được gửi tới email của bạn. Link có hiệu lực trong 30 phút.",
  14: "Đặt lại mật khẩu thành công. Vui lòng đăng nhập bằng mật khẩu mới.",
  15: "Link đặt lại mật khẩu không hợp lệ hoặc đã hết hạn.",
  16: "Ảnh phải có định dạng JPG hoặc PNG, dung lượng tối đa 5MB.",
  17: "File hợp đồng phải có định dạng PDF hoặc DOCX, dung lượng tối đa 10MB.",
  18: "Mã số thuế đã được sử dụng.",
  19: "Cập nhật thành công.",
  20: "Đã gửi yêu cầu xác minh. Quản trị viên sẽ xem xét và thông báo kết quả.",
  21: "Vui lòng đăng nhập bằng tài khoản không bị chặn để sử dụng chức năng này.",
  22: "Không tìm thấy kết quả phù hợp.",
  23: "Ngày kết thúc phải bằng hoặc sau ngày bắt đầu.",
  24: "[Tên trường] phải là số lớn hơn 0.",
  25: "Tạo Proposal thành công.",
  26: "Tạo Package thành công.",
  27: "Vui lòng nhập số tiền (hiện kim) hoặc ít nhất một hiện vật (hiện vật).",
  28: "Bạn có chắc chắn muốn xóa? Thao tác này không thể hoàn tác.",
  29: "Không thể xóa vì mục này đã từng được đính kèm. Bạn chỉ có thể chuyển sang Closed.",
  30: "Xóa thành công.",
  31: "Phần đính kèm phải ở trạng thái Open.",
  32: "Thời hạn cảnh cáo phải tối thiểu 7 ngày.",
  33: "Chỉ gỡ được cảnh cáo đang hiệu lực và đã qua 7 ngày kể từ khi bắt đầu.",
  34: "Bạn có chắc chắn muốn thực hiện thao tác này?",
  35: "Vui lòng nhập lý do.",
  36: "Đã gửi báo cáo. Quản trị viên sẽ xem xét.",
  37: "Không thể chuyển sang Closed vì mục này đang được đính kèm vào phiên Present đang chờ hoặc đang diễn ra, hoặc liên kết với Negotiate đang Pending.",
  38: "Tên lĩnh vực đã tồn tại.",
  39: "Không thể xóa vì lĩnh vực đang được sử dụng.",
  40: "Số tiền hiện kim không được vượt quá 200.000.000 VNĐ.",
  41: "Thanh toán thành công.",
  42: "Không tạo được đơn thanh toán. Vui lòng thử lại.",
  43: "Yêu cầu mở phiên Present đã bị hủy vì không nhận được video trong 15 phút.",
  44: "Bạn đã nhập sai mật khẩu quá nhiều lần. Vui lòng thử lại sau 15 phút.",
  45: "Đã gửi lại link xác thực tới [email]. Link có hiệu lực trong 15 phút; hãy kiểm tra cả thư mục Spam.",
  46: "Bạn đã yêu cầu gửi lại quá nhiều lần. Vui lòng thử lại sau.",
  47: "Email đã được xác thực. Vui lòng đăng nhập.",
  48: "Tổ chức này đang bị chặn nên không nhận yêu cầu.",
  49: "Package hiện kim chỉ có số tiền, Package hiện vật chỉ có danh sách hiện vật.",
  50: "Bạn không thể báo cáo tổ chức hoặc nội dung của chính mình.",
  51: "Bạn đã gửi báo cáo về đối tượng này và báo cáo đang chờ xử lý.",
  52: "Cần đặt hạn hoàn tất (chưa qua) và có ít nhất một mục checklist trước khi chuyển sang Signed.",
  53: "Tổ chức này đang bị chặn nên không nhận tin nhắn.",
  54: "Negotiate đã kết thúc nên hội thoại chỉ còn đọc được.",
  55: "Chỉ thanh toán được trên Web.",
  56: "Khoản này đang có đơn thanh toán được xử lý. Vui lòng thử lại sau ít phút.",
  57: "Hạn hoàn tất phải sau ngày hiện tại.",
  58: "Sau khi công bố, bạn không thể sửa form đánh giá này nữa. Bạn có chắc chắn muốn công bố?",
  59: "Form có tối đa 20 câu hỏi.",
  60: "Chỉ nộp được tối đa 20 ảnh.",
  61: "Bạn đang trò chuyện với trợ lý AI của VOSOR.",
  62: "Mình chưa có thông tin chắc chắn về câu hỏi này.",
  63: "Bạn muốn tạo ticket với nội dung trên?",
  64: "Đã tạo ticket {mã}.",
  67: "Trợ lý AI đang gặp sự cố. Vui lòng thử lại sau.",
  68: "Vui lòng không gửi mật khẩu, mã OTP, số thẻ hay số CCCD trong hội thoại.",
  69: "Đăng nhập để tra cứu dữ liệu của bạn hoặc tạo ticket hỗ trợ.",
} as const;

export type MessageCode = keyof typeof messages;

/** Tên các chỗ cần điền trong thông điệp, dạng `[Tên trường]` hoặc `{mã}`. */
type Placeholder<Text extends string> = Text extends `${string}[${infer Name}]${infer Rest}`
  ? Name | Placeholder<Rest>
  : Text extends `${string}{${infer Name}}${infer Rest}`
    ? Name | Placeholder<Rest>
    : never;

type Params<Code extends MessageCode> = [Placeholder<(typeof messages)[Code]>] extends [never]
  ? []
  : [params: Record<Placeholder<(typeof messages)[Code]>, string | number>];

/** Lấy thông điệp theo mã, ví dụ `msg(19)` hoặc `msg(2, { "Tên trường": "Mô tả", n: 500 })`. */
export function msg<Code extends MessageCode>(code: Code, ...[params]: Params<Code>): string {
  const values: Record<string, string | number> = params ?? {};
  return messages[code].replace(/\[([^\]]+)\]|\{([^}]+)\}/g, (placeholder, square, curly) =>
    String(values[square ?? curly] ?? placeholder),
  );
}
