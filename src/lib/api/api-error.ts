import { msg } from "@/lib/messages";

/**
 * Nội dung lỗi của Backend (RFC 9457). Viết tay vì đặc tả OpenAPI chưa khai báo response lỗi;
 * theo `GlobalExceptionHandler` của Backend.
 */
export type ProblemDetail = {
  status: number;
  /** Mã lỗi, ví dụ `EMAIL_TAKEN`. Xử lý theo mã này, không theo `detail`. */
  code: string;
  detail?: string;
  /** Lỗi theo từng trường, chỉ có khi `code` là `VALIDATION_FAILED`. */
  errors?: { field: string; message?: string | null }[];
};

const UNEXPECTED = "Đã có lỗi xảy ra. Vui lòng thử lại sau.";
const INVALID = "Dữ liệu không hợp lệ. Vui lòng kiểm tra lại.";

/**
 * Câu hiển thị theo mã lỗi: mã có MSG trong SRS, và mã chung mà `detail` là tiếng Anh hoặc lộ chi tiết kỹ thuật.
 * Mã nghiệp vụ không có ở đây dùng `detail`, vì Backend đã viết tiếng Việt và một mã có thể có nhiều câu.
 */
const messageByCode: Record<string, string> = {
  UNAUTHORIZED: msg(21),
  ACCOUNT_BLOCKED: msg(11),
  INVALID_CREDENTIALS: msg(9),
  LOGIN_LOCKED: msg(44),
  EMAIL_NOT_VERIFIED: msg(10),
  EMAIL_TAKEN: msg(5),
  EMAIL_NOT_REGISTERED: msg(12),
  EMAIL_ALREADY_VERIFIED: msg(47),
  INVALID_VERIFICATION_LINK: msg(8),
  INVALID_RESET_LINK: msg(15),
  TAX_CODE_TAKEN: msg(18),
  FIELD_NAME_TAKEN: msg(38),
  FIELD_IN_USE: msg(39),
  ALREADY_ATTACHED: msg(29),
  ATTACHMENT_NOT_OPEN: msg(31),
  ATTACHMENT_IN_USE: msg(37),
  PACKAGE_VALUE_REQUIRED: msg(27),
  PACKAGE_VALUE_MISMATCH: msg(49),
  WARNING_NOT_REMOVABLE: msg(33),
  CANNOT_REPORT_SELF: msg(50),
  REPORT_PENDING: msg(51),
  SIGN_CONDITIONS_NOT_MET: msg(52),
  INVALID_COMPLETION_DEADLINE: msg(57),
  PAYMENT_ORDER_FAILED: msg(42),
  PAYMENT_PROCESSING: msg(56),
  PAYMENT_WEB_ONLY: msg(55),

  NETWORK_ERROR: "Không kết nối được tới hệ thống. Vui lòng thử lại sau ít phút.",
  NOT_FOUND: "Không tìm thấy nội dung này hoặc bạn không có quyền xem.",
  VALIDATION_FAILED: INVALID,
  BAD_REQUEST: INVALID,
  METHOD_NOT_ALLOWED: UNEXPECTED,
  NOT_ACCEPTABLE: UNEXPECTED,
  UNSUPPORTED_MEDIA_TYPE: UNEXPECTED,
  INTERNAL_ERROR: UNEXPECTED,
  UNKNOWN: UNEXPECTED,
};

/** Lỗi khi gọi Backend. `message` là câu tiếng Việt hiển thị được cho người dùng. */
export class ApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly fieldErrors: { field: string; message: string }[];

  constructor({ status, code, detail, errors = [] }: ProblemDetail, options?: ErrorOptions) {
    super(messageByCode[code] ?? detail ?? UNEXPECTED, options);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.fieldErrors = errors.map(({ field, message }) => ({ field, message: message ?? INVALID }));
  }
}

/** Đọc nội dung lỗi; response không phải ProblemDetail (ví dụ trang lỗi của Cloudflare) thành mã `UNKNOWN`. */
export function toApiError(status: number, body: unknown): ApiError {
  if (
    typeof body === "object" &&
    body !== null &&
    "code" in body &&
    typeof body.code === "string"
  ) {
    return new ApiError({ ...(body as ProblemDetail), status });
  }
  return new ApiError({ status, code: "UNKNOWN" });
}
