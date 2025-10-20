export const error = {
  user: {
    'error.user.exist': 'Tài khoản đã tồn tại',
    'error.user.not_exist': 'Tài khoản không tồn tại',
  },
  category: {
    'error.category.exist': 'Danh mục đã tồn tại',
    'error.category.not_exist': 'Danh mục không tồn tại',
    'error.category.identification_blank': 'Điền thiếu thông tin',
  },
  food: {
    'error.product.exist': 'Món ăn đã tồn tại',
    'error.product.not_exist': 'Món ăn không tồn tại',
  },
  tableCategory: {
    'error.table.exist': 'Danh mục bàn đã tồn tại',
    'error.table.not_exist': 'Danh mục bàn không tồn tại',
  },
  table: {
    'error.table.exist': 'Bàn đã tồn tại',
    'error.table.not_exist': 'Bàn không tồn tại',
  },
  orderPrefix: {
    'error.order_prefix.exceed_the_allowable_limit':
      'Không được nhập quá 5 kí tự!',
  },
  file: {
    'error.file.not_exist': 'File không tồn tại',
    'error.file.empty': 'File rỗng'
  },
  minio: {
    'error.minio.invalid_key':
      'Không thể xác thực với máy chủ lưu trữ – vui lòng thử lại hoặc liên hệ quản trị viên.',
    'error.minio.file_already_exists':
      'Tên file đã tồn tại. Vui lòng đổi tên file hoặc kiểm tra lại.',
    'error.minio.response':
      'Không thể kết nối tới máy chủ lưu trữ file. Vui lòng thử lại sau.',
    'error.minio.insufficient_data':
      'File không hợp lệ hoặc dữ liệu truyền lên không đầy đủ.',
    'error.minio.internal_exception':
      'Đã xảy ra lỗi khi xử lý file. Vui lòng thử lại sau.',
    'error.minio.invalid_response':
      'Máy chủ lưu trữ trả về phản hồi không hợp lệ. Vui lòng thử lại.',
    'error.minio.io':
      'Không thể đọc/ghi dữ liệu từ máy chủ lưu trữ file. Vui lòng kiểm tra kết nối.',
    'error.minio.no_such_algorithm':
      'Máy chủ không hỗ trợ phương thức mã hóa hiện tại. Vui lòng liên hệ quản trị viên.',
    'error.minio.server':
      'Máy chủ lưu trữ file đang gặp sự cố. Vui lòng thử lại sau hoặc báo cho quản trị viên.',
    'error.minio.xml_parser':
      'Không thể xử lý phản hồi từ máy chủ lưu trữ. Vui lòng thử lại.',
    'error.minio.external':
      'Kết nối đến máy chủ lưu trữ gặp sự cố bên ngoài. Vui lòng kiểm tra mạng hoặc thử lại sau.',
  },

  // order: {},
  // customer: {}
};
